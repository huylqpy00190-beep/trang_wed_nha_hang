import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ServiceResult } from '../api/contracts';
import { MemberUser } from '../models';
import {
  readStorageArray,
  readStorageJson,
  removeStorageKey,
  writeStorageJson,
} from '../utils/storage';
import { isValidEmail, isValidPhone } from '../utils/validators';

/**
 * Preserves backward-compatible storage keys (`cf_trattoria_accounts_v4` & `cf_trattoria_user_v4`)
 * per Rule 3 & Rule 5 while providing Unified Single Sign-On across all 14 restaurant templates.
 */
const SHARED_ACCOUNTS_KEY = 'cf_trattoria_accounts_v4';
const SHARED_SESSION_KEY = 'cf_trattoria_user_v4';
const AUTH_SYNC_EVENT = 'agy:shared-auth-sync';

interface StoredMemberAccount extends MemberUser {
  passwordHashSim: string;
}

function encodePasswordLocal(raw: string): string {
  return btoa(encodeURIComponent(raw));
}

export interface SharedAuthContextValue {
  user: MemberUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => ServiceResult<MemberUser>;
  register: (input: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword?: string;
  }) => ServiceResult<MemberUser>;
  updateProfile: (patch: Partial<Omit<MemberUser, 'email' | 'joinedAt'>>) => ServiceResult<MemberUser>;
  changePassword: (currentPassword: string, newPassword: string) => ServiceResult<true>;
  logout: () => void;
}

const SharedAuthContext = createContext<SharedAuthContextValue | null>(null);

export const SharedAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<MemberUser | null>(() =>
    readStorageJson<MemberUser | null>(SHARED_SESSION_KEY, null)
  );

  const broadcastSync = useCallback((nextUser: MemberUser | null) => {
    setUser(nextUser);
    if (nextUser) {
      writeStorageJson(SHARED_SESSION_KEY, nextUser);
    } else {
      removeStorageKey(SHARED_SESSION_KEY);
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(AUTH_SYNC_EVENT));
    }
  }, []);

  useEffect(() => {
    const syncFromStorage = () => {
      setUser(readStorageJson<MemberUser | null>(SHARED_SESSION_KEY, null));
    };
    window.addEventListener('storage', syncFromStorage);
    window.addEventListener(AUTH_SYNC_EVENT, syncFromStorage);
    return () => {
      window.removeEventListener('storage', syncFromStorage);
      window.removeEventListener(AUTH_SYNC_EVENT, syncFromStorage);
    };
  }, []);

  const login = useCallback(
    (email: string, password: string): ServiceResult<MemberUser> => {
      const cleanEmail = email.trim().toLowerCase();
      if (!isValidEmail(cleanEmail)) {
        return { ok: false, error: 'Địa chỉ Email đăng nhập không hợp lệ.' };
      }
      if (password.length < 6) {
        return { ok: false, error: 'Mật khẩu cần tối thiểu 6 ký tự.' };
      }

      const accounts = readStorageArray<StoredMemberAccount>(SHARED_ACCOUNTS_KEY);
      const matched = accounts.find((acc) => acc.email.toLowerCase() === cleanEmail);
      if (!matched) {
        return {
          ok: false,
          error: 'Chưa tìm thấy tài khoản với Email này. Vui lòng đăng ký thành viên mới.',
        };
      }

      const expected = encodePasswordLocal(password);
      if (matched.passwordHashSim !== expected && matched.passwordHashSim !== password) {
        return { ok: false, error: 'Mật khẩu chưa chính xác. Vui lòng kiểm tra lại.' };
      }

      const { passwordHashSim: _ignored, ...profile } = matched;
      broadcastSync(profile);
      return { ok: true, data: profile };
    },
    [broadcastSync]
  );

  const register = useCallback(
    (input: {
      fullName: string;
      email: string;
      phone: string;
      password: string;
      confirmPassword?: string;
    }): ServiceResult<MemberUser> => {
      if (input.fullName.trim().length < 2) {
        return { ok: false, error: 'Vui lòng nhập họ và tên tối thiểu 2 ký tự.' };
      }
      const cleanEmail = input.email.trim().toLowerCase();
      if (!isValidEmail(cleanEmail)) {
        return { ok: false, error: 'Định dạng Email đăng ký chưa hợp lệ.' };
      }
      if (!isValidPhone(input.phone)) {
        return {
          ok: false,
          error: 'Số điện thoại chưa hợp lệ (VD: +49 170 1234567 hoặc 0901234567).',
        };
      }
      if (input.password.length < 6) {
        return { ok: false, error: 'Mật khẩu đăng ký cần tối thiểu 6 ký tự.' };
      }
      if (
        input.confirmPassword !== undefined &&
        input.confirmPassword !== input.password
      ) {
        return { ok: false, error: 'Mật khẩu xác nhận không khớp.' };
      }

      const accounts = readStorageArray<StoredMemberAccount>(SHARED_ACCOUNTS_KEY);
      if (accounts.some((acc) => acc.email.toLowerCase() === cleanEmail)) {
        return {
          ok: false,
          error: 'Email này đã được đăng ký. Vui lòng chuyển sang Đăng nhập.',
        };
      }

      const profile: MemberUser = {
        fullName: input.fullName.trim(),
        email: cleanEmail,
        phone: input.phone.trim(),
        defaultAddress: '',
        favoriteWine: 'Sommelier Pairing Selection',
        memberTier: 'Platform Gourmet Member',
        joinedAt: new Date().toLocaleDateString('vi-VN'),
      };

      const nextAccounts: StoredMemberAccount[] = [
        ...accounts,
        { ...profile, passwordHashSim: encodePasswordLocal(input.password) },
      ];
      writeStorageJson(SHARED_ACCOUNTS_KEY, nextAccounts);
      broadcastSync(profile);
      return { ok: true, data: profile };
    },
    [broadcastSync]
  );

  const updateProfile = useCallback(
    (patch: Partial<Omit<MemberUser, 'email' | 'joinedAt'>>): ServiceResult<MemberUser> => {
      if (!user) {
        return { ok: false, error: 'Phiên đăng nhập không tồn tại.' };
      }
      const nextName = (patch.fullName ?? user.fullName).trim();
      const nextPhone = (patch.phone ?? user.phone).trim();
      if (nextName.length < 2) {
        return { ok: false, error: 'Họ và tên cần tối thiểu 2 ký tự.' };
      }
      if (!isValidPhone(nextPhone)) {
        return { ok: false, error: 'Số điện thoại cập nhật chưa hợp lệ.' };
      }

      const updated: MemberUser = {
        ...user,
        ...patch,
        fullName: nextName,
        phone: nextPhone,
      };

      const accounts = readStorageArray<StoredMemberAccount>(SHARED_ACCOUNTS_KEY).map((acc) =>
        acc.email.toLowerCase() === user.email.toLowerCase() ? { ...acc, ...updated } : acc
      );
      writeStorageJson(SHARED_ACCOUNTS_KEY, accounts);
      broadcastSync(updated);
      return { ok: true, data: updated };
    },
    [broadcastSync, user]
  );

  const changePassword = useCallback(
    (currentPassword: string, newPassword: string): ServiceResult<true> => {
      if (!user) {
        return { ok: false, error: 'Vui lòng đăng nhập trước khi đổi mật khẩu.' };
      }
      if (newPassword.length < 6) {
        return { ok: false, error: 'Mật khẩu mới cần tối thiểu 6 ký tự.' };
      }
      const accounts = readStorageArray<StoredMemberAccount>(SHARED_ACCOUNTS_KEY);
      const target = accounts.find((acc) => acc.email.toLowerCase() === user.email.toLowerCase());
      if (!target) {
        return { ok: false, error: 'Không tìm thấy bản ghi tài khoản.' };
      }
      const expected = encodePasswordLocal(currentPassword);
      if (target.passwordHashSim !== expected && target.passwordHashSim !== currentPassword) {
        return { ok: false, error: 'Mật khẩu hiện tại không chính xác.' };
      }

      const updatedAccounts = accounts.map((acc) =>
        acc.email.toLowerCase() === user.email.toLowerCase()
          ? { ...acc, passwordHashSim: encodePasswordLocal(newPassword) }
          : acc
      );
      writeStorageJson(SHARED_ACCOUNTS_KEY, updatedAccounts);
      return { ok: true, data: true };
    },
    [user]
  );

  const logout = useCallback(() => {
    broadcastSync(null);
  }, [broadcastSync]);

  const value = useMemo<SharedAuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      register,
      updateProfile,
      changePassword,
      logout,
    }),
    [changePassword, login, logout, register, updateProfile, user]
  );

  return <SharedAuthContext.Provider value={value}>{children}</SharedAuthContext.Provider>;
};

export function useSharedAuth(): SharedAuthContextValue {
  const ctx = useContext(SharedAuthContext);
  if (!ctx) {
    throw new Error('useSharedAuth must be used inside SharedAuthProvider');
  }
  return ctx;
}
