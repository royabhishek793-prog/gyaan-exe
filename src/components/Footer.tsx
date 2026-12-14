import { DEPARTMENTS } from '../data/departments';
import { PLANNED_INDIAN_LANGUAGES } from '../data/i18n';
import { MEME_DRIVE_FOLDER_URL } from '../data/memes';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-20 bg-[#111618] text-[#FAF7F0] border-t-2 border-[#111618]">
      {/* Multi-colour Gen-Z editorial bar */}
      <div className="grid grid-cols-8 h-2 w-full" aria-hidden="true">
        <span className="bg-[#FF8A00]" />
        <span className="bg-[#C69CE3]" />
        <span className="bg-[#C6F963]" />
        <span className="bg-[#00D6F0]" />
        <span className="bg-[#F46CE8]" />
        <span className="bg-[#E9E900]" />
        <span className="bg-[#1CE876]" />
        <span className="bg-[#F78C80]" />
      </div>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-4">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="flex items-center gap-1.5"
          >
            <span className="font-serif text-3xl text-[#FAF7F0]">GYAAN</span>
            <span className="font-mono text-sm font-semibold bg-[#E9E900] text-[#111618] px-1.5 py-0.5 leading-none">
              .exe
            </span>
          </button>
          <p className="font-serif text-lg text-[#C6F963]">
            Serious topics. Unserious internet.
          </p>
          <p className="text-sm text-[#C7CCD1] max-w-md leading-relaxed">
            Knowledge, without the boring bits. An independent Indian digital magazine connecting rigorous research in politics, psychology, society, and science with authentic internet culture.
          </p>
          <p className="text-xs font-mono text-[#949CA4]">
            Upcoming Indian editions in architecture:{' '}
            {PLANNED_INDIAN_LANGUAGES.map((l) => `${l.name} (${l.nativeName})`).join(' · ')}
          </p>
        </div>

        <div className="md:col-span-3 space-y-3">
          <h3 className="font-mono text-xs tracking-wider text-[#00D6F0]">
            DEPARTMENTS
          </h3>
          <ul className="space-y-2 text-sm font-display">
            {DEPARTMENTS.map((dept) => (
              <li key={dept.slug}>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(
                      dept.slug === 'play'
                        ? '/play'
                        : dept.slug === 'meme'
                        ? '/memes'
                        : `/department/${dept.slug}`
                    )
                  }
                  className="inline-flex items-center gap-2 text-[#FAF7F0] hover:text-[#E9E900] transition-colors"
                >
                  <span
                    className="w-2 h-2 inline-block shrink-0"
                    style={{ backgroundColor: dept.accentHex }}
                    aria-hidden="true"
                  />
                  <span>{dept.exeTitle}</span>
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => onNavigate('/jokes')}
                className="inline-flex items-center gap-2 text-[#FAF7F0] hover:text-[#FF8A00] transition-colors"
              >
                <span className="w-2 h-2 inline-block shrink-0 bg-[#FF8A00]" aria-hidden="true" />
                <span>r/Jokes Desk</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('/studio')}
                className="inline-flex items-center gap-2 text-[#FAF7F0] hover:text-[#1CE876] transition-colors"
              >
                <span className="w-2 h-2 inline-block shrink-0 bg-[#1CE876]" aria-hidden="true" />
                <span>Editorial Studio &amp; CMS</span>
              </button>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2 space-y-3">
          <h3 className="font-mono text-xs tracking-wider text-[#F78C80]">
            PUBLICATION
          </h3>
          <ul className="space-y-2 text-sm font-display">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="text-[#FAF7F0] hover:text-[#E9E900] transition-colors"
              >
                About
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('/editorial-policy')}
                className="text-[#FAF7F0] hover:text-[#E9E900] transition-colors"
              >
                Editorial Policy
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="text-[#FAF7F0] hover:text-[#E9E900] transition-colors"
              >
                Contact
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('/privacy')}
                className="text-[#FAF7F0] hover:text-[#E9E900] transition-colors"
              >
                Privacy
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('/profile')}
                className="text-[#FAF7F0] hover:text-[#C6F963] transition-colors"
              >
                Reader Library
              </button>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2 space-y-3">
          <h3 className="font-mono text-xs tracking-wider text-[#C69CE3]">
            ARCHIVES &amp; SOURCES
          </h3>
          <ul className="space-y-2 text-sm font-display">
            <li>
              <a
                href={MEME_DRIVE_FOLDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FAF7F0] hover:text-[#F46CE8] transition-colors"
              >
                Meme Drive Library
              </a>
            </li>
            <li>
              <a
                href="https://www.reddit.com/r/Jokes/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FAF7F0] hover:text-[#FF8A00] transition-colors"
              >
                r/Jokes Community
              </a>
            </li>
            <li>
              <a
                href="https://knowyourmeme.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FAF7F0] hover:text-[#E9E900] transition-colors"
              >
                Know Your Meme
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="text-[#FAF7F0] hover:text-[#C6F963] transition-colors"
              >
                Pitch an Essay
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#FAF7F0]/12">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-[#949CA4]">
          <span>© 2026 GYAAN.exe · Independent Digital Knowledge Publication</span>
          <span>KNOWLEDGE LOADED · STRICT AUTHENTIC MEME POLICY</span>
        </div>
      </div>
    </footer>
  );
}
