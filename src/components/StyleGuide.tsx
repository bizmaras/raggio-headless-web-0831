import Image from 'next/image';
import { getOrderUrl, STORE } from '@/config/ordering';

const SWATCHES = [
  { name: 'Cream Ground', varName: '--color-bg', hex: '#F9F7EA', cls: 'bg-bg text-text border border-border' },
  { name: 'Beige Surface', varName: '--color-surface', hex: '#F1EEDB', cls: 'bg-surface text-text border border-border' },
  { name: 'Light Beige Border', varName: '--color-border', hex: '#E6E2CC', cls: 'bg-border text-text border border-border' },
  { name: 'Charcoal Text', varName: '--color-text', hex: '#211F1F', cls: 'bg-bg text-text border-2 border-text' },
  { name: 'Brand Olive (Text/Icons Only)', varName: '--color-brand', hex: '#5E6030', cls: 'bg-bg text-brand border-2 border-brand' },
  { name: 'Deep Olive Hover', varName: '--color-brand-hover', hex: '#4A4C25', cls: 'bg-surface text-brand-hover border-2 border-brand-hover' },
  { name: 'Flame Orange CTA', varName: '--color-accent', hex: '#F26622', cls: 'bg-accent text-text' },
  { name: 'Orange Hover', varName: '--color-accent-hover', hex: '#D9551A', cls: 'bg-accent-hover text-text' },
  { name: 'Sun Gold Badge', varName: '--color-highlight', hex: '#FDB813', cls: 'bg-highlight text-text' },
];

const BRAND_LOGOS = [
  { file: 'logo-social-media.svg', label: 'Full Logo (Light / Footer)', width: 120, height: 120 },
  { file: 'logo-icon-primary.svg', label: 'Primary Icon (Header)', width: 80, height: 78 },
  { file: 'logo-icon-olive.svg', label: 'Olive Emblem', width: 80, height: 78 },
  { file: 'logo-icon-black.svg', label: 'Black Emblem (Print)', width: 80, height: 78 },
];

export default function StyleGuide({ lang = 'en' }: { lang?: string }) {
  const orderUrl = getOrderUrl();
  const isEs = lang === 'es';

  return (
    <main className="min-h-screen bg-bg text-text py-16 px-5 sm:px-8">
      <div className="max-w-[var(--container)] mx-auto space-y-16">
        <header className="ds-section-heading border-b border-border pb-8">
          <span className="ds-badge ds-badge-gold w-fit">Dev Only · Sovrano Design System</span>
          <h1 className="type-h1 text-text">Sovrano Kitchen Style Guide</h1>
          <p className="type-body text-text max-w-[68ch]">
            Light-only cream &amp; beige surfaces, Oswald 600 display headings, Montserrat 400/500/600 body copy (16px+ min), olive green text/icons only, and WCAG AA flame orange CTAs with charcoal (#211F1F) text.
          </p>
        </header>

        {/* Brand Logos */}
        <section className="space-y-6">
          <h2 className="type-h2 text-brand">Brand Logos (public/brand/)</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {BRAND_LOGOS.map((logo) => (
              <div key={logo.file} className="ds-card p-6 flex flex-col items-center justify-between gap-4 text-center">
                <div className="h-[120px] w-full flex items-center justify-center p-2">
                  <Image
                    src={`/brand/${logo.file}`}
                    alt={`Sovrano Kitchen — ${logo.label}`}
                    width={logo.width}
                    height={logo.height}
                    unoptimized
                    className="h-[104px] w-[104px] object-contain"
                  />
                </div>
                <div>
                  <p className="type-small font-semibold text-text">{logo.label}</p>
                  <p className="text-xs text-brand font-mono mt-1">{logo.file}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Color Swatches */}
        <section className="space-y-6">
          <h2 className="type-h2 text-brand">Color Tokens (Light Surfaces Only)</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {SWATCHES.map((s) => (
              <div key={s.name} className={`rounded-[var(--radius-card)] p-6 ${s.cls}`}>
                <p className="type-h4">{s.name}</p>
                <p className="type-small mt-1 font-semibold">{s.hex}</p>
                <p className="type-small mt-1 font-mono opacity-80">{s.varName}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Typography Scale */}
        <section className="ds-card p-6 sm:p-8 space-y-6">
          <h2 className="type-h2 text-brand border-b border-border pb-4">Typography Scale (Oswald + Montserrat)</h2>
          <div className="space-y-6">
            <div>
              <span className="ds-badge mb-2">.type-hero · Oswald 600 · 60px / 40px</span>
              <p className="type-hero text-text">Stone-Baked Pies &amp; Latin Soul</p>
            </div>
            <div>
              <span className="ds-badge mb-2">.type-h1 · Oswald 600 · 48px / 34px</span>
              <p className="type-h1 text-text">Crafted Fresh in Newark, DE</p>
            </div>
            <div>
              <span className="ds-badge mb-2">.type-h2 · Oswald 600 · 38px / 28px</span>
              <p className="type-h2 text-brand">Gourmet Pizza &amp; Pro Catering</p>
            </div>
            <div>
              <span className="ds-badge mb-2">.type-h3 · Montserrat 600 · 26px / 22px</span>
              <p className="type-h3 text-text">Hand-Stretched Dough &amp; Pupusas</p>
            </div>
            <div>
              <span className="ds-badge mb-2">.type-body · Montserrat 400 · 17px / 16px</span>
              <p className="type-body text-text max-w-[68ch]">
                100% Grande Mozzarella, blistered crust, Philly cheesesteaks, and fresh Latin classics made to order.
              </p>
            </div>
            <div>
              <span className="ds-badge mb-2">.type-small · Montserrat 400 · 14px</span>
              <p className="type-small text-brand">681 E Chestnut Hill Rd, Newark, DE 19713 · {STORE.phoneDisplay}</p>
            </div>
          </div>
        </section>

        {/* Buttons, Badges & Form */}
        <section className="ds-card p-6 sm:p-8 space-y-8">
          <h2 className="type-h2 text-brand border-b border-border pb-4">Buttons, Badges &amp; Forms</h2>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={orderUrl ?? STORE.phoneHref}
              target={orderUrl ? '_blank' : undefined}
              rel={orderUrl ? 'noopener noreferrer' : undefined}
              className="btn-primary"
            >
              {isEs ? 'Ordenar en Línea' : 'Order Online'}
            </a>
            <button type="button" className="btn-secondary">Catering</button>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span className="ds-badge">Default Badge</span>
            <span className="ds-badge ds-badge-gold">Sun Gold Highlight</span>
            <span className="ds-badge ds-badge-olive">Olive Border Tag</span>
          </div>
          <div className="max-w-md space-y-2">
            <label htmlFor="sg-input" className="block type-small font-semibold text-text">
              Sample Input (48px height, 2px olive focus)
            </label>
            <input
              id="sg-input"
              type="text"
              placeholder="681 E Chestnut Hill Rd, Newark, DE"
              className="w-full h-12 rounded-[var(--radius-button)] border border-border bg-bg px-4 text-text placeholder:text-brand focus:border-2 focus:border-brand focus:outline-none"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
