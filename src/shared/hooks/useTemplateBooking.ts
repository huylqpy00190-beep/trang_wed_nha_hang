import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSharedAuth } from '../auth';
import { BookingRecord, TemplateId } from '../models';
import {
  cancelUserBooking,
  createUnifiedBooking,
  getBookingsForUser,
  getSeatingZones,
  getTimeSlotAvailability,
} from '../services';
import { getLocalTodayIso } from '../utils/validators';

export function useTemplateBooking(templateId: TemplateId) {
  const { user } = useSharedAuth();
  const today = getLocalTodayIso();
  const zones = useMemo(() => getSeatingZones(templateId), [templateId]);

  const [guestName, setGuestName] = useState(user?.fullName ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [date, setDate] = useState(today);
  const [seatingZoneId, setSeatingZoneId] = useState(zones[0]?.id ?? '');
  const [timeSlot, setTimeSlot] = useState('19:00');
  const [guests, setGuests] = useState<number>(() =>
    Math.max(2, zones[0]?.minGuests ?? 2)
  );
  const [occasion, setOccasion] = useState('Bữa ăn thân mật');
  const [specialRequest, setSpecialRequest] = useState('');
  const [bookingError, setBookingError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);
  const [refreshTick, setRefreshTick] = useState(0);

  useEffect(() => {
    const firstZone = zones[0];
    setSeatingZoneId(firstZone?.id ?? '');
    if (firstZone) {
      setGuests((prev) =>
        Math.min(firstZone.maxGuests, Math.max(firstZone.minGuests, prev))
      );
    }
    setConfirmedBooking(null);
    setBookingError('');
  }, [templateId, zones]);

  useEffect(() => {
    if (user) {
      setGuestName((prev) => prev || user.fullName);
      setPhone((prev) => prev || user.phone);
      setEmail((prev) => prev || user.email);
    }
  }, [user]);

  const activeZone = useMemo(
    () => zones.find((z) => z.id === seatingZoneId) ?? zones[0],
    [seatingZoneId, zones]
  );

  const selectZone = useCallback(
    (zoneId: string) => {
      setSeatingZoneId(zoneId);
      setBookingError('');
      const picked = zones.find((z) => z.id === zoneId);
      if (picked) {
        setGuests((prev) => Math.min(picked.maxGuests, Math.max(picked.minGuests, prev)));
      }
    },
    [zones]
  );

  const timeSlots = useMemo(
    () => getTimeSlotAvailability(templateId, date, seatingZoneId),
    [date, seatingZoneId, templateId, confirmedBooking, refreshTick]
  );

  const userBookings = useMemo(
    () => getBookingsForUser(user?.email, templateId),
    [templateId, user?.email, confirmedBooking, refreshTick]
  );

  const submitBooking = useCallback(
    (e?: React.FormEvent) => {
      if (e) e.preventDefault();
      setBookingError('');
      const res = createUnifiedBooking({
        templateId,
        ownerEmail: user?.email,
        guestName,
        phone,
        email,
        date,
        timeSlot,
        guests,
        seatingZoneId,
        occasion,
        specialRequest,
      });
      if (!res.ok || !res.data) {
        setBookingError(res.error ?? 'Không thể tạo phiếu đặt bàn.');
        return null;
      }
      setConfirmedBooking(res.data);
      return res.data;
    },
    [
      date,
      email,
      guestName,
      guests,
      occasion,
      phone,
      seatingZoneId,
      specialRequest,
      templateId,
      timeSlot,
      user?.email,
    ]
  );

  const cancelBooking = useCallback(
    (bookingRef: string) => {
      if (!user?.email) return;
      cancelUserBooking(bookingRef, user.email);
      setRefreshTick((t) => t + 1);
    },
    [user?.email]
  );

  return {
    today,
    zones,
    activeZone,
    timeSlots,
    guestName,
    setGuestName,
    phone,
    setPhone,
    email,
    setEmail,
    date,
    setDate,
    seatingZoneId,
    selectZone,
    timeSlot,
    setTimeSlot,
    guests,
    setGuests,
    occasion,
    setOccasion,
    specialRequest,
    setSpecialRequest,
    bookingError,
    confirmedBooking,
    resetConfirmedBooking: () => setConfirmedBooking(null),
    userBookings,
    submitBooking,
    cancelBooking,
  };
}
