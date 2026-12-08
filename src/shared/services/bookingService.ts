import { CreateBookingInput, ServiceResult } from '../api/contracts';
import { BookingRecord, SeatingZone, TemplateId, TimeSlotOption } from '../models';
import { readStorageArray, writeStorageJson } from '../utils/storage';
import { getLocalTodayIso, isValidEmail, isValidPhone } from '../utils/validators';
import { getTemplateCatalog } from './templateRegistryService';

const UNIFIED_BOOKINGS_KEY = 'agy_platform_bookings_v1';

const STANDARD_SLOT_TIMES: Array<{ time: string; label: string }> = [
  { time: '11:30', label: '11:30 (Ca Trưa Sớm)' },
  { time: '12:30', label: '12:30 (Ca Trưa Chính)' },
  { time: '17:30', label: '17:30 (Hoàng Hôn / Aperitivo)' },
  { time: '19:00', label: '19:00 (Bữa Tối Khung Vàng)' },
  { time: '20:15', label: '20:15 (Bữa Tối Thân Mật)' },
  { time: '21:15', label: '21:15 (Khung Tối Muộn)' },
];

export function getSeatingZones(templateId: TemplateId): SeatingZone[] {
  return getTemplateCatalog(templateId).seatingZones;
}

export function getTimeSlotAvailability(
  templateId: TemplateId,
  date: string,
  seatingZoneId: string
): TimeSlotOption[] {
  const zones = getSeatingZones(templateId);
  const zone = zones.find((z) => z.id === seatingZoneId) ?? zones[0];
  const capacityTables = zone?.tablesPerSlot ?? 4;

  const activeBookings = readStorageArray<BookingRecord>(UNIFIED_BOOKINGS_KEY).filter(
    (b) =>
      b.templateId === templateId &&
      b.date === date &&
      b.seatingZoneId === (zone?.id ?? seatingZoneId) &&
      b.status !== 'cancelled'
  );

  return STANDARD_SLOT_TIMES.map((slot) => {
    const bookedCount = activeBookings.filter((b) => b.timeSlot === slot.time).length;
    const remainingTables = Math.max(0, capacityTables - bookedCount);
    return {
      time: slot.time,
      label: slot.label,
      remainingTables,
      isFull: remainingTables === 0,
    };
  });
}

export function createUnifiedBooking(input: CreateBookingInput): ServiceResult<BookingRecord> {
  const today = getLocalTodayIso();
  if (input.guestName.trim().length < 2) {
    return { ok: false, error: 'Vui lòng nhập họ tên người đặt bàn (ít nhất 2 ký tự).' };
  }
  if (!isValidPhone(input.phone)) {
    return {
      ok: false,
      error: 'Số điện thoại đặt bàn chưa hợp lệ (VD: +49 170 1234567 hoặc 0901234567).',
    };
  }
  if (input.email.trim() && !isValidEmail(input.email)) {
    return { ok: false, error: 'Địa chỉ Email nhận phiếu hẹn chưa hợp lệ.' };
  }
  if (!input.date || input.date < today) {
    return {
      ok: false,
      error: 'Không thể đặt bàn cho ngày trong quá khứ. Vui lòng chọn từ hôm nay trở đi.',
    };
  }

  const zones = getSeatingZones(input.templateId);
  const zone = zones.find((z) => z.id === input.seatingZoneId) ?? zones[0];
  if (!zone) {
    return { ok: false, error: 'Không tìm thấy khu vực ngồi hợp lệ.' };
  }

  // Enforce zone seating capacity bounds (fixes audited BookingPage capacity bug)
  if (input.guests < zone.minGuests || input.guests > zone.maxGuests) {
    return {
      ok: false,
      error: `Khu vực "${zone.name}" phục vụ từ ${zone.minGuests} đến ${zone.maxGuests} khách. Vui lòng chọn khu vực phù hợp với đoàn ${input.guests} khách.`,
    };
  }

  const slots = getTimeSlotAvailability(input.templateId, input.date, zone.id);
  const targetSlot = slots.find((s) => s.time === input.timeSlot);
  if (!targetSlot) {
    return { ok: false, error: 'Khung giờ phục vụ không hợp lệ.' };
  }
  if (targetSlot.isFull) {
    return {
      ok: false,
      error: `Khung giờ ${input.timeSlot} tại "${zone.name}" đã hết bàn trống. Vui lòng chọn khung giờ khác.`,
    };
  }

  const record: BookingRecord = {
    bookingRef: `RSV-${input.templateId.slice(0, 3).toUpperCase()}-${Math.floor(10000 + Math.random() * 90000)}`,
    templateId: input.templateId,
    ownerEmail: input.ownerEmail?.trim().toLowerCase() || (input.email.trim().toLowerCase() || undefined),
    createdAt: new Date().toLocaleString('vi-VN'),
    guestName: input.guestName.trim(),
    phone: input.phone.trim(),
    email: input.email.trim(),
    date: input.date,
    timeSlot: input.timeSlot,
    guests: input.guests,
    seatingZoneId: zone.id,
    seatingZoneName: zone.name,
    occasion: input.occasion.trim() || 'Bữa ăn thân mật',
    specialRequest: input.specialRequest.trim(),
    status: 'confirmed_local',
  };

  const all = readStorageArray<BookingRecord>(UNIFIED_BOOKINGS_KEY);
  writeStorageJson(UNIFIED_BOOKINGS_KEY, [record, ...all]);
  return { ok: true, data: record };
}

export function getBookingsForUser(
  userEmail: string | undefined,
  templateId?: TemplateId
): BookingRecord[] {
  if (!userEmail) return [];
  const clean = userEmail.trim().toLowerCase();
  return readStorageArray<BookingRecord>(UNIFIED_BOOKINGS_KEY).filter((bk) => {
    const matchOwner = bk.ownerEmail?.toLowerCase() === clean;
    const matchTemplate = !templateId || bk.templateId === templateId;
    return matchOwner && matchTemplate;
  });
}

export function cancelUserBooking(
  bookingRef: string,
  userEmail: string
): ServiceResult<BookingRecord[]> {
  const clean = userEmail.trim().toLowerCase();
  const all = readStorageArray<BookingRecord>(UNIFIED_BOOKINGS_KEY);
  const updated = all.map((bk) =>
    bk.bookingRef === bookingRef && bk.ownerEmail?.toLowerCase() === clean
      ? { ...bk, status: 'cancelled' as const }
      : bk
  );
  writeStorageJson(UNIFIED_BOOKINGS_KEY, updated);
  return {
    ok: true,
    data: updated.filter((b) => b.ownerEmail?.toLowerCase() === clean),
  };
}
