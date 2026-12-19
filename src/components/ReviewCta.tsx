import { IS_LAUNCHED } from '@/config/ordering';

const GOOGLE_REVIEW_URL = process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL?.trim() || '';

export default function ReviewCta({ lang = 'en' }: { lang?: string }) {
  if (!IS_LAUNCHED || !GOOGLE_REVIEW_URL) return null;

  const isEs = lang === 'es';
  const label = isEs
    ? '¿Nos visitaste? Cuéntanos tu experiencia en Google.'
    : 'Tried us? Share your experience on Google.';

  return (
    <section className="w-full bg-parchment border-t border-hairline py-10 px-6">
      <div className="max-w-3xl mx-auto ds-card p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <p className="type-h4 text-ink-deep">
          {label}
        </p>
        <a
          href={GOOGLE_REVIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold shrink-0 px-5 py-2.5 text-sm"
        >
          {isEs ? 'Opinar en Google' : 'Review on Google'}
        </a>
      </div>
    </section>
  );
}
