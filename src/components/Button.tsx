/**
 * Button factory. Shared behaviour (loading state, icons, disabled handling,
 * class composition) lives here; each app supplies its own variant and size
 * class maps so its colour tokens stay in control.
 */

import React from 'react';
import { SpinnerIcon } from './SpinnerIcon';

export interface ButtonProps<V extends string, S extends string>
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: V;
  size?: S;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export interface ButtonConfig<V extends string, S extends string> {
  /** Structural classes applied to every variant (layout, radius, transition). */
  baseClassName: string;
  variants: Record<V, string>;
  sizes: Record<S, string>;
  defaultVariant: V;
  defaultSize: S;
  /** Variants that skip size classes because their own styling owns sizing. */
  unsizedVariants?: readonly V[];
}

export function createButton<V extends string, S extends string>(
  config: ButtonConfig<V, S>,
) {
  const unsized = new Set<string>(config.unsizedVariants ?? []);

  return React.forwardRef<HTMLButtonElement, ButtonProps<V, S>>(function Button(
    {
      variant = config.defaultVariant,
      size = config.defaultSize,
      isLoading = false,
      leftIcon,
      rightIcon,
      disabled,
      children,
      className = '',
      ...rest
    },
    ref,
  ) {
    const isDisabled = disabled || isLoading;
    const sizeClass = unsized.has(variant) ? '' : config.sizes[size];

    return (
      <button
        {...rest}
        ref={ref}
        disabled={isDisabled}
        className={[config.baseClassName, config.variants[variant], sizeClass, className]
          .filter(Boolean)
          .join(' ')}
      >
        {isLoading ? (
          <SpinnerIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          leftIcon && <span className="shrink-0">{leftIcon}</span>
        )}
        {children}
        {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
      </button>
    );
  });
}
