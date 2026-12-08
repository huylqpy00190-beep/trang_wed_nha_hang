import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSharedAuth } from '../auth';
import {
  CartLineItem,
  FulfillmentType,
  MenuDish,
  OrderRecord,
  TemplateId,
  VoucherRule,
} from '../models';
import {
  calculateOrderPricing,
  clearTemplateCart,
  computeCartSubtotal,
  createUnifiedOrder,
  getAvailableVouchers,
  getOrdersForUser,
  getTemplateCartItems,
  removeTemplateCartLine,
  resolveDefaultDishOptions,
  updateTemplateCartLineQty,
  upsertTemplateCartItem,
  validateAndComputeVoucher,
} from '../services';

const CART_SYNC_EVENT = 'agy:template-cart-sync';

function notifyCartUpdated(templateId: TemplateId) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(CART_SYNC_EVENT, { detail: templateId }));
  }
}

export function useTemplateCart(templateId: TemplateId) {
  const { user } = useSharedAuth();
  const [items, setItems] = useState<CartLineItem[]>(() => getTemplateCartItems(templateId));
  const [voucherCodeInput, setVoucherCodeInput] = useState<string>('');
  const [appliedCode, setAppliedCode] = useState<string>('');
  const [cartFeedback, setCartFeedback] = useState<string>('');
  const [cartError, setCartError] = useState<string>('');
  const [lastCreatedOrder, setLastCreatedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    setItems(getTemplateCartItems(templateId));
    setAppliedCode('');
    setVoucherCodeInput('');
    setCartError('');
    setCartFeedback('');
  }, [templateId]);

  useEffect(() => {
    const onSync = (e: Event) => {
      const detail = (e as CustomEvent<TemplateId>).detail;
      if (!detail || detail === templateId) {
        setItems(getTemplateCartItems(templateId));
      }
    };
    window.addEventListener(CART_SYNC_EVENT, onSync);
    return () => window.removeEventListener(CART_SYNC_EVENT, onSync);
  }, [templateId]);

  const subtotal = useMemo(() => computeCartSubtotal(items), [items]);
  const totalCount = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);
  const vouchers = useMemo(() => getAvailableVouchers(templateId), [templateId]);

  const voucherEvaluation = useMemo(() => {
    if (!appliedCode) return null;
    return validateAndComputeVoucher(templateId, appliedCode, items, user);
  }, [appliedCode, items, templateId, user]);

  const appliedVoucher: VoucherRule | null =
    voucherEvaluation?.ok && voucherEvaluation.data ? voucherEvaluation.data.voucher : null;
  const discountAmount =
    voucherEvaluation?.ok && voucherEvaluation.data ? voucherEvaluation.data.discountAmount : 0;

  const quickAddDish = useCallback(
    (dish: MenuDish, quantity = 1) => {
      setCartError('');
      const defaults = resolveDefaultDishOptions(dish);
      const res = upsertTemplateCartItem(templateId, {
        dishId: dish.id,
        slug: dish.slug,
        name: dish.name,
        image: dish.images[0] ?? '',
        basePrice: dish.price,
        optionsExtra: defaults.optionsExtra,
        selectedOptionsLabel: defaults.selectedOptionsLabel,
        kitchenNote: '',
        quantity,
      });
      if (!res.ok || !res.data) {
        setCartError(res.error ?? 'Không thể thêm món vào giỏ.');
        return false;
      }
      setItems(res.data);
      notifyCartUpdated(templateId);
      setCartFeedback(`Đã thêm ${quantity}× ${dish.name}`);
      return true;
    },
    [templateId]
  );

  const addConfiguredItem = useCallback(
    (item: Omit<CartLineItem, 'lineKey' | 'templateId'>) => {
      setCartError('');
      const res = upsertTemplateCartItem(templateId, item);
      if (!res.ok || !res.data) {
        setCartError(res.error ?? 'Không thể thêm món vào giỏ.');
        return false;
      }
      setItems(res.data);
      notifyCartUpdated(templateId);
      setCartFeedback(`Đã thêm ${item.quantity}× ${item.name}`);
      return true;
    },
    [templateId]
  );

  const changeQty = useCallback(
    (lineKey: string, delta: number) => {
      setCartError('');
      const res = updateTemplateCartLineQty(templateId, lineKey, delta);
      if (!res.ok || !res.data) {
        setCartError(res.error ?? 'Không thể cập nhật số lượng.');
        return false;
      }
      setItems(res.data);
      notifyCartUpdated(templateId);
      return true;
    },
    [templateId]
  );

  const removeItem = useCallback(
    (lineKey: string) => {
      setItems(removeTemplateCartLine(templateId, lineKey));
      notifyCartUpdated(templateId);
    },
    [templateId]
  );

  const clearCart = useCallback(() => {
    clearTemplateCart(templateId);
    setItems([]);
    setAppliedCode('');
    notifyCartUpdated(templateId);
  }, [templateId]);

  const applyVoucher = useCallback(
    (code?: string) => {
      const target = (code ?? voucherCodeInput).trim();
      const res = validateAndComputeVoucher(templateId, target, items, user);
      if (!res.ok || !res.data) {
        setCartError(res.error ?? 'Mã giảm giá chưa hợp lệ.');
        return false;
      }
      setCartError('');
      setAppliedCode(res.data.voucher.code);
      setVoucherCodeInput(res.data.voucher.code);
      return true;
    },
    [items, templateId, user, voucherCodeInput]
  );

  const removeVoucher = useCallback(() => {
    setAppliedCode('');
    setCartError('');
  }, []);

  const getPricingForFulfillment = useCallback(
    (fulfillmentType: FulfillmentType) =>
      calculateOrderPricing(items, fulfillmentType, discountAmount),
    [discountAmount, items]
  );

  const placeOrder = useCallback(
    (payload: {
      customerName: string;
      phone: string;
      email: string;
      fulfillmentType: FulfillmentType;
      address?: string;
      pickupTime?: string;
      bookingRef?: string;
      paymentMethod: string;
      note?: string;
    }) => {
      setCartError('');
      const res = createUnifiedOrder(
        {
          templateId,
          ownerEmail: user?.email,
          ...payload,
          voucherCode: appliedVoucher?.code,
          items,
        },
        user
      );
      if (!res.ok || !res.data) {
        setCartError(res.error ?? 'Không thể hoàn tất đơn đặt món.');
        return null;
      }
      setItems([]);
      setAppliedCode('');
      setLastCreatedOrder(res.data);
      notifyCartUpdated(templateId);
      return res.data;
    },
    [appliedVoucher?.code, items, templateId, user]
  );

  const userOrders = useMemo(
    () => getOrdersForUser(user?.email, templateId),
    [templateId, user?.email, lastCreatedOrder]
  );

  return {
    items,
    totalCount,
    subtotal,
    vouchers,
    voucherCodeInput,
    setVoucherCodeInput,
    appliedVoucher,
    discountAmount,
    cartError,
    setCartError,
    cartFeedback,
    lastCreatedOrder,
    setLastCreatedOrder,
    userOrders,
    quickAddDish,
    addConfiguredItem,
    changeQty,
    removeItem,
    clearCart,
    applyVoucher,
    removeVoucher,
    getPricingForFulfillment,
    placeOrder,
  };
}
