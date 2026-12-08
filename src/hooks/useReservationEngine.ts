import { useEffect, useState } from 'react';
import { ReservationRecord } from '../types/concept';

export interface ReservationInput {
  guestName: string;
  phone: string;
  date: string;
  timeSlot: string;
  guests: number;
  seatingZone: string;
  notes: string;
}

export function useReservationEngine(conceptId: string, defaultZone = 'Khu vực tiêu chuẩn') {
  const storageKey = `restaurant_resv_${conceptId}`;
  const today = new Date().toISOString().slice(0, 10);

  const [history, setHistory] = useState<ReservationRecord[]>(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState<ReservationInput>({
    guestName: '',
    phone: '',
    date: today,
    timeSlot: '19:00',
    guests: 2,
    seatingZone: defaultZone,
    notes: '',
  });

  const [error, setError] = useState<string>('');
  const [confirmed, setConfirmed] = useState<ReservationRecord | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(history));
    } catch {
      // ignore
    }
  }, [history, storageKey]);

  const updateField = <K extends keyof ReservationInput>(key: K, value: ReservationInput[K]) => {
    setError('');
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const submitReservation = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (form.guestName.trim().length < 2) {
      setError('Vui lòng nhập họ tên người đặt bàn (ít nhất 2 ký tự).');
      return null;
    }
    const cleanPhone = form.phone.replace(/[\s\-()/]/g, '');
    if (!/^(0|\+84|\+49|\+[1-9][0-9]{0,2})[0-9]{7,12}$/.test(cleanPhone)) {
      setError('Vui lòng nhập số điện thoại hợp lệ (VD: +49 170 1234567 hoặc 0901234567).');
      return null;
    }
    if (!form.date) {
      setError('Vui lòng chọn ngày dùng bữa.');
      return null;
    }
    const record: ReservationRecord = {
      bookingCode: `RSV-${conceptId.slice(0, 3).toUpperCase()}-${Math.floor(10000 + Math.random() * 90000)}`,
      conceptId,
      ...form,
      createdAt: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
    };
    setHistory((prev) => [record, ...prev]);
    setConfirmed(record);
    setError('');
    return record;
  };

  const resetConfirmation = () => setConfirmed(null);

  return {
    form,
    updateField,
    submitReservation,
    error,
    confirmed,
    resetConfirmation,
    history,
    isModalOpen,
    setIsModalOpen,
  };
}
