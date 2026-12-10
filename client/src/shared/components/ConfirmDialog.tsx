import {
  useCallback,
  useEffect,
  useId,
  useRef,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react';
import { Button } from './Button';

export interface ConfirmDialogProps {
  open?: boolean;
  isOpen?: boolean;
  title: string;
  description?: ReactNode;
  message?: ReactNode;
  children?: ReactNode;
  confirmLabel?: string;
  confirmText?: string;
  cancelLabel?: string;
  cancelText?: string;
  pendingLabel?: string;
  onConfirm: () => void;
  onCancel?: () => void;
  onClose?: () => void;
  onOpenChange?: (open: boolean) => void;
  isConfirming?: boolean;
  isPending?: boolean;
  isLoading?: boolean;
  loading?: boolean;
  confirmDisabled?: boolean;
  danger?: boolean;
  variant?: 'default' | 'danger';
  closeOnEscape?: boolean;
  closeOnOverlayClick?: boolean;
  className?: string;
}

const FOCUSABLE_ELEMENTS_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

function joinClassNames(
  ...classNames: Array<string | false | null | undefined>
): string {
  return classNames.filter(Boolean).join(' ');
}

function keepFocusInsideDialog(event: KeyboardEvent, dialog: HTMLElement): void {
  const focusableElements = Array.from(
    dialog.querySelectorAll<HTMLElement>(FOCUSABLE_ELEMENTS_SELECTOR),
  ).filter((element) => element.getAttribute('aria-hidden') !== 'true');

  if (focusableElements.length === 0) {
    event.preventDefault();
    dialog.focus();
    return;
  }

  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];
  const activeElement = document.activeElement;
  const focusIsOutside = !dialog.contains(activeElement);

  if (event.shiftKey) {
    if (
      activeElement === firstElement ||
      activeElement === dialog ||
      focusIsOutside
    ) {
      event.preventDefault();
      lastElement.focus();
    }
    return;
  }

  if (
    activeElement === lastElement ||
    activeElement === dialog ||
    focusIsOutside
  ) {
    event.preventDefault();
    firstElement.focus();
  }
}

export function ConfirmDialog({
  open,
  isOpen,
  title,
  description,
  message,
  children,
  confirmLabel,
  confirmText,
  cancelLabel,
  cancelText,
  pendingLabel = 'Procesando…',
  onConfirm,
  onCancel,
  onClose,
  onOpenChange,
  isConfirming,
  isPending,
  isLoading,
  loading,
  confirmDisabled = false,
  danger = false,
  variant = 'default',
  closeOnEscape = true,
  closeOnOverlayClick = true,
  className,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLElement | null>(null);
  const generatedId = useId().replace(/:/g, '');
  const titleId = `confirm-dialog-title-${generatedId}`;
  const descriptionId = `confirm-dialog-description-${generatedId}`;

  const isDialogOpen = open ?? isOpen ?? false;
  const pending =
    isConfirming ?? isPending ?? isLoading ?? loading ?? false;
  const isDanger = danger || variant === 'danger';
  const resolvedConfirmLabel = confirmLabel ?? confirmText ?? 'Confirmar';
  const resolvedCancelLabel = cancelLabel ?? cancelText ?? 'Cancelar';
  const descriptionContent = children ?? description ?? message;
  const hasDescription =
    descriptionContent !== null &&
    descriptionContent !== undefined &&
    descriptionContent !== '';

  const requestClose = useCallback(() => {
    if (pending) {
      return;
    }

    if (onCancel) {
      onCancel();
    } else if (onClose) {
      onClose();
    }

    onOpenChange?.(false);
  }, [onCancel, onClose, onOpenChange, pending]);

  const handleConfirm = useCallback(() => {
    if (pending || confirmDisabled) {
      return;
    }

    onConfirm();
  }, [confirmDisabled, onConfirm, pending]);

  useEffect(() => {
    if (!isDialogOpen) {
      return undefined;
    }

    const dialog = dialogRef.current;

    if (!dialog) {
      return undefined;
    }

    const previouslyFocusedElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousBodyOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      if (!dialog.contains(document.activeElement)) {
        dialog.focus();
      }
    }, 0);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousBodyOverflow;

      if (
        previouslyFocusedElement &&
        document.contains(previouslyFocusedElement)
      ) {
        previouslyFocusedElement.focus();
      }
    };
  }, [isDialogOpen]);

  useEffect(() => {
    if (!isDialogOpen) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Esc') {
        event.preventDefault();
        event.stopPropagation();

        if (closeOnEscape) {
          requestClose();
        }
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        keepFocusInsideDialog(event, dialogRef.current);
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [closeOnEscape, isDialogOpen, requestClose]);

  if (!isDialogOpen) {
    return null;
  }

  const handleOverlayMouseDown = (
    event: ReactMouseEvent<HTMLDivElement>,
  ) => {
    if (
      !closeOnOverlayClick ||
      event.target !== event.currentTarget
    ) {
      return;
    }

    requestClose();
  };

  return (
    <div
      className="confirm-dialog__overlay"
      onMouseDown={handleOverlayMouseDown}
      data-state={pending ? 'pending' : 'idle'}
    >
      <section
        ref={dialogRef}
        className={joinClassNames(
          'confirm-dialog',
          isDanger && 'confirm-dialog--danger',
          className,
        )}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={hasDescription ? descriptionId : undefined}
        aria-busy={pending || undefined}
        tabIndex={-1}
      >
        <header className="confirm-dialog__header">
          <h2 className="confirm-dialog__title" id={titleId}>
            {title}
          </h2>
        </header>

        {hasDescription && (
          <div className="confirm-dialog__description" id={descriptionId}>
            {descriptionContent}
          </div>
        )}

        <p
          className="confirm-dialog__pending"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {pending ? pendingLabel : ''}
        </p>

        <footer className="confirm-dialog__actions">
          <Button
            type="button"
            className="confirm-dialog__button confirm-dialog__button--cancel"
            onClick={requestClose}
            disabled={pending}
          >
            {resolvedCancelLabel}
          </Button>

          <Button
            type="button"
            className={joinClassNames(
              'confirm-dialog__button',
              'confirm-dialog__button--confirm',
              isDanger && 'confirm-dialog__button--danger',
            )}
            onClick={handleConfirm}
            disabled={pending || confirmDisabled}
          >
            {pending ? pendingLabel : resolvedConfirmLabel}
          </Button>
        </footer>
      </section>
    </div>
  );
}

export default ConfirmDialog;