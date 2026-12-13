import {
  type ButtonHTMLAttributes,
  type CSSProperties,
  type MouseEventHandler,
  type ReactNode,
} from 'react';

export interface LoadingButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'disabled' | 'onClick' | 'type'> {
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  loading?: boolean;
  isLoading?: boolean;
  loadingText?: string;
  loadingLabel?: string;
  pendingAnnouncement?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  children?: ReactNode;
}

const spinnerKeyframes = `
@keyframes pragma-loading-button-rotation {
  to { transform: rotate(360deg); }
}
`;

const visuallyHiddenStyle: CSSProperties = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
};

export function LoadingButton({
  type = 'button',
  disabled = false,
  loading = false,
  isLoading = false,
  loadingText,
  loadingLabel,
  pendingAnnouncement,
  onClick,
  children,
  className,
  style,
  ...buttonAttributes
}: LoadingButtonProps) {
  const isPending = loading || isLoading;
  const isDisabled = disabled || isPending;
  const visiblePendingText = loadingText ?? loadingLabel ?? 'Procesando…';
  const accessiblePendingText =
    pendingAnnouncement ?? `${visiblePendingText} La operación está en curso.`;

  const handleClick: MouseEventHandler<HTMLButtonElement> = (event) => {
    if (isDisabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    onClick?.(event);
  };

  const buttonStyle: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    minHeight: '2.5rem',
    padding: '0.625rem 1rem',
    border: '1px solid transparent',
    borderRadius: '0.375rem',
    font: 'inherit',
    fontWeight: 600,
    lineHeight: 1.25,
    cursor: isDisabled ? 'not-allowed' : 'pointer',
    opacity: isDisabled ? 0.7 : 1,
    ...style,
  };

  return (
    <>
      {isPending ? <style>{spinnerKeyframes}</style> : null}
      <button
        {...buttonAttributes}
        type={type}
        className={className}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        aria-busy={isPending || undefined}
        data-pending={isPending ? 'true' : undefined}
        onClick={handleClick}
        style={buttonStyle}
      >
        {isPending ? (
          <span
            aria-hidden="true"
            style={{
              width: '1em',
              height: '1em',
              flex: '0 0 auto',
              boxSizing: 'border-box',
              border: '2px solid currentColor',
              borderTopColor: 'transparent',
              borderRadius: '50%',
              animation: 'pragma-loading-button-rotation 0.75s linear infinite',
            }}
          />
        ) : null}
        <span>{isPending ? visiblePendingText : children}</span>
        <span aria-live="polite" aria-atomic="true" style={visuallyHiddenStyle}>
          {isPending ? accessiblePendingText : ''}
        </span>
      </button>
    </>
  );
}

export default LoadingButton;