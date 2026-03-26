import Brand from './Brand';
import MaterialIcon from './MaterialIcon';
import { BRAND, FEATURES, DECORATIVE_IMAGE } from '../constants/config';

/**
 * AuthBrandingSidebar component
 * Displays branding, marketing content, and features on the sidebar
 * Hidden on mobile, visible on lg breakpoint and above
 */
export default function AuthBrandingSidebar() {
  return (
    <div className="hidden lg:flex flex-col justify-between p-16 bg-surface-container relative overflow-hidden">
      {/* Decorative gradient glow background */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-[100px]"></div>

      <div className="relative z-10 space-y-8">
        {/* Logo */}
        <Brand size="lg" />

        {/* Headline */}
        <h2 className="font-headline text-5xl font-extrabold leading-tight tracking-tight">
          {BRAND.tagline.split(' ').slice(0, 2).join(' ')} <br />
          <span className="text-on-surface-variant">
            {BRAND.tagline.split(' ').slice(2).join(' ')}
          </span>
        </h2>

        {/* Description */}
        <p className="text-on-surface-variant text-lg max-w-md leading-relaxed">
          {BRAND.description}
        </p>
      </div>

      {/* Features section */}
      <div className="relative z-10 space-y-8">
        {FEATURES.map((feature) => (
          <div key={feature.id} className="flex items-start gap-4">
            <div className="p-3 rounded-lg bg-surface-container-high flex-shrink-0">
              <MaterialIcon icon={feature.icon} className="text-primary" />
            </div>
            <div>
              <p className="font-headline font-bold text-on-surface">
                {feature.title}
              </p>
              <p className="text-sm text-on-surface-variant">
                {feature.description}
              </p>
            </div>
          </div>
        ))}

        {/* Decorative image */}
        <div className="pt-8">
          <img
            alt={DECORATIVE_IMAGE.alt}
            className="w-full h-48 object-cover rounded-lg opacity-40 mix-blend-luminosity grayscale"
            src={DECORATIVE_IMAGE.src}
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}
