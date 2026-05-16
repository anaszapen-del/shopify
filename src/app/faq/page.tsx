'use client';

import { useState } from 'react';

const faqs = [
  {
    question: 'How long does shipping take?',
    answer: 'Orders typically ship within 1–3 business days. Delivery takes 5–10 business days internationally, or 3–7 days within the US. Expedited options are available at checkout.',
  },
  {
    question: 'Do you offer returns?',
    answer: 'Yes — we offer a 30-day satisfaction guarantee. If you&apos;re not happy with your purchase for any reason, contact us and we&apos;ll arrange a hassle-free return and full refund.',
  },
  {
    question: 'How do I know which product is right for me?',
    answer: 'Each product page includes a detailed usage guide. If you&apos;re unsure, start with our most popular item — the Posturley Pro Corrector. It works for most posture issues and comes with a fit guide.',
  },
  {
    question: 'Are Posturley products medically approved?',
    answer: 'Our products are designed in consultation with certified ergonomic specialists. They are wellness and support devices, not medical devices. If you have a diagnosed spinal condition, please consult your physician before use.',
  },
  {
    question: 'How do I track my order?',
    answer: 'Once your order ships, you&apos;ll receive a confirmation email with a tracking link. Orders are processed via our Shopify-powered backend and fulfilled by our partner network.',
  },
  {
    question: 'Can I wear Posturley products all day?',
    answer: 'We recommend starting with 2–3 hours per day and gradually increasing. Most users build to 6–8 hours of daily use. Our guides include a full training schedule.',
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div
      className="max-w-[1280px] mx-auto px-6"
      style={{ paddingTop: 'clamp(60px, 8vw, 100px)', paddingBottom: 'clamp(80px, 10vw, 160px)' }}
    >
      <div className="max-w-2xl mx-auto">
        <p
          className="text-[0.625rem] uppercase tracking-[0.25em] text-[var(--color-mint)] mb-4"
          style={{ fontFamily: 'var(--font-martian-mono)' }}
        >
          Help Center
        </p>
        <h1
          className="font-light text-[var(--color-ink)] leading-tight mb-12"
          style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'var(--text-display)' }}
        >
          Frequently Asked Questions
        </h1>

        <dl className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-[var(--color-border)] rounded-xl overflow-hidden"
            >
              <dt>
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer hover:bg-[var(--color-mint-pale)] transition-colors"
                  aria-expanded={openIndex === i}
                  aria-controls={`faq-answer-${i}`}
                >
                  <span
                    className="text-base font-medium text-[var(--color-ink)] pr-4"
                    style={{ fontFamily: 'var(--font-dm-sans)' }}
                  >
                    {faq.question}
                  </span>
                  <svg
                    className={`w-5 h-5 text-[var(--color-mint)] shrink-0 transition-transform duration-200 ${
                      openIndex === i ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </dt>
              {openIndex === i && (
                <dd
                  id={`faq-answer-${i}`}
                  className="px-6 pb-5"
                  style={{ fontFamily: 'var(--font-dm-sans)' }}
                >
                  <p className="text-[var(--color-ink-muted)] leading-relaxed">
                    {faq.answer}
                  </p>
                </dd>
              )}
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
