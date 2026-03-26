import { useState } from 'react';
import MaterialIcon from './MaterialIcon';
import { getInputStyles } from '../utils/classNameHelpers';

/**
 * InputField component with optional icon and password visibility toggle
 * Supports validation error state for form handling
 * @param {Object} props
 * @param {string} props.label - Field label
 * @param {string} props.id - HTML id attribute
 * @param {string} props.name - Field name
 * @param {string} props.type - Input type ('text', 'email', 'password', etc.)
 * @param {string} props.placeholder - Placeholder text
 * @param {string} props.icon - Material icon name (optional)
 * @param {boolean} props.togglePasswordVisibility - Enable password toggle
 * @param {function} props.onChange - Change handler
 * @param {string} props.value - Current field value
 * @param {string} props.error - Error message (shows error state if present)
 * @param {boolean} props.disabled - Disabled state
 */
export default function InputField({
  label,
  id,
  name,
  type = 'text',
  placeholder = '',
  icon = null,
  togglePasswordVisibility = false,
  onChange = () => {},
  value = '',
  error = null,
  disabled = false,
}) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const togglePasswordDisplay = (e) => {
    e.preventDefault();
    setIsPasswordVisible((prev) => !prev);
  };

  const inputType =
    togglePasswordVisibility && isPasswordVisible ? 'text' : type;

  const hasError = Boolean(error);
  const inputClasses = getInputStyles(hasError);

  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="block text-xs font-semibold tracking-widest text-on-surface-variant uppercase font-label"
      >
        {label}
      </label>
      
      <div className="relative group">
        {/* Left icon */}
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <MaterialIcon
              icon={icon}
              className="text-outline text-sm"
            />
          </div>
        )}

        {/* Input field */}
        <input
          id={id}
          name={name}
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={inputClasses}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${id}-error` : undefined}
        />

        {/* Password visibility toggle button */}
        {togglePasswordVisibility && type === 'password' && (
          <button
            onClick={togglePasswordDisplay}
            type="button"
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-outline hover:text-primary transition-colors"
            aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
          >
            <MaterialIcon
              icon={isPasswordVisible ? 'visibility_off' : 'visibility'}
              className="text-sm"
            />
          </button>
        )}
      </div>

      {/* Error message */}
      {hasError && (
        <p id={`${id}-error`} className="text-xs text-error font-medium">
          {error}
        </p>
      )}
    </div>
  );
}
