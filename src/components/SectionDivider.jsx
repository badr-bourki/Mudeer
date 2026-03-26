/**
 * Divider with centered text
 * Reusable component for separating sections
 * @param {Object} props
 * @param {string} props.text - Text to display in the center
 * @param {string} props.className - Additional CSS classes
 */
export default function SectionDivider({ text = 'or continue with', className = '' }) {
  return (
    <div className={`relative flex py-2 items-center ${className}`}>
      <div className="flex-grow border-t border-outline-variant/20"></div>
      <span className="flex-shrink mx-4 text-xs font-label text-outline uppercase tracking-widest">
        {text}
      </span>
      <div className="flex-grow border-t border-outline-variant/20"></div>
    </div>
  );
}
