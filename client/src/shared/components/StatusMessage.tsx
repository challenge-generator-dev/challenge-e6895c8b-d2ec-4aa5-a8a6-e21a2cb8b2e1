import type { ReactNode } from 'react';

export type StatusMessageVariant = 'success' | 'error';

export interface StatusMessageProps {
  variant?: StatusMessageVariant;
  tone?: StatusMessageVariant;
  type?: StatusMessageVariant;
  title?: string;
  message?: ReactNode;
  children?: ReactNode;
  className?: string;
  id?: string;
}

function joinClassNames(
  ...classNames: Array<string | false | null | undefined>
): string {
  return classNames.filter(Boolean).join(' ');
}

export function StatusMessage({
  variant = 'success',
  tone,
  type,
  title,
  message,
  children,
  className,
  id,
}: StatusMessageProps) {
  const content = children ?? message;
  const hasContent =
    content !== null && content !== undefined && content !== '';

  if (!hasContent) {
    return null;
  }

  const resolvedVariant = tone ?? type ?? variant;
  const isError = resolvedVariant === 'error';
  const resolvedTitle =
    title ?? (isError ? 'No se pudo completar la operación' : 'Operación exitosa');

  return (
    <div
      id={id}
      className={joinClassNames(
        'status-message',
        `status-message--${resolvedVariant}`,
        className,
      )}
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      aria-atomic="true"
      data-variant={resolvedVariant}
    >
      <span className="status-message__icon" aria-hidden="true">
        {isError ? '!' : '✓'}
      </span>

      <div className="status-message__body">
        <p className="status-message__title">{resolvedTitle}</p>
        <div className="status-message__content">{content}</div>
      </div>
    </div>
  );
}

export default StatusMessage;