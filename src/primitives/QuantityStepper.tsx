import React from 'react';

export interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (nextValue: number) => void;
  className?: string;
  buttonClassName?: string;
  valueClassName?: string;
  ariaLabel?: string;
}

/**
 * Unstyled behavioral quantity stepper shared across carts, combo builders, and guest counters.
 */
export const QuantityStepper: React.FC<QuantityStepperProps> = ({
  value,
  min = 1,
  max = 99,
  onChange,
  className,
  buttonClassName,
  valueClassName,
  ariaLabel = 'Số lượng',
}) => {
  return (
    <div role="group" aria-label={ariaLabel} className={className}>
      <button
        type="button"
        aria-label="Giảm số lượng"
        disabled={value <= min}
        className={buttonClassName}
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        −
      </button>
      <span aria-live="polite" className={valueClassName}>
        {value}
      </span>
      <button
        type="button"
        aria-label="Tăng số lượng"
        disabled={value >= max}
        className={buttonClassName}
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        +
      </button>
    </div>
  );
};
