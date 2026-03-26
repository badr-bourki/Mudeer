/**
 * Utility function to combine className strings conditionally
 * Simple alternative to classnames library
 * @param  {...any} classes - Class names to combine
 * @returns {string} Combined class string
 */
export const cn = (...classes) => {
  return classes
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
};

/**
 * Get variant styles for Button component
 * Separates concern and makes variants easily extensible
 * @param {string} variant - Button variant type
 * @returns {string} Tailwind class string for the variant
 */
export const getButtonVariantStyles = (variant) => {
  const variants = {
    primary:
      'w-full bg-gradient-to-br from-primary to-primary-container text-on-primary py-4 shadow-lg hover:shadow-primary/20 active:scale-95',
    secondary:
      'py-3 px-4 bg-surface-container-high hover:bg-surface-bright border border-outline-variant/10',
    tertiary: 'text-sm font-medium text-primary hover:underline decoration-primary/30 underline-offset-4',
  };

  return variants[variant] || variants.primary;
};

/**
 * Get input styles with optional error state
 * @param {boolean} hasError - Whether input has validation error
 * @returns {string} Tailwind class string
 */
export const getInputStyles = (hasError = false) => {
  const baseStyles =
    'w-full bg-surface-container-highest border-none rounded-xl py-4 pl-12 pr-4 text-on-surface placeholder-outline transition-all duration-300 outline-none';
  const errorStyles = hasError ? 'ring-1 ring-error focus:ring-error' : 'focus:ring-1 focus:ring-primary';

  return cn(baseStyles, errorStyles);
};
