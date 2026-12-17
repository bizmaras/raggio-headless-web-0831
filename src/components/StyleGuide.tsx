import { getOrderUrl } from '@/config/ordering';

const SWATCHES = [
  { name: 'Cream Ground', varName: '--color-milk', hex: '#F9F6EA', cls: 'bg-milk text-cocoa border border-hairline' },
  { name: 'Beige-Cream', varName: '--color-parchment', hex: '#F1E9D6', cls: 'bg-parchment text-cocoa border border-hairline' },
  { name: 'Card Cream', varName: '--color-panel', hex: '#FDFBF4', cls: 'bg-panel text-cocoa border border-hairline' },
  { name: 'Beige Border', varName: '--color-sand', hex: '#DCC3A4', cls: 'bg-sand text-ink-deep border border-hairline' },
  { name: 'Vibrant Orange', varName: '--color-block-orange', hex: '#F26622', cls: 'surface-orange' },
  { name: 'Vibrant Gold', varName: '--color-block-gold', hex: '#FCB815', cls: 'surface-gold' },
  { name: 'Dark Olive', varName: '--color-block-olive', hex: '#3A3B1C', cls: 'surface-olive' },
  { name: 'Deepest Olive-Black', varName: '--color-ink-deep', hex: '#16170B', cls: 'bg-ink-deep text-milk' },
];

export default function StyleGuide({ lang = 'en' }: { lang?: string }) {
  const orderUrl = getOrderUrl();
  const isEs = lang === 'es';
  const comingSoonText = isEs ? 'Muy pronto' : 'Coming soon';

  return (
    <main className="min-h-screen surface-cream py-12 px-6">
      <div className="max-w-6xl mx-auto space-y-14">
        <header className="ds-section-heading border-b border-hairline pb-8">
          <span className="ds-badge ds-badge-gold w-fit">Dev Only · Phase 1</span>
          <h1 className="type-h1 text-cocoa">Sovrano Kitchen Design System</h1>
          <p className="type-body text-stone max-w-2xl">
            Warm, energetic pizzeria &amp; Latin kitchen tokens: Fraunces display serif, 16px+ sans body, high-contrast color blocks, and WCAG AA accessible surfaces.
          </p>
        </header>

        {/* Color Swatches */}
        <section className="space-y-4">
          <h2 className="type-h2 text-cocoa">Color Tokens</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {SWATCHES.map((s) => (
              <div key={s.name} className={`rounded-2xl p-5 shadow-sm ${s.cls}`}>
                <p className="type-h4">{s.name}</p>
                <p className="type-small opacity-90 mt-1">{s.hex}</p>
                <p className="text-xs opacity-75 mt-0.5 font-mono">{s.varName}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Typography Scale */}
        <section className="ds-card p-6 sm:p-8 space-y-5">
          <h2 className="type-h2 text-cocoa border-b border-hairline pb-3">Typography Scale</h2>
          <div className="space-y-4">
            <div>
              <span className="ds-badge mb-1">.type-h1</span>
              <p className="type-h1 text-cocoa">Stone-Baked Pies &amp; Latin Soul</p>
            </div>
            <div>
              <span className="ds-badge mb-1">.type-h2</span>
              <p className="type-h2 text-cocoa">Crafted Fresh in Newark, DE</p>
            </div>
            <div>
              <span className="ds-badge mb-1">.type-h3</span>
              <p className="type-h3 text-cocoa">Hand-Stretched Dough &amp; Pupusas</p>
            </div>
            <div>
              <span className="ds-badge mb-1">.type-h4</span>
              <p className="type-h4 text-cocoa">Signature Pepperoni · Large 16&quot;</p>
            </div>
            <div>
              <span className="ds-badge mb-1">.type-body (min 16px)</span>
              <p className="type-body text-stone max-w-2xl">
                100% Grande Mozzarella, blistered crust, and fresh Latin classics made to order.
              </p>
            </div>
            <div>
              <span className="ds-badge mb-1">.type-small</span>
              <p className="type-small text-stone">681 E Chestnut Hill Rd, Newark, DE 19713</p>
            </div>
          </div>
        </section>

        {/* Buttons & Badges */}
        <section className="ds-card p-6 sm:p-8 space-y-6">
          <h2 className="type-h2 text-cocoa border-b border-hairline pb-3">Buttons &amp; Badges</h2>
          <div className="flex flex-wrap items-center gap-4">
            {orderUrl ? (
              <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Order Online
              </a>
            ) : (
              <button type="button" disabled aria-disabled="true" className="btn-primary">
                {comingSoonText}
              </button>
            )}
            <button type="button" className="btn-primary">Primary Orange CTA</button>
            <button type="button" className="btn-secondary">Secondary Pill</button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="ds-badge">Default Badge</span>
            <span className="ds-badge ds-badge-gold">Gold Highlight</span>
            <span className="ds-badge ds-badge-olive">Olive Tag</span>
          </div>
        </section>

        {/* Color Blocks */}
        <section className="space-y-4">
          <h2 className="type-h2 text-cocoa">Color Section Blocks</h2>
          <div className="grid md:grid-cols-3 gap-5">
            <div className="surface-orange rounded-2xl p-6 space-y-2 shadow-sm">
              <h3 className="type-h3">Orange Block</h3>
              <p className="type-body">High-energy pizzeria callout with #16170B text (5.77:1 AA).</p>
            </div>
            <div className="surface-gold rounded-2xl p-6 space-y-2 shadow-sm">
              <h3 className="type-h3">Gold Block</h3>
              <p className="type-body">Warm inviting highlight with #16170B text (10.02:1 AAA).</p>
            </div>
            <div className="surface-olive rounded-2xl p-6 space-y-2 shadow-sm">
              <h3 className="type-h3">Olive Secondary Block</h3>
              <p className="type-body">Grounded #3A3B1C block with #F9F6EA cream text (10.65:1 AAA).</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
