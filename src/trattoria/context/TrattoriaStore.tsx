import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { formatVnd } from '../../hooks/useDocumentTheme';
import { TRATTORIA_VOUCHERS } from '../data/trattoriaData';
import {
  DraftOrderRecord,
  LocalUserProfile,
  TrattoriaBookingRecord,
  TrattoriaCartItem,
  VoucherItem,
} from '../types';

export interface ToastNotification {
  id: string;
  title: string;
  meta?: string;
  image?: string;
}

interface TrattoriaStoreValue {
  // Micro-interaction Toasts
  toasts: ToastNotification[];
  dismissToast: (id: string) => void;
  // Cart
  cartItems: TrattoriaCartItem[];
  addToCart: (item: Omit<TrattoriaCartItem, 'lineKey'>) => void;
  updateQty: (lineKey: string, delta: number) => void;
  removeLine: (lineKey: string) => void;
  clearCart: () => void;
  totalCount: number;
  subtotal: number;
  // Voucher
  appliedCode: string;
  appliedVoucher: VoucherItem | null;
  voucherError: string;
  voucherMinWarning: string;
  applyVoucherCode: (code: string) => boolean;
  removeVoucher: () => void;
  discountAmount: number;
  // Draft Orders (Local browser storage — transparent non-backend mode)
  draftOrders: DraftOrderRecord[];
  createDraftOrder: (
    payload: Omit<DraftOrderRecord, 'draftId' | 'createdAt'>
  ) => DraftOrderRecord;
  // Bookings
  bookings: TrattoriaBookingRecord[];
  createBooking: (
    payload: Omit<TrattoriaBookingRecord, 'bookingRef' | 'createdAt'>
  ) => TrattoriaBookingRecord;
  // Local Member Account
  user: LocalUserProfile | null;
  loginLocal: (email: string, password: string) => { ok: boolean; error?: string };
  registerLocal: (
    fullName: string,
    email: string,
    phone: string,
    password: string
  ) => { ok: boolean; error?: string };
  updateProfile: (
    patch: Partial<LocalUserProfile>
  ) => { ok: boolean; error?: string };
  logoutLocal: () => void;
}

const TrattoriaContext = createContext<TrattoriaStoreValue | null>(null);

const K_CART = 'cf_trattoria_cart_v4';
const K_VOUCHER = 'cf_trattoria_voucher_v4';
const K_ORDERS = 'cf_trattoria_orders_v4';
const K_BOOKINGS = 'cf_trattoria_bookings_v4';
const K_USER = 'cf_trattoria_user_v4';
const K_ACCOUNTS = 'cf_trattoria_accounts_v4';

interface StoredAccount extends LocalUserProfile {
  passwordHashSim: string;
}

function safeStorageGet(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota / private mode restriction safely
  }
}

function safeStorageRemove(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignore
  }
}

function encodePasswordSafe(raw: string): string {
  return btoa(encodeURIComponent(raw));
}

function safeParseArray<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const TrattoriaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<TrattoriaCartItem[]>(() =>
    safeParseArray<TrattoriaCartItem>(K_CART)
  );

  const [appliedCode, setAppliedCode] = useState<string>(() => {
    return safeStorageGet(K_VOUCHER) || '';
  });
  const [voucherError, setVoucherError] = useState<string>('');

  const [draftOrders, setDraftOrders] = useState<DraftOrderRecord[]>(() =>
    safeParseArray<DraftOrderRecord>(K_ORDERS)
  );

  const [bookings, setBookings] = useState<TrattoriaBookingRecord[]>(() =>
    safeParseArray<TrattoriaBookingRecord>(K_BOOKINGS)
  );

  const [user, setUser] = useState<LocalUserProfile | null>(() => {
    try {
      const raw = localStorage.getItem(K_USER);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  const pushToast = (toast: Omit<ToastNotification, 'id'>) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  useEffect(() => {
    safeStorageSet(K_CART, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    if (appliedCode) safeStorageSet(K_VOUCHER, appliedCode);
    else safeStorageRemove(K_VOUCHER);
  }, [appliedCode]);

  useEffect(() => {
    safeStorageSet(K_ORDERS, JSON.stringify(draftOrders));
  }, [draftOrders]);

  useEffect(() => {
    safeStorageSet(K_BOOKINGS, JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    if (user) safeStorageSet(K_USER, JSON.stringify(user));
    else safeStorageRemove(K_USER);
  }, [user]);

  const addToCart = (item: Omit<TrattoriaCartItem, 'lineKey'>) => {
    const lineKey = `${item.dishId}__${item.selectedOptionsLabel}__${item.kitchenNote.trim()}`;
    setCartItems((prev) => {
      const found = prev.find((p) => p.lineKey === lineKey);
      if (found) {
        return prev.map((p) =>
          p.lineKey === lineKey ? { ...p, quantity: p.quantity + item.quantity } : p
        );
      }
      return [...prev, { ...item, lineKey }];
    });
    pushToast({
      title: `Đã thêm ${item.quantity}× ${item.name}`,
      meta: 'Đã cập nhật vào Giỏ bàn ăn · Nhấn để kiểm tra',
      image: item.image,
    });
  };

  const updateQty = (lineKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((p) => (p.lineKey === lineKey ? { ...p, quantity: p.quantity + delta } : p))
        .filter((p) => p.quantity > 0)
    );
  };

  const removeLine = (lineKey: string) => {
    setCartItems((prev) => prev.filter((p) => p.lineKey !== lineKey));
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCode('');
  };

  const totalCount = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () =>
      cartItems.reduce((sum, i) => sum + (i.basePrice + i.optionsExtra) * i.quantity, 0),
    [cartItems]
  );

  const resolveVoucherCode = (code: string) => {
    const upper = code.trim().toUpperCase();
    if (upper === 'NONNA50K') return 'NONNA2EUR';
    if (upper === 'FAMIGLIA120') return 'FAMIGLIA5';
    return upper;
  };

  const appliedVoucher = useMemo(() => {
    if (!appliedCode) return null;
    const normalized = resolveVoucherCode(appliedCode);
    const v = TRATTORIA_VOUCHERS.find(
      (item) => item.code.toUpperCase() === normalized
    );
    if (!v || v.status !== 'active') return null;
    if (subtotal < v.minOrderAmount) return null;
    return v;
  }, [appliedCode, subtotal]);

  const voucherMinWarning = useMemo(() => {
    if (!appliedCode || subtotal === 0) return '';
    const normalized = resolveVoucherCode(appliedCode);
    const v = TRATTORIA_VOUCHERS.find(
      (item) => item.code.toUpperCase() === normalized
    );
    if (v && v.status === 'active' && subtotal < v.minOrderAmount) {
      return `Mã ${v.code} tạm ngưng trừ tiền vì tạm tính hiện tại thấp hơn mức tối thiểu ${formatVnd(v.minOrderAmount)}.`;
    }
    return '';
  }, [appliedCode, subtotal]);

  const discountAmount = useMemo(() => {
    if (!appliedVoucher) return 0;
    if (appliedVoucher.discountType === 'fixed') {
      return Math.min(appliedVoucher.discountValue, subtotal);
    }
    const rawPct = (subtotal * appliedVoucher.discountValue) / 100;
    return appliedVoucher.maxDiscount ? Math.min(rawPct, appliedVoucher.maxDiscount) : rawPct;
  }, [appliedVoucher, subtotal]);

  const applyVoucherCode = (rawCode: string): boolean => {
    const clean = resolveVoucherCode(rawCode);
    if (!clean) {
      setVoucherError('Vui lòng nhập mã giảm giá.');
      return false;
    }
    const found = TRATTORIA_VOUCHERS.find((v) => v.code.toUpperCase() === clean);
    if (!found) {
      setVoucherError(`Mã "${clean}" không tồn tại. Vui lòng kiểm tra tại trang Ưu Đãi.`);
      return false;
    }
    if (found.status !== 'active') {
      setVoucherError(`Mã "${clean}" chưa đến thời gian mở áp dụng (${found.validUntil}).`);
      return false;
    }
    if (subtotal < found.minOrderAmount) {
      setVoucherError(
        `Đơn hàng cần đạt tối thiểu ${formatVnd(found.minOrderAmount)} để dùng mã ${found.code}.`
      );
      return false;
    }
    setAppliedCode(found.code);
    setVoucherError('');
    pushToast({
      title: `Đã kích hoạt mã ưu đãi ${found.code}`,
      meta: found.title,
    });
    return true;
  };

  const removeVoucher = () => {
    setAppliedCode('');
    setVoucherError('');
  };

  const createDraftOrder = (
    payload: Omit<DraftOrderRecord, 'draftId' | 'createdAt'>
  ): DraftOrderRecord => {
    const record: DraftOrderRecord = {
      ...payload,
      draftId: `CF-DRAFT-${Math.floor(10000 + Math.random() * 90000)}`,
      createdAt: new Date().toLocaleString('vi-VN'),
    };
    setDraftOrders((prev) => [record, ...prev]);
    clearCart();
    return record;
  };

  const createBooking = (
    payload: Omit<TrattoriaBookingRecord, 'bookingRef' | 'createdAt'>
  ): TrattoriaBookingRecord => {
    const rec: TrattoriaBookingRecord = {
      ...payload,
      bookingRef: `CF-TABLE-${Math.floor(10000 + Math.random() * 90000)}`,
      createdAt: new Date().toLocaleString('vi-VN'),
    };
    setBookings((prev) => [rec, ...prev]);
    return rec;
  };

  const getStoredAccounts = (): StoredAccount[] => safeParseArray<StoredAccount>(K_ACCOUNTS);

  const loginLocal = (email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail.includes('@')) {
      return { ok: false, error: 'Email đăng nhập không hợp lệ.' };
    }
    if (password.length < 6) {
      return { ok: false, error: 'Mật khẩu cần tối thiểu 6 ký tự.' };
    }
    const accounts = getStoredAccounts();
    const matched = accounts.find((a) => a.email.toLowerCase() === cleanEmail);
    if (!matched) {
      return {
        ok: false,
        error: 'Chưa tìm thấy hồ sơ trên trình duyệt này. Vui lòng chuyển sang tab Đăng ký!',
      };
    }
    const expectedEncoded = encodePasswordSafe(password);
    if (matched.passwordHashSim !== expectedEncoded && matched.passwordHashSim !== password) {
      return { ok: false, error: 'Mật khẩu chưa chính xác. Vui lòng thử lại.' };
    }
    const { passwordHashSim: _unused, ...profile } = matched;
    setUser(profile);
    return { ok: true };
  };

  const registerLocal = (
    fullName: string,
    email: string,
    phone: string,
    password: string
  ) => {
    if (fullName.trim().length < 2) {
      return { ok: false, error: 'Vui lòng nhập họ tên ít nhất 2 ký tự.' };
    }
    const cleanEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, error: 'Định dạng email chưa hợp lệ.' };
    }
    if (!/^(0|\+84|\+49|\+[1-9][0-9]{0,2})[0-9]{7,12}$/.test(phone.replace(/[\s\-()/]/g, ''))) {
      return { ok: false, error: 'Số điện thoại chưa hợp lệ (VD: +49 170 1234567 hoặc 0901234567).' };
    }
    if (password.length < 6) {
      return { ok: false, error: 'Mật khẩu đăng ký cần tối thiểu 6 ký tự.' };
    }
    const accounts = getStoredAccounts();
    if (accounts.some((a) => a.email.toLowerCase() === cleanEmail)) {
      return { ok: false, error: 'Email này đã đăng ký trên trình duyệt. Vui lòng Đăng nhập.' };
    }
    const newProfile: LocalUserProfile = {
      fullName: fullName.trim(),
      email: cleanEmail,
      phone: phone.trim(),
      defaultAddress: '',
      favoriteWine: 'Chianti Classico Riserva',
      memberTier: 'Famiglia Member',
      joinedAt: new Date().toLocaleDateString('vi-VN'),
    };
    const nextAccounts: StoredAccount[] = [
      ...accounts,
      { ...newProfile, passwordHashSim: encodePasswordSafe(password) },
    ];
    safeStorageSet(K_ACCOUNTS, JSON.stringify(nextAccounts));
    setUser(newProfile);
    return { ok: true };
  };

  const updateProfile = (patch: Partial<LocalUserProfile>) => {
    if (!user) return { ok: false, error: 'Phiên đăng nhập không tồn tại.' };
    const nextName = (patch.fullName ?? user.fullName).trim();
    const nextPhone = (patch.phone ?? user.phone).trim();
    if (nextName.length < 2) {
      return { ok: false, error: 'Họ và tên không được để trống (tối thiểu 2 ký tự).' };
    }
    if (!/^(0|\+84|\+49|\+[1-9][0-9]{0,2})[0-9]{7,12}$/.test(nextPhone.replace(/[\s\-()/]/g, ''))) {
      return {
        ok: false,
        error: 'Số điện thoại cập nhật chưa hợp lệ (VD: +49 170 1234567 hoặc 0901234567).',
      };
    }
    const sanitizedPatch: Partial<LocalUserProfile> = {
      ...patch,
      fullName: nextName,
      phone: nextPhone,
    };
    const updated = { ...user, ...sanitizedPatch };
    setUser(updated);
    const accounts = getStoredAccounts().map((a) =>
      a.email === user.email ? { ...a, ...sanitizedPatch } : a
    );
    safeStorageSet(K_ACCOUNTS, JSON.stringify(accounts));
    return { ok: true };
  };

  const logoutLocal = () => setUser(null);

  return (
    <TrattoriaContext.Provider
      value={{
        toasts,
        dismissToast,
        cartItems,
        addToCart,
        updateQty,
        removeLine,
        clearCart,
        totalCount,
        subtotal,
        appliedCode,
        appliedVoucher,
        voucherError,
        voucherMinWarning,
        applyVoucherCode,
        removeVoucher,
        discountAmount,
        draftOrders,
        createDraftOrder,
        bookings,
        createBooking,
        user,
        loginLocal,
        registerLocal,
        updateProfile,
        logoutLocal,
      }}
    >
      {children}
    </TrattoriaContext.Provider>
  );
};

export function useTrattoria() {
  const ctx = useContext(TrattoriaContext);
  if (!ctx) throw new Error('useTrattoria must be used inside TrattoriaProvider');
  return ctx;
}
