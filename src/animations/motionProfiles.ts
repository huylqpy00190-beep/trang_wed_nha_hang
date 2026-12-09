import type { Easing, Transition } from 'motion/react';

export type MotionProfileId =
  | 'cinematic-editorial'
  | 'zen-minimal'
  | 'warm-artisanal'
  | 'snappy-kinetic'
  | 'heritage-scroll'
  | 'cyber-hud'
  | 'organic-breath'
  | 'ember-sizzle'
  | 'parisian-silk'
  | 'nocturnal-velvet';

export interface MotionProfileSpec {
  id: MotionProfileId;
  label: string;
  description: string;
  easeCurve: Easing;
  cssCubicBezier: string;
  revealDuration: number;
  revealOffsetPx: number;
  staggerStepSec: number;
  hoverScale: number;
  tapScale: number;
  spring: Transition;
}

/**
 * 10 Distinct Motion Personalities so each restaurant website possesses
 * its own physical rhythm, speed, and micro-interaction feel.
 */
export const MOTION_PROFILES: Record<MotionProfileId, MotionProfileSpec> = {
  'cinematic-editorial': {
    id: 'cinematic-editorial',
    label: 'Cinematic Slow Unveil',
    description: 'Chuyển động rèm nhung chậm rãi, sang trọng chuẩn Michelin Fine Dining.',
    easeCurve: [0.22, 1, 0.36, 1],
    cssCubicBezier: 'cubic-bezier(0.22, 1, 0.36, 1)',
    revealDuration: 0.85,
    revealOffsetPx: 26,
    staggerStepSec: 0.09,
    hoverScale: 1.015,
    tapScale: 0.99,
    spring: { type: 'spring', stiffness: 140, damping: 24 },
  },
  'zen-minimal': {
    id: 'zen-minimal',
    label: 'Wabi-Sabi Stillness',
    description: 'Tĩnh tại, dịch chuyển siêu nhỏ và tinh khiết như mặt nước thiền định.',
    easeCurve: [0.25, 0.9, 0.35, 1],
    cssCubicBezier: 'cubic-bezier(0.25, 0.9, 0.35, 1)',
    revealDuration: 0.72,
    revealOffsetPx: 12,
    staggerStepSec: 0.08,
    hoverScale: 1.01,
    tapScale: 0.992,
    spring: { type: 'spring', stiffness: 180, damping: 28 },
  },
  'warm-artisanal': {
    id: 'warm-artisanal',
    label: 'Warm Tuscan Flow',
    description: 'Nhịp điệu ấm áp, tự nhiên và thân thiện của căn bếp thủ công vùng Tuscany.',
    easeCurve: [0.28, 0.84, 0.42, 1],
    cssCubicBezier: 'cubic-bezier(0.28, 0.84, 0.42, 1)',
    revealDuration: 0.58,
    revealOffsetPx: 20,
    staggerStepSec: 0.07,
    hoverScale: 1.025,
    tapScale: 0.98,
    spring: { type: 'spring', stiffness: 230, damping: 22 },
  },
  'snappy-kinetic': {
    id: 'snappy-kinetic',
    label: 'Snappy Pop Physics',
    description: 'Độ nảy lò xo nhanh, giàu năng lượng phục vụ thao tác chọn topping tức thì.',
    easeCurve: [0.16, 1, 0.3, 1],
    cssCubicBezier: 'cubic-bezier(0.16, 1, 0.3, 1)',
    revealDuration: 0.36,
    revealOffsetPx: 18,
    staggerStepSec: 0.045,
    hoverScale: 1.04,
    tapScale: 0.95,
    spring: { type: 'spring', stiffness: 420, damping: 24 },
  },
  'heritage-scroll': {
    id: 'heritage-scroll',
    label: 'Indochine Narrative Unroll',
    description: 'Nhịp mở tranh cuộn Đông Dương sâu lắng, tôn vinh chiều sâu văn hóa.',
    easeCurve: [0.2, 0.85, 0.32, 1],
    cssCubicBezier: 'cubic-bezier(0.2, 0.85, 0.32, 1)',
    revealDuration: 0.78,
    revealOffsetPx: 24,
    staggerStepSec: 0.085,
    hoverScale: 1.02,
    tapScale: 0.985,
    spring: { type: 'spring', stiffness: 170, damping: 23 },
  },
  'cyber-hud': {
    id: 'cyber-hud',
    label: 'Tactical HUD Snap',
    description: 'Phản hồi sắc bén kiểu thiết bị đầu cuối Neo-Tokyo với nhịp cắt dứt khoát.',
    easeCurve: [0.12, 0.98, 0.24, 1],
    cssCubicBezier: 'cubic-bezier(0.12, 0.98, 0.24, 1)',
    revealDuration: 0.32,
    revealOffsetPx: 14,
    staggerStepSec: 0.035,
    hoverScale: 1.03,
    tapScale: 0.96,
    spring: { type: 'spring', stiffness: 520, damping: 30 },
  },
  'organic-breath': {
    id: 'organic-breath',
    label: 'Botanical Breathing',
    description: 'Nhẹ nhàng, thoáng đãng như làn gió Bắc Âu trong khu vườn hữu cơ.',
    easeCurve: [0.33, 1, 0.68, 1],
    cssCubicBezier: 'cubic-bezier(0.33, 1, 0.68, 1)',
    revealDuration: 0.65,
    revealOffsetPx: 16,
    staggerStepSec: 0.065,
    hoverScale: 1.018,
    tapScale: 0.985,
    spring: { type: 'spring', stiffness: 200, damping: 25 },
  },
  'ember-sizzle': {
    id: 'ember-sizzle',
    label: 'Charcoal Ember Pulse',
    description: 'Mạnh mẽ, dứt khoát và rực lửa cho trải nghiệm nướng than hồng Hàn Quốc.',
    easeCurve: [0.19, 1, 0.22, 1],
    cssCubicBezier: 'cubic-bezier(0.19, 1, 0.22, 1)',
    revealDuration: 0.46,
    revealOffsetPx: 22,
    staggerStepSec: 0.055,
    hoverScale: 1.03,
    tapScale: 0.97,
    spring: { type: 'spring', stiffness: 330, damping: 24 },
  },
  'parisian-silk': {
    id: 'parisian-silk',
    label: 'Parisian Silk Glide',
    description: 'Mượt mà, thanh lịch như dải lụa trong tiệm bánh ngọt và trà chiều Paris.',
    easeCurve: [0.25, 1, 0.5, 1],
    cssCubicBezier: 'cubic-bezier(0.25, 1, 0.5, 1)',
    revealDuration: 0.62,
    revealOffsetPx: 16,
    staggerStepSec: 0.07,
    hoverScale: 1.022,
    tapScale: 0.985,
    spring: { type: 'spring', stiffness: 210, damping: 24 },
  },
  'nocturnal-velvet': {
    id: 'nocturnal-velvet',
    label: 'Skyline Velvet Drift',
    description: 'Huyền ảo, lướt êm trên tầng thượng về đêm với độ trễ ánh sáng tinh tế.',
    easeCurve: [0.22, 0.95, 0.36, 1],
    cssCubicBezier: 'cubic-bezier(0.22, 0.95, 0.36, 1)',
    revealDuration: 0.68,
    revealOffsetPx: 20,
    staggerStepSec: 0.075,
    hoverScale: 1.024,
    tapScale: 0.98,
    spring: { type: 'spring', stiffness: 240, damping: 26 },
  },
};
