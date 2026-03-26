import { cn, getButtonVariantStyles } from '../utils/classNameHelpers';

/**
 * Button component with variant styles
 * Supports primary, secondary, and tertiary variants
 * @param {Object} props
 * @param {React.ReactNode} props.children - Button text/content
 * @param {function} props.onClick - Click handler
 * @param {string} props.type - 'button' | 'submit' | 'reset'
 * @param {string} props.variant - 'primary' | 'secondary' | 'tertiary'
 * @param {boolean} props.disabled - Disabled state
 * @param {string} props.className - Additional CSS classes
 * @param {string} props.icon - Material icon name (optional)
 */
export default function Button({
  children,
  onClick = undefined,
  type = 'button',
  variant = 'primary',
  disabled = false,
  className = '',
  icon = null,
}) {
  const baseStyles =
    'font-headline font-extrabold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50';

  const variantStyles = getButtonVariantStyles(variant);
  const disabledClass = disabled ? 'cursor-not-allowed' : 'cursor-pointer';

  const buttonClass = cn(baseStyles, variantStyles, disabledClass, className);

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={buttonClass}
    >
      {icon && (
        <span className="material-symbols-outlined text-lg" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </button>
  );
}
