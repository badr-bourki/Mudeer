export default function MaterialIcon({ icon, className = '' }) {
  return (
    <span className={`material-symbols-outlined ${className}`}>
      {icon}
    </span>
  );
}
