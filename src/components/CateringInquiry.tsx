'use client';

import { useId, useState } from 'react';

const CATERING_EMAIL = process.env.NEXT_PUBLIC_CATERING_EMAIL?.trim() || 'info@sovranokitchen.com';

type EventType = 'Corporate' | 'Birthday' | 'Wedding' | 'Other';

const EVENT_TYPES: { id: EventType; en: string; es: string }[] = [
  { id: 'Corporate', en: 'Corporate', es: 'Corporativo' },
  { id: 'Birthday', en: 'Birthday', es: 'Cumpleaños' },
  { id: 'Wedding', en: 'Wedding', es: 'Boda' },
  { id: 'Other', en: 'Other', es: 'Otro' },
];

const COPY = {
  en: {
    title: 'Request a catering quote',
    note: "We'll reply with a custom quote.",
    openSoon: 'Catering requests open soon',
    eventDate: 'Event date',
    guests: 'Estimated guests',
    guestsPlaceholder: 'e.g. 40',
    eventType: 'Event type',
    name: 'Name',
    namePlaceholder: 'Your name',
    contact: 'Phone or email',
    contactPlaceholder: 'Phone number or email address',
    submit: 'Send quote request',
    subjectPrefix: 'Catering Quote Request',
  },
  es: {
    title: 'Solicita una cotización de catering',
    note: 'Te responderemos con una cotización personalizada.',
    openSoon: 'Pedidos de catering muy pronto',
    eventDate: 'Fecha del evento',
    guests: 'Personas estimadas',
    guestsPlaceholder: 'ej. 40',
    eventType: 'Tipo de evento',
    name: 'Nombre',
    namePlaceholder: 'Tu nombre',
    contact: 'Teléfono o correo electrónico',
    contactPlaceholder: 'Número de teléfono o correo',
    submit: 'Enviar solicitud',
    subjectPrefix: 'Solicitud de Cotización de Catering',
  },
} as const;

export default function CateringInquiry({ lang = 'en' }: { lang?: string }) {
  const isEs = lang === 'es';
  const t = isEs ? COPY.es : COPY.en;
  const uid = useId();

  const [eventDate, setEventDate] = useState('');
  const [guests, setGuests] = useState('');
  const [eventType, setEventType] = useState<EventType>('Corporate');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!CATERING_EMAIL) return;

    const selectedLabel =
      EVENT_TYPES.find((ev) => ev.id === eventType)?.[isEs ? 'es' : 'en'] || eventType;

    const subject = `${t.subjectPrefix} — ${selectedLabel}${eventDate ? ` (${eventDate})` : ''}`;
    const bodyLines = [
      `${t.eventDate}: ${eventDate || '-'}`,
      `${t.guests}: ${guests || '-'}`,
      `${t.eventType}: ${selectedLabel}`,
      `${t.name}: ${name || '-'}`,
      `${t.contact}: ${contact || '-'}`,
    ];

    const mailto = `mailto:${CATERING_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    window.location.href = mailto;
  };

  return (
    <section
      id="catering-quote"
      aria-labelledby={`${uid}-heading`}
      className="ds-card max-w-3xl mx-auto p-6 sm:p-8 lg:p-10 mb-10"
    >
      <div className="max-w-2xl mx-auto text-center mb-6">
        <h3 id={`${uid}-heading`} className="type-h2 text-ink-deep">
          {t.title}
        </h3>
        <p className="type-body text-stone mt-1.5">
          {t.note}
        </p>
      </div>

      {!CATERING_EMAIL ? (
        <div className="rounded-2xl bg-parchment border border-hairline px-5 py-4 text-ink-deep font-semibold type-body">
          {t.openSoon}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor={`${uid}-date`} className="block type-small font-semibold text-ink-deep mb-1.5">
              {t.eventDate}
            </label>
            <input
              id={`${uid}-date`}
              type="date"
              required
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full h-12 rounded-[var(--radius-button)] border border-border bg-bg px-4 text-text type-body focus:border-2 focus:border-brand focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor={`${uid}-guests`} className="block type-small font-semibold text-ink-deep mb-1.5">
              {t.guests}
            </label>
            <input
              id={`${uid}-guests`}
              type="number"
              inputMode="numeric"
              min={1}
              required
              placeholder={t.guestsPlaceholder}
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full h-12 rounded-[var(--radius-button)] border border-border bg-bg px-4 text-text placeholder:text-brand type-body focus:border-2 focus:border-brand focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor={`${uid}-type`} className="block type-small font-semibold text-ink-deep mb-1.5">
              {t.eventType}
            </label>
            <select
              id={`${uid}-type`}
              value={eventType}
              onChange={(e) => setEventType(e.target.value as EventType)}
              className="w-full h-12 rounded-[var(--radius-button)] border border-border bg-bg px-4 text-text type-body focus:border-2 focus:border-brand focus:outline-none"
            >
              {EVENT_TYPES.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {isEs ? ev.es : ev.en}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`${uid}-name`} className="block type-small font-semibold text-ink-deep mb-1.5">
              {t.name}
            </label>
            <input
              id={`${uid}-name`}
              type="text"
              required
              placeholder={t.namePlaceholder}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-12 rounded-[var(--radius-button)] border border-border bg-bg px-4 text-text placeholder:text-brand type-body focus:border-2 focus:border-brand focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor={`${uid}-contact`} className="block type-small font-semibold text-ink-deep mb-1.5">
              {t.contact}
            </label>
            <input
              id={`${uid}-contact`}
              type="text"
              required
              placeholder={t.contactPlaceholder}
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="w-full h-12 rounded-[var(--radius-button)] border border-border bg-bg px-4 text-text placeholder:text-brand type-body focus:border-2 focus:border-brand focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2 pt-2">
            <button type="submit" className="btn-primary w-full sm:w-auto">
              {t.submit}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
