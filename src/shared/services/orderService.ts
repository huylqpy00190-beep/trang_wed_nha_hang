import { CreateOrderInput, ServiceResult } from '../api/contracts';
import { CartLineItem, FulfillmentType, MemberUser, OrderRecord, TemplateId } from '../models';
import { readStorageArray, writeStorageJson } from '../utils/storage';
import { isValidEmail, isValidPhone } from '../utils/validators';
import { clearTemplateCart, computeCartSubtotal } from './cartService';
import { validateAndComputeVoucher } from './voucherService';

const UNIFIED_ORDERS_KEY = 'agy_platform_orders_v1';

export function calculateOrderPricing(
  items: CartLineItem[],
  fulfillmentType: FulfillmentType,
  discountAmount = 0
): {
  subtotal: number;
  packagingFee: number;
  deliveryFee: number;
  totalAmount: number;
} {
  const subtotal = computeCartSubtotal(items);
  // Fix audited bug: Dine-in orders NEVER pay takeaway thermal box packaging fee!
  const packagingFee =
    items.length === 0 || fulfillmentType === 'dine_in_table' ? 0 : 15000;
  const deliveryFee =
    items.length === 0 || fulfillmentType !== 'delivery'
      ? 0
      : subtotal >= 600000
        ? 0
        : 25000;
  const totalAmount = Math.max(0, subtotal - discountAmount + packagingFee + deliveryFee);

  return { subtotal, packagingFee, deliveryFee, totalAmount };
}

export function createUnifiedOrder(
  input: CreateOrderInput,
  user: MemberUser | null
): ServiceResult<OrderRecord> {
  if (input.items.length === 0) {
    return { ok: false, error: 'Giỏ hàng đang trống. Vui lòng chọn món trước khi đặt hàng.' };
  }
  if (input.customerName.trim().length < 2) {
    return { ok: false, error: 'Vui lòng nhập họ tên người nhận (tối thiểu 2 ký tự).' };
  }
  if (!isValidPhone(input.phone)) {
    return {
      ok: false,
      error: 'Số điện thoại chưa hợp lệ (VD: +49 170 1234567 hoặc 0901234567).',
    };
  }
  if (input.email.trim() && !isValidEmail(input.email)) {
    return { ok: false, error: 'Định dạng Email nhận biên nhận chưa hợp lệ.' };
  }
  if (input.fulfillmentType === 'delivery' && (!input.address || input.address.trim().length < 8)) {
    return { ok: false, error: 'Vui lòng nhập địa chỉ giao món chi tiết (tối thiểu 8 ký tự).' };
  }
  if (input.paymentMethod.startsWith('ONLINE_GATEWAY')) {
    return {
      ok: false,
      error:
        'ERR_NO_PAYMENT_BACKEND: Cổng thanh toán trực tuyến chưa kết nối Backend. Vui lòng chọn COD hoặc POS khi nhận món.',
    };
  }

  let discountAmount = 0;
  let appliedCode: string | undefined;
  if (input.voucherCode && input.voucherCode.trim()) {
    const vRes = validateAndComputeVoucher(
      input.templateId,
      input.voucherCode,
      input.items,
      user
    );
    if (!vRes.ok || !vRes.data) {
      return { ok: false, error: vRes.error ?? 'Mã giảm giá không hợp lệ.' };
    }
    discountAmount = vRes.data.discountAmount;
    appliedCode = vRes.data.voucher.code;
  }

  const pricing = calculateOrderPricing(input.items, input.fulfillmentType, discountAmount);

  const addressOrPickupInfo =
    input.fulfillmentType === 'delivery'
      ? `Giao tận nơi: ${input.address?.trim()}`
      : input.fulfillmentType === 'pickup'
        ? `Tự đến lấy (${input.pickupTime || 'Trong 25 – 30 phút tới'})`
        : `Dùng tại bàn (${input.bookingRef?.trim() || 'Báo mã bàn tại quầy lễ tân'})`;

  const record: OrderRecord = {
    orderId: `ORD-${input.templateId.slice(0, 3).toUpperCase()}-${Math.floor(10000 + Math.random() * 90000)}`,
    templateId: input.templateId,
    ownerEmail: user?.email ?? (input.email.trim().toLowerCase() || undefined),
    createdAt: new Date().toLocaleString('vi-VN'),
    customerName: input.customerName.trim(),
    phone: input.phone.trim(),
    email: input.email.trim(),
    fulfillmentType: input.fulfillmentType,
    addressOrPickupInfo,
    bookingRef: input.bookingRef?.trim() || undefined,
    paymentMethodLabel: input.paymentMethod,
    items: input.items,
    subtotal: pricing.subtotal,
    discountAmount,
    packagingFee: pricing.packagingFee,
    deliveryFee: pricing.deliveryFee,
    totalAmount: pricing.totalAmount,
    voucherCode: appliedCode,
    note: input.note?.trim() || undefined,
    status: 'draft_saved',
  };

  const allOrders = readStorageArray<OrderRecord>(UNIFIED_ORDERS_KEY);
  writeStorageJson(UNIFIED_ORDERS_KEY, [record, ...allOrders]);
  clearTemplateCart(input.templateId);

  return { ok: true, data: record };
}

/**
 * Strictly isolates order history by authenticated ownerEmail so accounts never leak orders on shared browsers.
 */
export function getOrdersForUser(
  userEmail: string | undefined,
  templateId?: TemplateId
): OrderRecord[] {
  if (!userEmail) return [];
  const clean = userEmail.trim().toLowerCase();
  return readStorageArray<OrderRecord>(UNIFIED_ORDERS_KEY).filter((ord) => {
    const matchOwner = ord.ownerEmail?.toLowerCase() === clean;
    const matchTemplate = !templateId || ord.templateId === templateId;
    return matchOwner && matchTemplate;
  });
}

export function cancelUserOrder(
  orderId: string,
  userEmail: string
): ServiceResult<OrderRecord[]> {
  const clean = userEmail.trim().toLowerCase();
  const all = readStorageArray<OrderRecord>(UNIFIED_ORDERS_KEY);
  const updated = all.map((ord) =>
    ord.orderId === orderId && ord.ownerEmail?.toLowerCase() === clean
      ? { ...ord, status: 'cancelled' as const }
      : ord
  );
  writeStorageJson(UNIFIED_ORDERS_KEY, updated);
  return {
    ok: true,
    data: updated.filter((o) => o.ownerEmail?.toLowerCase() === clean),
  };
}
