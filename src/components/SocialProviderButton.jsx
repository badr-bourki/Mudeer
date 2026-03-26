/**
 * Social login provider button
 * Displays buttons for OAuth/SSO providers (Google, SSO, etc.)
 * @param {Object} props
 * @param {string} props.id - Unique provider identifier
 * @param {string} props.name - Display name
 * @param {string} props.type - 'image' or 'icon' mode
 * @param {string} props.icon - Material icon name (for icon type)
 * @param {string} props.image - Image URL (for image type)
 * @param {function} props.onClick - Click handler
 */
export default function SocialProviderButton({
  id,
  name,
  type,
  icon = null,
  image = null,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-surface-container-high hover:bg-surface-bright transition-colors border border-outline-variant/10"
      aria-label={`Sign in with ${name}`}
    >
      {type === 'image' && image && (
        <img
          alt={name}
          className="w-4 h-4 grayscale opacity-70"
          src={image}
        />
      )}
      {type === 'icon' && icon && (
        <span className="material-symbols-outlined text-lg">{icon}</span>
      )}
      <span className="text-sm font-medium">{name}</span>
    </button>
  );
}
