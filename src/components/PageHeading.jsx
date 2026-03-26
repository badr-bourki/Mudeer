/**
 * Page heading component
 * Displays title and subtitle
 * @param {Object} props
 * @param {string} props.title - Main heading text
 * @param {string} props.subtitle - Subheading text
 * @param {string} props.className - Additional CSS classes
 */
export default function PageHeading({ title, subtitle, className = '' }) {
  return (
    <div className={`mb-10 ${className}`}>
      <h3 className="font-headline text-3xl font-bold text-on-surface mb-2">
        {title}
      </h3>
      <p className="text-on-surface-variant font-medium">
        {subtitle}
      </p>
    </div>
  );
}
