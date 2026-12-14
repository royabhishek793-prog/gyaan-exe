import React, { useState } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GraphicPatternBand } from '../components/GraphicAccents';

export type StaticPageSlug = 'about' | 'editorial-policy' | 'contact' | 'privacy';

interface StaticEditorialPageProps {
  page: StaticPageSlug;
  onNavigate: (path: string) => void;
}

export function StaticEditorialPage({ page, onNavigate }: StaticEditorialPageProps) {
  const { submitContactMessage } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'idle' | 'error' | 'success'; text: string }>({
    type: 'idle',
    text: '',
  });

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback({ type: 'idle', text: '' });
    try {
      const result = await submitContactMessage({ name, email, message });
      if (!result.ok) {
        setFeedback({ type: 'error', text: result.message });
      } else {
        setFeedback({ type: 'success', text: result.message });
        setName('');
        setEmail('');
        setMessage('');
      }
    } catch {
      setFeedback({
        type: 'error',
        text: 'Unable to reach the editorial desk right now. Please try again in a moment.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
      <div className="border-2 border-[#111618] overflow-hidden">
        <GraphicPatternBand
          pattern={page === 'contact' ? 'squiggles' : page === 'editorial-policy' ? 'sunburst-rays' : 'diagonal-stripes'}
          primaryHex={page === 'contact' ? '#FF8A00' : page === 'editorial-policy' ? '#F46CE8' : '#C6F963'}
          secondaryHex={page === 'contact' ? '#4D0F1E' : page === 'editorial-policy' ? '#6422C9' : '#264942'}
          className="w-full h-10"
        />
      </div>

      {page === 'about' && (
        <>
          <header className="space-y-3 border-b border-[#111618]/15 dark:border-[#F6F3EB]/15 pb-6">
            <p className="font-mono text-xs font-bold text-[#1D4B41] dark:text-[#C6F963]">ABOUT GYAAN.exe</p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#111618] dark:text-[#F6F3EB]">
              Serious topics. Unserious internet.
            </h1>
            <p className="text-lg text-[#373E45] dark:text-[#C5CBD2]">
              Knowledge, without the boring bits.
            </p>
          </header>
          <figure className="border-2 border-[#111618] dark:border-[#F6F3EB]/20 bg-white dark:bg-[#171A20] zine-shadow-sm overflow-hidden">
            <img
              src="/assets/editorial/college-street-kolkata.webp"
              alt="Yellow Ambassador taxi and tram tracks along College Street in Kolkata"
              referrerPolicy="no-referrer"
              className="w-full aspect-[16/9] object-cover contrast-[1.04] saturate-[1.06]"
            />
            <figcaption className="px-4 py-2.5 flex flex-wrap items-baseline justify-between gap-2 text-xs border-t border-[#111618]/15 dark:border-[#F6F3EB]/15">
              <span className="font-serif italic text-[#525960] dark:text-[#A1A6AF]">
                College Street, Kolkata — tram tracks, print shops, and India’s enduring culture of public argument.
              </span>
              <span className="font-mono text-[10px] tracking-wider uppercase text-[#111618] dark:text-[#E9E900]">
                KOLKATA · BISWARUP GANGULY / CC BY
              </span>
            </figcaption>
          </figure>
          <div className="space-y-5 text-base leading-[1.82] text-[#1F2429] dark:text-[#E5E2D9]">
            <p>
              GYAAN.exe is an independent digital knowledge magazine built for curious readers across India and the wider world. Too much serious writing feels locked inside intimidating journals, while too much internet commentary trades accuracy for outrage. We live in the intersection: intellectually rigorous, politically balanced, culturally Indian, and globally curious.
            </p>
            <p>
              Whether we are unpacking coalition arithmetic in New Delhi, cognitive biases hiding in everyday arguments, the economics behind government-job aspirations, or the game theory inside an awkward dinner bill, our rule is simple: make complex ideas inviting without ever dumbing them down.
            </p>
            <p>
              Our multilingual architecture starts with English as our primary editorial language alongside human-reviewed editions in Hindi, Gujarati, and Bengali—never pretending an unreviewed machine translation is an editorial edition.
            </p>
          </div>
          <div className="pt-4">
            <button
              type="button"
              onClick={() => onNavigate('/explore')}
              className="px-6 py-3 bg-[#E9E900] text-[#111618] border-2 border-[#111618] zine-shadow-sm text-xs font-display font-bold hover:bg-[#C6F963] transition-colors"
            >
              Explore the Magazine
            </button>
          </div>
        </>
      )}

      {page === 'editorial-policy' && (
        <>
          <header className="space-y-3 border-b border-[#111618]/15 dark:border-[#F6F3EB]/15 pb-6">
            <p className="font-mono text-xs font-bold text-[#6422C9] dark:text-[#F46CE8]">EDITORIAL CHARTER</p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#111618] dark:text-[#F6F3EB]">
              Editorial &amp; Authentic Meme Policy
            </h1>
          </header>
          <div className="space-y-6 text-base leading-[1.82] text-[#1F2429] dark:text-[#E5E2D9]">
            <section className="space-y-2">
              <h2 className="font-serif text-2xl text-[#111618] dark:text-[#F6F3EB]">
                1. Non-Partisan Intellectual Independence
              </h2>
              <p>
                We distinguish clearly between verifiable facts, peer-reviewed theories, satire, and editorial interpretation. We never force humour into sensitive human or constitutional tragedies.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="font-serif text-2xl text-[#111618] dark:text-[#F6F3EB]">
                2. Strict Authentic Meme Policy
              </h2>
              <p>
                GYAAN.exe uses only real, historically documented internet and cultural memes curated from our editorial Google Drive meme archive. We never generate fake memes with AI and never fabricate screenshots. Every meme reference documents its original media source, creator, platform, cultural context, and Know Your Meme documentation.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="font-serif text-2xl text-[#111618] dark:text-[#F6F3EB]">
                3. Honest Multilingual Publishing
              </h2>
              <p>
                Every translated article in Hindi, Gujarati, or Bengali undergoes human editorial review to protect sensitive political, legal, and psychological terminology. Where a translation is not yet ready, we transparently display the original language edition.
              </p>
            </section>
          </div>
        </>
      )}

      {page === 'contact' && (
        <>
          <header className="space-y-3 border-b border-[#111618]/15 dark:border-[#F6F3EB]/15 pb-6">
            <p className="font-mono text-xs font-bold text-[#8E2A0B] dark:text-[#FF8A00]">CONTACT THE DESK</p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#111618] dark:text-[#F6F3EB]">
              Pitch an essay, flag a correction, or say hello.
            </h1>
          </header>

          <form
            onSubmit={handleContactSubmit}
            noValidate
            className="bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/18 zine-shadow-sm p-6 sm:p-8 space-y-4"
          >
            <div>
              <label htmlFor="contact-name" className="block text-xs font-mono text-[#525960] dark:text-[#A1A6AF] mb-1">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] dark:bg-[#101216] border-2 border-[#111618]/20 dark:border-[#F6F3EB]/20 text-[#111618] dark:text-[#F6F3EB]"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-xs font-mono text-[#525960] dark:text-[#A1A6AF] mb-1">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] dark:bg-[#101216] border-2 border-[#111618]/20 dark:border-[#F6F3EB]/20 text-[#111618] dark:text-[#F6F3EB]"
              />
            </div>
            <div>
              <label htmlFor="contact-msg" className="block text-xs font-mono text-[#525960] dark:text-[#A1A6AF] mb-1">
                Message / Pitch / Correction
              </label>
              <textarea
                id="contact-msg"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] dark:bg-[#101216] border-2 border-[#111618]/20 dark:border-[#F6F3EB]/20 text-[#111618] dark:text-[#F6F3EB]"
              />
            </div>

            {feedback.type === 'error' && (
              <p role="alert" className="text-xs font-mono text-[#B91C1C] dark:text-[#FCA5A5]">
                {feedback.text}
              </p>
            )}
            {feedback.type === 'success' && (
              <p role="status" className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#1D4B41] dark:text-[#C6F963]">
                <Check className="w-4 h-4" />
                <span>{feedback.text}</span>
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#FF8A00] text-[#111618] border-2 border-[#111618] text-xs font-display font-bold hover:bg-[#E9E900] transition-colors disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending…</span>
                </>
              ) : (
                <span>Send to Editorial Desk</span>
              )}
            </button>
          </form>
        </>
      )}

      {page === 'privacy' && (
        <>
          <header className="space-y-3 border-b border-[#111618]/15 dark:border-[#F6F3EB]/15 pb-6">
            <p className="font-mono text-xs font-bold text-[#2128B4] dark:text-[#00D6F0]">PRIVACY</p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#111618] dark:text-[#F6F3EB]">
              Reader Privacy &amp; Data Isolation
            </h1>
          </header>
          <div className="space-y-5 text-base leading-[1.82] text-[#1F2429] dark:text-[#E5E2D9]">
            <p>
              You can read every essay, explore every verified meme dossier, and play every quiz on GYAAN.exe without creating an account. Local preferences—such as language, theme, and unsynced bookmarks—stay strictly inside your browser storage.
            </p>
            <p>
              When you choose to sign in with Google via Firebase Authentication, your profile, saved reading list, quiz scores, and saved SVG diagrams are isolated to your private user document protected by strict owner-only Firestore security rules. We never sell reader data or run intrusive third-party ad trackers.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
