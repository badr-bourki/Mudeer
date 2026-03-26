import MaterialIcon from './MaterialIcon';
import { BRAND } from '../constants/config';

/**
 * Brand component - displays logo and brand name
 * Reusable in multiple locations (mobile header, sidebar, etc.)
 * @param {Object} props
 * @param {string} props.size - Size variant: 'sm' (mobile), 'lg' (desktop)
 * @param {string} props.className - Additional CSS classes
 */
export default function Brand({ size = 'lg', className = '' }) {
  const sizeConfig = {
    sm: {
      iconSize: 'text-3xl',
      textSize: 'text-xl',
    },
    lg: {
      iconSize: 'text-4xl',
      textSize: 'text-2xl',
    },
  };

  const { iconSize, textSize } = sizeConfig[size];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <MaterialIcon
        icon={BRAND.icon}
        className={`${iconSize} text-primary`}
      />
      <h1 className={`font-headline ${textSize} font-extrabold tracking-tighter text-primary`}>
        {BRAND.name}
      </h1>
    </div>
  );
}
