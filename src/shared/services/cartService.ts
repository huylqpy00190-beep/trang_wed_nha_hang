import { ServiceResult } from '../api/contracts';
import { CartLineItem, TemplateId } from '../models';
import { readStorageArray, removeStorageKey, writeStorageJson } from '../utils/storage';
import { getDishById } from './menuService';

function getCartStorageKey(templateId: TemplateId): string {
  return `agy_tpl_cart_v1_${templateId}`;
}

export function getTemplateCartItems(templateId: TemplateId): CartLineItem[] {
  return readStorageArray<CartLineItem>(getCartStorageKey(templateId));
}

export function saveTemplateCartItems(templateId: TemplateId, items: CartLineItem[]): void {
  writeStorageJson(getCartStorageKey(templateId), items);
}

export function clearTemplateCart(templateId: TemplateId): void {
  removeStorageKey(getCartStorageKey(templateId));
}

export function buildCartLineKey(item: Omit<CartLineItem, 'lineKey'>): string {
  return `${item.dishId}__${item.selectedOptionsLabel}__${item.weightKg ?? 1}__${item.kitchenNote.trim()}`;
}

export function upsertTemplateCartItem(
  templateId: TemplateId,
  incoming: Omit<CartLineItem, 'lineKey' | 'templateId'>
): ServiceResult<CartLineItem[]> {
  const dish = getDishById(templateId, incoming.dishId);
  if (dish?.availability === 'sold_out') {
    return { ok: false, error: 'Món ăn này hiện đã hết suất phục vụ trong ngày.' };
  }

  const current = getTemplateCartItems(templateId);
  const totalDishQtyAlready = current
    .filter((i) => i.dishId === incoming.dishId)
    .reduce((sum, i) => sum + i.quantity, 0);

  if (
    dish?.availability === 'limited' &&
    typeof dish.remainingPortions === 'number' &&
    totalDishQtyAlready + incoming.quantity > dish.remainingPortions
  ) {
    return {
      ok: false,
      error: `Món "${dish.name}" chỉ còn tối đa ${dish.remainingPortions} phần hôm nay.`,
    };
  }

  const fullItem: Omit<CartLineItem, 'lineKey'> = { ...incoming, templateId };
  const lineKey = buildCartLineKey(fullItem);
  const existing = current.find((i) => i.lineKey === lineKey);

  const next = existing
    ? current.map((i) =>
        i.lineKey === lineKey ? { ...i, quantity: i.quantity + incoming.quantity } : i
      )
    : [...current, { ...fullItem, lineKey }];

  saveTemplateCartItems(templateId, next);
  return { ok: true, data: next };
}

export function updateTemplateCartLineQty(
  templateId: TemplateId,
  lineKey: string,
  delta: number
): ServiceResult<CartLineItem[]> {
  const current = getTemplateCartItems(templateId);
  const target = current.find((i) => i.lineKey === lineKey);
  if (!target) return { ok: true, data: current };

  if (delta > 0) {
    const dish = getDishById(templateId, target.dishId);
    const totalDishQty = current
      .filter((i) => i.dishId === target.dishId)
      .reduce((sum, i) => sum + i.quantity, 0);
    if (
      dish?.availability === 'limited' &&
      typeof dish.remainingPortions === 'number' &&
      totalDishQty + delta > dish.remainingPortions
    ) {
      return {
        ok: false,
        error: `Món "${dish.name}" chỉ còn giới hạn ${dish.remainingPortions} phần trong ngày.`,
      };
    }
  }

  const next = current
    .map((i) => (i.lineKey === lineKey ? { ...i, quantity: i.quantity + delta } : i))
    .filter((i) => i.quantity > 0);

  saveTemplateCartItems(templateId, next);
  return { ok: true, data: next };
}

export function removeTemplateCartLine(
  templateId: TemplateId,
  lineKey: string
): CartLineItem[] {
  const next = getTemplateCartItems(templateId).filter((i) => i.lineKey !== lineKey);
  saveTemplateCartItems(templateId, next);
  return next;
}

export function computeCartSubtotal(items: CartLineItem[]): number {
  return items.reduce((sum, item) => {
    const weight = item.weightKg ?? 1;
    const unit = item.basePrice * weight + item.optionsExtra;
    return sum + unit * item.quantity;
  }, 0);
}
