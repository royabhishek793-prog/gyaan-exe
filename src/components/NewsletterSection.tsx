import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UI_COPY } from '../data/i18n';
import { GraphicPatternBand } from './GraphicAccents';

export function NewsletterSection() {
  const { language, newsletterSubscribedEmail, subscribeNewsletter } = useApp();
  const copy = UI_COPY[language];
  const [email, setEmail] = useState(newsletterSubscribedEmail ?? '');
  const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error'; message: string }>({
    type: 'idle',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const result = await subscribeNewsletter(email);
      setStatus({
        type: result.ok ? 'success' : 'error',
        message: result.message,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="bg-[#252038] text-[#FAF7F0] border-2 border-[#111618] dark:border-[#F78C80]/40 zine-shadow overflow-hidden"
    >
      {/* Coral + Dark Navy Zigzag Pattern Header */}
      <GraphicPatternBand
        pattern="coral-zigzag"
        primaryHex="#252038"
        secondaryHex="#F78C80"
        className="w-full h-10 sm:h-12 border-b border-[#F78C80]/30"
      />

      <div className="p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-3">
          <p className="font-mono text-xs tracking-wider text-[#F78C80]">
            SUNDAY DISPATCH · ZERO SPAM
          </p>
          <h2 id="newsletter-heading" className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#FAF7F0]">
            {copy.sections.newsletterHeading}
          </h2>
          <p className="text-base text-[#D3CFE0] max-w-lg leading-relaxed">
            {copy.sections.newsletterDesc}
          </p>
        </div>

        <div className="lg:col-span-6">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col sm:flex-row gap-3">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status.type !== 'idle') setStatus({ type: 'idle', message: '' });
              }}
              placeholder="you@example.com"
              className="flex-1 px-4 py-3.5 bg-[#181426] border-2 border-[#F78C80]/45 text-[#FAF7F0] placeholder:text-[#A9A1BE] text-sm focus:outline-none focus:border-[#E9E900]"
            />
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#F78C80] hover:bg-[#E9E900] text-[#111618] text-sm font-display font-bold transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
            >
              <span>{copy.labels.subscribeButton}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {status.type === 'error' && (
            <p role="alert" className="mt-3 text-xs font-mono text-[#FFB3AA]">
              Validation error: {status.message}
            </p>
          )}
          {status.type === 'success' && (
            <p role="status" className="mt-3 inline-flex items-center gap-2 text-xs font-mono text-[#C6F963]">
              <Check className="w-4 h-4" />
              <span>{status.message}</span>
            </p>
          )}
          {status.type === 'idle' && newsletterSubscribedEmail && (
            <p className="mt-3 text-xs font-mono text-[#C6F963]">
              Subscribed as {newsletterSubscribedEmail}.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
