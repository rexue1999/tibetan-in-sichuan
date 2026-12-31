'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { whatsappLink, WA_INQUIRY } from '../../../content/company';

export type ProductOption = {
  slug: string;
  name: string;
  enName: string;
};

/**
 * Reads the itinerary chosen on a private-tour detail page from the URL hash
 * (`#product=<slug>`), with a fallback to the historical `?product=<slug>`
 * query string so existing links keep working.
 *
 * Keeping the selection client-side means `/<locale>/booking` always returns
 * the same server HTML regardless of query string: no parameter variants for
 * Google to crawl, while the visitor still sees the product banner and gets a
 * WhatsApp message pre-filled with the exact itinerary name and slug.
 */
export default function BookingProductPreselect({
  locale,
  products,
  labels,
}: {
  locale: string;
  products: ProductOption[];
  labels: { productLabel: string; productView: string };
}) {
  const [slug, setSlug] = useState<string | null>(null);

  useEffect(() => {
    const read = () => {
      const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
      const legacyQuery = new URLSearchParams(window.location.search).get('product');
      const candidate = hashParams.get('product') || legacyQuery;
      setSlug(products.some((p) => p.slug === candidate) ? candidate : null);
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, [products]);

  const product = products.find((p) => p.slug === slug);

  useEffect(() => {
    const wa = document.querySelector<HTMLAnchorElement>('[data-booking-whatsapp]');
    if (!wa) return;
    wa.href = product
      ? whatsappLink(WA_INQUIRY.product(product.enName, product.slug))
      : whatsappLink(WA_INQUIRY.booking);
  }, [product]);

  if (!product) return null;

  return (
    <div className="mb-8 border border-[#8C3B2E]/30 bg-[#F5F2ED] rounded-sm p-4 text-center">
      <p className="text-xs tracking-[1px] text-stone-600">
        {labels.productLabel} <strong className="text-[#1F1F1F]">{product.name}</strong>
        {' · '}
        <Link
          href={`/${locale}/routes/${product.slug}`}
          className="text-[#8C3B2E] underline underline-offset-2"
        >
          {labels.productView}
        </Link>
      </p>
    </div>
  );
}
