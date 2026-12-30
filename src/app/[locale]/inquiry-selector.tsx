'use client';

import { useState } from 'react';
import { CONTACT, whatsappLink } from '../../content/company';

export type InquiryOption = { label: string; value: string };

/**
 * The single quotation request block shared by all four locales.
 *
 * It reuses the existing `#inquiry` layout and WhatsApp channel: the visitor
 * chooses a Vehicle / Service Preference and the same WhatsApp CTA prefills
 * the selected option alongside travel date, guests, days, route, luggage and
 * additional requirements. No second form is created.
 */
export default function InquirySelector({
  eyebrow,
  title,
  note,
  waCta,
  whatsappLabel,
  emailLabel,
  items,
  selectLabel,
  options,
  selectNote,
  baseMessage,
}: {
  eyebrow: string;
  title: string;
  note: string;
  waCta: string;
  whatsappLabel: string;
  emailLabel: string;
  items: string[];
  selectLabel: string;
  options: InquiryOption[];
  selectNote: string;
  baseMessage: string;
}) {
  const [preference, setPreference] = useState(options[options.length - 1]?.value ?? '');
  const message = baseMessage.replace('Preferred vehicle: ___', `Preferred vehicle: ${preference}`);
  const href = whatsappLink(message);

  return (
    <section id="inquiry" className="cj-inq">
      <div className="cj-en-r-wrap cj-inq-grid">
        <div>
          <p className="cj-en-r-eyebrow">{eyebrow}</p>
          <h2 className="cj-en-r-display">{title}</h2>
          <p className="cj-inq-note">{note}</p>
          <div className="cj-inq-select">
            <label htmlFor="vehicle-service-preference">{selectLabel}</label>
            <select
              id="vehicle-service-preference"
              value={preference}
              onChange={(e) => setPreference(e.target.value)}
            >
              {options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <p className="cj-inq-select-note">{selectNote}</p>
          </div>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="cj-en-r-btn cj-en-r-btn--dark"
          >
            {waCta} <span aria-hidden>→</span>
          </a>
          <p className="cj-inq-channels">
            <span>
              {whatsappLabel}: {CONTACT.phoneDisplay}
            </span>
            <span>
              {emailLabel}:{' '}
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </span>
          </p>
        </div>
        <ul className="cj-inq-list">
          {items.map((item, i) => (
            <li key={item}>
              <span aria-hidden>{String(i + 1).padStart(2, '0')}</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
