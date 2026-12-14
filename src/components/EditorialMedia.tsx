import { useState } from 'react';
import type { Article, Department } from '../types/editorial';
import { getDepartmentBySlug } from '../data/departments';

interface EditorialMediaProps {
  article: Article;
  aspectClass?: string;
  priority?: boolean;
}

function EditorialPlate({
  pattern,
  dept,
}: {
  pattern: NonNullable<Article['editorialPlatePattern']> | 'default';
  dept: Department;
}) {
  const primary = dept.accentHex;
  const secondary = dept.secondaryHex;

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between p-5 border-b border-[#111618]/12 dark:border-[#F6F3EB]/12"
      style={{ backgroundColor: secondary }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 400 300"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="400" height="300" fill={secondary} />

        {pattern === 'memory' && (
          <>
            <circle cx="290" cy="148" r="110" fill={primary} fillOpacity="0.22" />
            <path
              d="M 30 220 C 110 120, 175 245, 250 135 C 305 55, 345 140, 390 110"
              fill="none"
              stroke={primary}
              strokeWidth="12"
              strokeLinecap="round"
            />
            <circle cx="290" cy="148" r="42" fill={primary} />
            <circle cx="112" cy="86" r="18" fill="none" stroke="#FAF7F0" strokeWidth="4" />
          </>
        )}

        {pattern === 'coldwar' && (
          <>
            <ellipse cx="200" cy="150" rx="185" ry="74" transform="rotate(-14 200 150)" fill="none" stroke={primary} strokeWidth="9" />
            <ellipse cx="200" cy="150" rx="84" ry="145" transform="rotate(18 200 150)" fill="none" stroke={primary} strokeWidth="7" strokeOpacity="0.7" />
            <line x1="200" y1="16" x2="200" y2="284" stroke="#E9E900" strokeWidth="4" strokeDasharray="10 8" />
            <circle cx="200" cy="150" r="24" fill={primary} />
          </>
        )}

        {pattern === 'federalism' && (
          <>
            <path
              d="M -10 240 C 55 95, 115 95, 145 215 C 175 305, 240 285, 265 135 C 290 25, 345 45, 410 190"
              fill="none"
              stroke={primary}
              strokeWidth="22"
              strokeLinecap="round"
            />
            <rect x="46" y="52" width="110" height="90" fill="none" stroke="#FAF7F0" strokeWidth="3.5" strokeDasharray="8 6" />
            <rect x="244" y="156" width="110" height="90" fill="none" stroke="#E9E900" strokeWidth="3.5" />
          </>
        )}

        {pattern === 'sarkari' && (
          <>
            <g fill="none" stroke={primary} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round">
              <path d="M -20 310 L 82 -10 L 58 310 L 178 -10 L 154 310 L 274 -10 L 250 310 L 372 -10" />
            </g>
            <rect x="235" y="72" width="115" height="156" fill={secondary} stroke="#FAF7F0" strokeWidth="4" />
            <circle cx="292" cy="150" r="28" fill={primary} />
          </>
        )}

        {pattern === 'dilemma' && (
          <>
            <path
              d="M 24 240 L 72 64 L 122 240 L 172 64 L 222 240 L 272 64 L 322 240 L 376 64"
              fill="none"
              stroke={primary}
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="miter"
            />
            <circle cx="122" cy="150" r="34" fill="#E9E900" />
            <circle cx="272" cy="150" r="34" fill="#FAF7F0" fillOpacity="0.9" />
          </>
        )}

        {pattern === 'ideology' && (
          <>
            <g fill="none" stroke={primary} strokeWidth="10" strokeLinecap="round">
              <line x1="200" y1="150" x2="36" y2="28" />
              <line x1="200" y1="150" x2="364" y2="28" />
              <line x1="200" y1="150" x2="36" y2="272" />
              <line x1="200" y1="150" x2="364" y2="272" />
              <line x1="200" y1="150" x2="200" y2="14" />
              <line x1="200" y1="150" x2="200" y2="286" />
            </g>
            <circle cx="200" cy="150" r="46" fill={primary} />
            <circle cx="200" cy="150" r="20" fill={secondary} />
          </>
        )}

        {pattern === 'behaviour' && (
          <>
            <path
              d="M 18 228 C 96 228, 122 46, 204 114 C 272 170, 294 36, 386 88"
              fill="none"
              stroke={primary}
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d="M 18 176 C 110 176, 152 260, 232 192 C 296 138, 326 218, 386 168"
              fill="none"
              stroke="#FAF7F0"
              strokeWidth="4"
              strokeDasharray="8 8"
            />
            <circle cx="204" cy="114" r="18" fill="#E9E900" />
          </>
        )}

        {(pattern === 'coalition' || pattern === 'default') && (
          <>
            <circle cx="280" cy="150" r="96" fill={primary} fillOpacity="0.9" />
            <path
              d="M 20 240 Q 120 60 220 180 T 390 110"
              fill="none"
              stroke="#FAF7F0"
              strokeWidth="8"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>

      <div className="relative z-10 flex items-center justify-between">
        <span
          className="font-mono text-[11px] font-medium tracking-wider px-2 py-0.5"
          style={{ backgroundColor: primary, color: '#111618' }}
        >
          {dept.exeTitle}
        </span>
        <span className="font-mono text-[10px] tracking-wider text-[#FAF7F0]/85 bg-[#111618]/55 px-2 py-0.5">
          EDITORIAL PLATE
        </span>
      </div>

      <div className="relative z-10 flex items-center justify-between">
        <span className="w-10 h-1.5" style={{ backgroundColor: primary }} />
        <span className="font-mono text-[10px] text-[#FAF7F0]/85 bg-[#111618]/55 px-2 py-0.5">
          {dept.editorialTag}
        </span>
      </div>
    </div>
  );
}

export function EditorialMedia({
  article,
  aspectClass = 'aspect-[4/3]',
  priority = false,
}: EditorialMediaProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const dept = getDepartmentBySlug(article.department);

  if (article.featuredImage && !imgFailed) {
    return (
      <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#171A20]`}>
        <img
          src={article.featuredImage}
          alt={article.featuredImageAlt || article.title}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover contrast-[1.04] saturate-[1.06] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        {article.featuredImageCredit && (
          <span className="absolute bottom-2 right-2 bg-[#111618]/85 text-[#FAF7F0] border border-[#FAF7F0]/20 px-2 py-0.5 font-mono text-[9px] tracking-wider uppercase leading-none">
            {article.featuredImageCredit}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`relative w-full ${aspectClass} overflow-hidden`}>
      <EditorialPlate
        pattern={article.editorialPlatePattern ?? 'default'}
        dept={dept}
      />
    </div>
  );
}
