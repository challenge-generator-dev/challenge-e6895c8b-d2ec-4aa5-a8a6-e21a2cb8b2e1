import {
  forwardRef,
  type ButtonHTMLAttributes,
  type ReactNode,
} from 'react';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'danger'
  | 'success'
  | 'warning'
  | 'ghost'
  | 'outline'
  | 'link';

export type ButtonSize =
  | 'sm'
  | 'md'
  | 'lg'
  | 'small'
  | 'medium'
  | 'large';

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly pending?: boolean;
  readonly isPending?: boolean;
  readonly isSubmitting?: boolean;
  readonly loading?: boolean;
  readonly isLoading?: boolean;
  readonly pendingLabel?: ReactNode;
  readonly pendingText?: ReactNode;
  readonly loadingLabel?: ReactNode;
  readonly loadingText?: ReactNode;
  readonly fullWidth?: boolean;
  readonly isFullWidth?: boolean;
  readonly isDisabled?: boolean;
  readonly showSpinner?: boolean;
  readonly label?: ReactNode;
  readonly children?: ReactNode;
}

function buildClassName(parts: readonly (string | false | undefined)[]): string {
  return parts.filter((part): part is string => Boolean(part)).join(' ');
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = 'primary',
      size = 'md',
      type = 'button',
      pending = false,
      isPending = false,
      isSubmitting = false,
      loading = false,
      isLoading = false,
      pendingLabel,
      pendingText,
      loadingLabel,
      loadingText,
      fullWidth = false,
      isFullWidth = false,
      isDisabled = false,
      showSpinner = true,
      label,
      children,
      className,
      disabled = false,
      onClick,
      ...buttonProps
    },
    ref,
  ) {
    const isBusy =
      pending || isPending || isSubmitting || loading || isLoading;
    const isInteractionBlocked = Boolean(disabled || isDisabled || isBusy);
    const shouldFillWidth = fullWidth || isFullWidth;
    const pendingContent =
      pendingLabel ?? pendingText ?? loadingLabel ?? loadingText;
    const defaultContent = children ?? label;
    const visibleContent =
      isBusy && pendingContent !== undefined
        ? pendingContent
        : defaultContent;

    const classes = buildClassName([
      'button',
      `button--${variant}`,
      `button--${size}`,
      shouldFillWidth && 'button--full-width',
      isBusy && 'button--pending',
      isInteractionBlocked && 'button--disabled',
      className,
    ]);

    return (
      <button
        {...buttonProps}
        ref={ref}
        type={type}
        className={classes}
        disabled={isInteractionBlocked}
        aria-disabled={isInteractionBlocked || undefined}
        aria-busy={isBusy || undefined}
        data-variant={variant}
        data-size={size}
        data-pending={isBusy ? 'true' : undefined}
        onClick={(event) => {
          if (isInteractionBlocked) {
            event.preventDefault();
            event.stopPropagation();
            return;
          }

          onClick?.(event);
        }}
      >
        {isBusy && showSpinner ? (
          <span className="button__spinner" aria-hidden="true" />
        ) : null}
        <span className="button__content">{visibleContent}</span>
      </button>
    );
  },
);

Button.displayName = 'Button';

export default Button;