import React, { useEffect, useId } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useSiteBooking } from '@core/index';
import { cls } from '@primitives/cls';
import { QuantityStepper } from '@primitives/QuantityStepper';
import styles from './ReservationFormPanel.module.css';

const EVENING_OCCASIONS = [
  'Đêm ẩm thực thân mật (Intimate Evening)',
  'Kỷ niệm ngày cưới / Cầu hôn riêng tư',
  'Tiếp đón đối tác ngoại giao & Thượng lưu',
  "Thưởng thức trọn bộ Menu Dégustation 7 Chương",
] as const;

export interface ReservationFormPanelProps {
  presetRequestNote?: string;
  onConfirmed?: () => void;
}

export const ReservationFormPanel: React.FC<ReservationFormPanelProps> = ({
  presetRequestNote,
  onConfirmed,
}) => {
  const uid = useId();
  const booking = useSiteBooking('fine-dining');

  // Filter evening service slots suitable for nocturnal fine dining (17:30 onwards)
  const eveningSlots = booking.timeSlots.filter((s) => s.time >= '17:30');

  useEffect(() => {
    if (presetRequestNote && presetRequestNote.trim()) {
      booking.setSpecialRequest(`Yêu cầu thưởng thức: ${presetRequestNote}`);
    }
  }, [presetRequestNote]);

  if (booking.confirmedBooking) {
    const rec = booking.confirmedBooking;
    return (
      <div className={styles.confirmedFolio} role="status" aria-live="polite">
        <CheckCircle2 size={32} color="#C9A96E" />
        <span className={styles.confirmedRef}>MÃ XÁC NHẬN · {rec.bookingRef}</span>
        <h3 className={styles.confirmedHeading}>
          Bàn Tiệc Của Quý Khách Đã Được Giữ Riêng
        </h3>
        <div className={styles.confirmedDetails}>
          Trưởng sảnh (Maître d&apos;Hôtel) của <strong>L&apos;Éclipse Nocturne</strong> trân trọng
          đón tiếp <strong>{rec.guestName}</strong> ({rec.guests} vị khách) vào lúc{' '}
          <strong>{rec.timeSlot}</strong> ngày <strong>{rec.date}</strong> tại{' '}
          <strong>{rec.seatingZoneName}</strong>.
        </div>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            type="button"
            className={styles.resetBtn}
            onClick={() => {
              booking.resetConfirmedBooking();
              onConfirmed?.();
            }}
          >
            Tạo Yêu Cầu Đặt Bàn Khác
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className={styles.panel} onSubmit={booking.submitBooking} noValidate>
      <div>
        <span className={styles.label} style={{ display: 'block', marginBottom: 10 }}>
          1. Chọn Không Gian Thưởng Thức (Salon Privé)
        </span>
        <div className={styles.salonGrid} role="radiogroup" aria-label="Không gian bàn tiệc">
          {booking.zones.map((zone) => {
            const active = zone.id === booking.seatingZoneId;
            return (
              <button
                key={zone.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => booking.selectZone(zone.id)}
                className={cls(styles.salonCard, active && styles.salonCardActive)}
              >
                <span className={styles.salonCapacity}>{zone.capacityLabel}</span>
                <span className={styles.salonName}>{zone.name}</span>
                <span className={styles.salonDesc}>{zone.description}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.fieldGrid}>
        <div className={styles.fieldGroup}>
          <label htmlFor={`${uid}-date`} className={styles.label}>
            2. Ngày Dùng Bữa Tối
          </label>
          <input
            id={`${uid}-date`}
            type="date"
            min={booking.today}
            value={booking.date}
            onChange={(e) => booking.setDate(e.target.value)}
            className={styles.input}
            required
          />
        </div>

        <div className={styles.fieldGroup}>
          <span className={styles.label}>
            3. Số Lượng Thực Khách ({booking.activeZone?.minGuests ?? 1}–
            {booking.activeZone?.maxGuests ?? 10} vị)
          </span>
          <QuantityStepper
            ariaLabel="Số lượng thực khách"
            value={booking.guests}
            min={booking.activeZone?.minGuests ?? 1}
            max={booking.activeZone?.maxGuests ?? 10}
            onChange={booking.setGuests}
            className={styles.stepperBox}
            buttonClassName={styles.stepperBtn}
            valueClassName={styles.stepperVal}
          />
        </div>

        <div className={cls(styles.fieldGroup, styles.fieldGroupFull)}>
          <span className={styles.label}>4. Khung Giờ Đón Tiếp Ánh Nến</span>
          <div className={styles.slotGrid}>
            {eveningSlots.map((slot) => {
              const selected = booking.timeSlot === slot.time;
              return (
                <button
                  key={slot.time}
                  type="button"
                  disabled={slot.isFull}
                  onClick={() => booking.setTimeSlot(slot.time)}
                  className={cls(styles.slotBtn, selected && styles.slotBtnActive)}
                >
                  <span className={styles.slotTime}>{slot.time}</span>
                  <span className={styles.slotRemain}>
                    {slot.isFull ? 'Đã kín bàn' : `Còn ${slot.remainingTables} bàn`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor={`${uid}-name`} className={styles.label}>
            Danh Xưng &amp; Họ Tên Quý Khách
          </label>
          <input
            id={`${uid}-name`}
            type="text"
            placeholder="VD: Ông / Bà Nguyễn Minh Quân"
            value={booking.guestName}
            onChange={(e) => booking.setGuestName(e.target.value)}
            className={styles.input}
            required
          />
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor={`${uid}-phone`} className={styles.label}>
            Số Điện Thoại Liên Hệ Riêng
          </label>
          <input
            id={`${uid}-phone`}
            type="tel"
            placeholder="+84 901 234 567"
            value={booking.phone}
            onChange={(e) => booking.setPhone(e.target.value)}
            className={styles.input}
            required
          />
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor={`${uid}-email`} className={styles.label}>
            Địa Chỉ Email Nhận Thiệp Xác Nhận
          </label>
          <input
            id={`${uid}-email`}
            type="email"
            placeholder="patron@domain.com"
            value={booking.email}
            onChange={(e) => booking.setEmail(e.target.value)}
            className={styles.input}
            required
          />
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor={`${uid}-occasion`} className={styles.label}>
            Dịp Đặc Biệt
          </label>
          <select
            id={`${uid}-occasion`}
            value={booking.occasion}
            onChange={(e) => booking.setOccasion(e.target.value)}
            className={styles.select}
          >
            {EVENING_OCCASIONS.map((occ) => (
              <option key={occ} value={occ}>
                {occ}
              </option>
            ))}
          </select>
        </div>

        <div className={cls(styles.fieldGroup, styles.fieldGroupFull)}>
          <label htmlFor={`${uid}-note`} className={styles.label}>
            Lưu Ý Dị Ứng Nguyên Liệu &amp; Yêu Cầu Sommelier
          </label>
          <textarea
            id={`${uid}-note`}
            placeholder="Ghi chú chế độ dinh dưỡng riêng, niên vụ rượu vang mong muốn mở trước (Decanting) hoặc bàn góc yên tĩnh..."
            value={booking.specialRequest}
            onChange={(e) => booking.setSpecialRequest(e.target.value)}
            className={styles.textarea}
          />
        </div>
      </div>

      {booking.bookingError && (
        <div role="alert" className={styles.errorBox}>
          {booking.bookingError}
        </div>
      )}

      <div className={styles.submitRow}>
        <span className={styles.protocolHint}>
          Dress Code: Smart Elegant · Bàn tiệc được giữ tối đa 20 phút để đảm bảo nhịp phục vụ 7
          chương ẩm thực.
        </span>
        <button type="submit" className={styles.submitBtn}>
          Xác Nhận Đặt Bàn Riêng
        </button>
      </div>
    </form>
  );
};
