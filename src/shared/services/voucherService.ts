import { ServiceResult } from '../api/contracts';
import { CartLineItem, MemberUser, TemplateId, VoucherRule } from '../models';
import { formatEur } from '../utils/currency';
import { computeCartSubtotal } from './cartService';
import { getDishById } from './menuService';
import { getTemplateCatalog } from './templateRegistryService';

export function getAvailableVouchers(templateId: TemplateId): VoucherRule[] {
  return getTemplateCatalog(templateId).vouchers;
}

export function validateAndComputeVoucher(
  templateId: TemplateId,
  rawCode: string,
  cartItems: CartLineItem[],
  user: MemberUser | null
): ServiceResult<{ voucher: VoucherRule; discountAmount: number }> {
  const clean = rawCode.trim().toUpperCase();
  if (!clean) {
    return { ok: false, error: 'Vui lòng nhập mã giảm giá.' };
  }

  const vouchers = getAvailableVouchers(templateId);
  const found = vouchers.find((v) => v.code.toUpperCase() === clean);
  if (!found) {
    return { ok: false, error: `Mã "${clean}" không tồn tại hoặc không áp dụng cho nhà hàng này.` };
  }

  if (found.status !== 'active') {
    return {
      ok: false,
      error: `Mã "${found.code}" chưa trong thời gian áp dụng (${found.validUntil}).`,
    };
  }

  if (found.requiresAuth && !user) {
    return {
      ok: false,
      error: `Mã "${found.code}" dành riêng cho Thành viên. Vui lòng đăng nhập tài khoản trước khi áp dụng.`,
    };
  }

  const subtotal = computeCartSubtotal(cartItems);
  if (subtotal < found.minOrderAmount) {
    return {
      ok: false,
      error: `Đơn hàng cần đạt tối thiểu ${formatEur(found.minOrderAmount)} để dùng mã ${found.code}.`,
    };
  }

  if (found.minMatchingItems && found.minMatchingItems > 0) {
    const matchingQty = cartItems.reduce((sum, item) => {
      if (!found.requiredCategories || found.requiredCategories.length === 0) {
        return sum + item.quantity;
      }
      const dish = getDishById(templateId, item.dishId);
      if (dish && found.requiredCategories.includes(dish.category)) {
        return sum + item.quantity;
      }
      return sum;
    }, 0);

    if (matchingQty < found.minMatchingItems) {
      return {
        ok: false,
        error: `Mã ${found.code} yêu cầu tối thiểu ${found.minMatchingItems} món thuộc nhóm quy định trong giỏ hàng.`,
      };
    }
  }

  let discountAmount = 0;
  if (found.discountType === 'fixed') {
    discountAmount = Math.min(found.discountValue, subtotal);
  } else {
    const rawPct = (subtotal * found.discountValue) / 100;
    discountAmount = found.maxDiscount ? Math.min(rawPct, found.maxDiscount) : rawPct;
  }

  return {
    ok: true,
    data: { voucher: found, discountAmount },
  };
}
