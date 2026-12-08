import { useEffect, useMemo, useState } from 'react';
import { CartEntry } from '../types/concept';

export function useCartEngine(conceptId: string) {
  const storageKey = `restaurant_cart_${conceptId}`;
  const [items, setItems] = useState<CartEntry[]>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);
  const [lastOrderCode, setLastOrderCode] = useState<string | null>(null);
  const [orderError, setOrderError] = useState<string>('');

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  }, [items, storageKey]);

  const addItem = (entry: Omit<CartEntry, 'key' | 'quantity'> & { quantity?: number }) => {
    const key = `${entry.dishId}__${entry.optionSummary || 'std'}__${entry.weightKg || 1}`;
    const qtyToAdd = entry.quantity ?? 1;
    setLastOrderCode(null);
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + qtyToAdd } : i));
      }
      return [...prev, { ...entry, key, quantity: qtyToAdd }];
    });
  };

  const updateQuantity = (key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  };

  const clearCart = () => setItems([]);

  const submitOrder = (customerPhone: string, note = '') => {
    if (!items.length) {
      setOrderError('Giỏ hàng đang trống.');
      return null;
    }
    const cleanPhone = customerPhone.replace(/[\s\-()/]/g, '');
    if (!/^(0|\+84|\+49|\+[1-9][0-9]{0,2})[0-9]{7,12}$/.test(cleanPhone)) {
      setOrderError('Vui lòng nhập số điện thoại hợp lệ (VD: +49 170 1234567 hoặc 0909123456) trước khi gửi đơn.');
      return null;
    }
    setOrderError('');
    const code = `ORD-${conceptId.slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setLastOrderCode(`${code}${note ? ` (${note})` : ''}`);
    setItems([]);
    return code;
  };

  const totalCount = useMemo(() => items.reduce((acc, i) => acc + i.quantity, 0), [items]);

  const totalAmount = useMemo(
    () =>
      items.reduce((acc, i) => {
        const weightFactor = i.weightKg ?? 1;
        const lineUnit = i.unitPrice * weightFactor + (i.extraFee ?? 0);
        return acc + lineUnit * i.quantity;
      }, 0),
    [items]
  );

  return {
    items,
    isOpen,
    setIsOpen,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    submitOrder,
    totalCount,
    totalAmount,
    lastOrderCode,
    setLastOrderCode,
    orderError,
    setOrderError,
  };
}
