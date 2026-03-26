/**
 * Sign in link component for authentication pages
 * Displays existing user prompt with sign in link
 * @param {Object} props
 * @param {string} props.text - Main text prompt
 * @param {string} props.linkText - Link text
 * @param {string} props.href - Link destination
 * @param {function} props.onClick - Optional click handler (overrides href)
 * @param {string} props.className - Additional CSS classes
 */
export default function SignInPrompt({
  text = 'Already an associate?',
  linkText = 'Sign In to Dashboard',
  href = '#',
  onClick = null,
  className = '',
}) {
  return (
    <div className={`mt-12 text-center ${className}`}>
      <p className="text-on-surface-variant text-sm">
        {text}{' '}
        <a
          href={href}
          onClick={onClick}
          className="text-primary font-bold hover:underline decoration-primary/30 underline-offset-4 transition-all"
        >
          {linkText}
        </a>
      </p>
    </div>
  );
}
