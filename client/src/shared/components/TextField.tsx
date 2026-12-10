import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
} from 'react';

export interface TextFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  id?: string;
  label: string;
  hint?: string;
  helperText?: string;
  description?: string;
  error?: string;
  errorMessage?: string;
  containerClassName?: string;
}

function joinClassNames(
  ...classNames: Array<string | false | null | undefined>
): string {
  return classNames.filter(Boolean).join(' ');
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  function TextField(props, ref) {
    const {
      id,
      label,
      hint,
      helperText,
      description,
      error,
      errorMessage,
      containerClassName,
      className,
      required = false,
      disabled = false,
      'aria-describedby': externalDescribedBy,
      'aria-invalid': externalAriaInvalid,
      ...inputProps
    } = props;

    const generatedId = useId().replace(/:/g, '');
    const inputId = id && id.length > 0 ? id : `text-field-${generatedId}`;
    const hintId = `${inputId}-hint`;
    const errorId = `${inputId}-error`;

    const resolvedHint = hint ?? helperText ?? description;
    const visibleHint =
      resolvedHint && resolvedHint.trim().length > 0 ? resolvedHint : undefined;
    const primaryError = error && error.trim().length > 0 ? error : undefined;
    const fallbackError =
      errorMessage && errorMessage.trim().length > 0 ? errorMessage : undefined;
    const visibleError = primaryError ?? fallbackError;
    const hasError = visibleError !== undefined;

    const describedBy = [
      externalDescribedBy,
      visibleHint ? hintId : undefined,
      visibleError ? errorId : undefined,
    ]
      .filter((value): value is string => Boolean(value && value.length > 0))
      .join(' ');

    return (
      <div
        className={joinClassNames(
          'text-field',
          hasError && 'text-field--invalid',
          disabled && 'text-field--disabled',
          containerClassName,
        )}
        data-invalid={hasError || undefined}
      >
        <label className="text-field__label" htmlFor={inputId}>
          <span>{label}</span>
          {required && (
            <span className="text-field__required" aria-hidden="true">
              {' '}
              *
            </span>
          )}
        </label>

        <input
          {...inputProps}
          ref={ref}
          id={inputId}
          className={joinClassNames('text-field__input', className)}
          required={required}
          disabled={disabled}
          aria-invalid={hasError ? true : externalAriaInvalid}
          aria-describedby={describedBy.length > 0 ? describedBy : undefined}
          aria-errormessage={hasError ? errorId : undefined}
        />

        {visibleHint && (
          <p className="text-field__hint" id={hintId}>
            {visibleHint}
          </p>
        )}

        {visibleError && (
          <p className="text-field__error" id={errorId} role="alert">
            {visibleError}
          </p>
        )}
      </div>
    );
  },
);

TextField.displayName = 'TextField';

export default TextField;