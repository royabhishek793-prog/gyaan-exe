import React, { useEffect, useMemo, useState } from 'react';
import DOMPurify from 'dompurify';
import {
  ArrowDown,
  ArrowUp,
  Box,
  Brain,
  Check,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Layers,
  Loader2,
  Save,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { CURATED_DIAGRAMS } from '../data/editorialDiagrams';
import { DEPARTMENTS } from '../data/departments';
import { SUPPORTED_LANGUAGES } from '../data/i18n';
import { AUTHENTIC_MEMES, MEME_DRIVE_FOLDER_URL, getMemeById } from '../data/memes';
import { useApp } from '../context/AppContext';
import type { DepartmentSlug, LanguageCode } from '../types/editorial';
import type { DriveMemeItem } from '../utils/driveMemeParser';
import { moveArrayItem } from '../utils/editorialLogic';
import { trackSvgExport } from '../utils/analytics';
import { GraphicPatternBand } from '../components/GraphicAccents';
import { SvgExploded3DStage } from '../components/SvgExploded3DStage';
import { useAiCapability } from '../hooks/useAiCapability';

type StudioTab = 'svg' | 'thinking' | 'cms';

interface ParsedLayer {
  index: number;
  id: string;
  label: string;
  visible: boolean;
  primaryFill: string;
}

interface ParsedTextNode {
  index: number;
  text: string;
}

const EDITORIAL_SWATCHES = [
  { label: 'Near-Black', hex: '#111618' },
  { label: 'Bright Yellow', hex: '#E9E900' },
  { label: 'Acid Lime', hex: '#C6F963' },
  { label: 'Electric Cyan', hex: '#00D6F0' },
  { label: 'Deep Blue', hex: '#2128B4' },
  { label: 'Vivid Orange', hex: '#FF8A00' },
  { label: 'Lavender', hex: '#C69CE3' },
  { label: 'Hot Pink', hex: '#F46CE8' },
  { label: 'Coral', hex: '#F78C80' },
  { label: 'Mint Green', hex: '#1CE876' },
];

function sanitizeSvg(rawSvg: string): string {
  return DOMPurify.sanitize(rawSvg, { USE_PROFILES: { svg: true } });
}

function inspectSvgDom(svgMarkup: string): {
  layers: ParsedLayer[];
  texts: ParsedTextNode[];
} {
  if (typeof DOMParser === 'undefined') return { layers: [], texts: [] };
  const parser = new DOMParser();
  const doc = parser.parseFromString(sanitizeSvg(svgMarkup), 'image/svg+xml');
  const svgEl = doc.querySelector('svg');
  if (!svgEl) return { layers: [], texts: [] };

  const groupNodes = Array.from(svgEl.children).filter(
    (child) => child.tagName.toLowerCase() === 'g'
  );

  const layers: ParsedLayer[] = groupNodes.map((g, index) => {
    const id = g.getAttribute('id') || `layer-${index + 1}`;
    const label = g.getAttribute('data-layer-name') || id.replace(/^layer-/, '').replace(/-/g, ' ');
    const hidden = g.getAttribute('display') === 'none' || g.getAttribute('opacity') === '0';
    const firstShape = g.querySelector('rect, circle, path, polygon, ellipse');
    const primaryFill = firstShape?.getAttribute('fill') || '#00D6F0';
    return { index, id, label, visible: !hidden, primaryFill };
  });

  const textNodes = Array.from(svgEl.querySelectorAll('text'));
  const texts: ParsedTextNode[] = textNodes.map((t, index) => ({
    index,
    text: t.textContent ?? '',
  }));

  return { layers, texts };
}

function mutateSvgDom(svgMarkup: string, mutator: (svgEl: SVGSVGElement) => void): string {
  const parser = new DOMParser();
  const doc = parser.parseFromString(sanitizeSvg(svgMarkup), 'image/svg+xml');
  const svgEl = doc.querySelector('svg');
  if (!svgEl) return svgMarkup;
  mutator(svgEl);
  const serialized = new XMLSerializer().serializeToString(svgEl);
  return sanitizeSvg(serialized);
}

export function StudioPage() {
  const {
    language,
    user,
    svgProjects,
    saveSvgProject,
    deleteSvgProject,
    editorialDrafts,
    createEditorialDraft,
    updateDraftStatus,
    deleteEditorialDraft,
  } = useApp();

  const aiEnabled = useAiCapability();
  const [activeTab, setActiveTab] = useState<StudioTab>('svg');

  const [svgTitle, setSvgTitle] = useState(CURATED_DIAGRAMS[0].title);
  const [svgTopic, setSvgTopic] = useState(CURATED_DIAGRAMS[0].topic);
  const [svgMarkup, setSvgMarkup] = useState(() => sanitizeSvg(CURATED_DIAGRAMS[0].svgMarkup));
  const [svgPrompt, setSvgPrompt] = useState('');
  const [svgGenerating, setSvgGenerating] = useState(false);
  const [svgError, setSvgError] = useState<string | null>(null);
  const [svgSavedBanner, setSvgSavedBanner] = useState<string | null>(null);
  const [svgViewMode, setSvgViewMode] = useState<'2d' | '3d'>('2d');
  const [highlightedLayerIdx, setHighlightedLayerIdx] = useState<number | null>(null);

  const sanitizedPreview = useMemo(() => sanitizeSvg(svgMarkup), [svgMarkup]);
  const { layers, texts } = useMemo(() => inspectSvgDom(sanitizedPreview), [sanitizedPreview]);

  const handleToggleLayer = (layerIdx: number) => {
    setSvgMarkup((prev) =>
      mutateSvgDom(prev, (svgEl) => {
        const groups = Array.from(svgEl.children).filter((c) => c.tagName.toLowerCase() === 'g');
        const target = groups[layerIdx];
        if (!target) return;
        const isHidden = target.getAttribute('display') === 'none';
        if (isHidden) {
          target.removeAttribute('display');
        } else {
          target.setAttribute('display', 'none');
        }
      })
    );
  };

  const handleReorderLayer = (layerIdx: number, direction: 'up' | 'down') => {
    setSvgMarkup((prev) =>
      mutateSvgDom(prev, (svgEl) => {
        const groups = Array.from(svgEl.children).filter((c) => c.tagName.toLowerCase() === 'g');
        const reordered = moveArrayItem(groups, layerIdx, direction);
        for (const g of reordered) {
          svgEl.appendChild(g);
        }
      })
    );
  };

  const handleRecolorLayer = (layerIdx: number, hex: string) => {
    setSvgMarkup((prev) =>
      mutateSvgDom(prev, (svgEl) => {
        const groups = Array.from(svgEl.children).filter((c) => c.tagName.toLowerCase() === 'g');
        const target = groups[layerIdx];
        if (!target) return;
        const shapes = target.querySelectorAll('rect, circle, path, polygon, ellipse');
        shapes.forEach((shape) => {
          const fill = shape.getAttribute('fill');
          if (fill && fill !== 'none') {
            shape.setAttribute('fill', hex);
          }
          const stroke = shape.getAttribute('stroke');
          if (stroke && stroke !== 'none' && (!fill || fill === 'none')) {
            shape.setAttribute('stroke', hex);
          }
        });
      })
    );
  };

  const handleUpdateText = (textIdx: number, value: string) => {
    setSvgMarkup((prev) =>
      mutateSvgDom(prev, (svgEl) => {
        const nodes = svgEl.querySelectorAll('text');
        const target = nodes[textIdx];
        if (target) {
          target.textContent = value;
        }
      })
    );
  };

  const handleExportSvg = () => {
    const blob = new Blob([sanitizedPreview], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${svgTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'gyaan-diagram'}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    trackSvgExport(svgTitle);
  };

  const handleSaveSvg = async () => {
    await saveSvgProject(svgTitle, svgTopic, sanitizedPreview);
    setSvgSavedBanner(
      user
        ? 'Saved to your Firebase Firestore reader library.'
        : 'Saved locally in your browser. Sign in with Google to sync across devices.'
    );
    setTimeout(() => setSvgSavedBanner(null), 3500);
  };

  const handleGenerateLayeredSvg = async (e: React.FormEvent) => {
    e.preventDefault();
    if (svgPrompt.trim().length < 5) {
      setSvgError('Enter a diagram concept of at least 5 characters.');
      return;
    }
    setSvgGenerating(true);
    setSvgError(null);
    try {
      const res = await fetch('/api/editorial/svg-layers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: svgPrompt.trim(), aspectRatio: '16:9' }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSvgError(data.error || 'Could not generate layered SVG.');
      } else if (typeof data.svgMarkup === 'string') {
        setSvgTitle(svgPrompt.trim().slice(0, 80));
        setSvgTopic('Generated with Nano Banana 3 (SVG_LAYERING)');
        setSvgMarkup(sanitizeSvg(data.svgMarkup));
      }
    } catch {
      setSvgError('Network error while contacting /api/editorial/svg-layers.');
    } finally {
      setSvgGenerating(false);
    }
  };

  const [thinkPrompt, setThinkPrompt] = useState('');
  const [thinkLoading, setThinkLoading] = useState(false);
  const [thinkResult, setThinkResult] = useState<string | null>(null);
  const [thinkError, setThinkError] = useState<string | null>(null);

  const runDeepThink = async (customPrompt?: string) => {
    const q = (customPrompt ?? thinkPrompt).trim();
    if (q.length < 3) {
      setThinkError('Please enter a research question.');
      return;
    }
    setThinkLoading(true);
    setThinkError(null);
    setThinkResult(null);
    try {
      const res = await fetch('/api/editorial/deep-think', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q, language }),
      });
      const data = await res.json();
      if (!res.ok) {
        setThinkError(data.error || 'High-thinking request failed.');
      } else {
        setThinkResult(data.answer);
      }
    } catch {
      setThinkError('Network error while contacting the Deep Thinker endpoint.');
    } finally {
      setThinkLoading(false);
    }
  };

  const [draftTitle, setDraftTitle] = useState('');
  const [draftDept, setDraftDept] = useState<DepartmentSlug>('politics');
  const [draftLang, setDraftLang] = useState<LanguageCode>('en');
  const [draftSummary, setDraftSummary] = useState('');
  const [draftBody, setDraftBody] = useState('');
  const [draftMemeId, setDraftMemeId] = useState(AUTHENTIC_MEMES[0].id);
  const [draftMemeUrl, setDraftMemeUrl] = useState(AUTHENTIC_MEMES[0].imageSourceUrl || AUTHENTIC_MEMES[0].referenceUrl);
  const [selectedDriveMeme, setSelectedDriveMeme] = useState<DriveMemeItem | null>(null);
  const [drivePickerQuery, setDrivePickerQuery] = useState('');
  const [drivePickerResults, setDrivePickerResults] = useState<DriveMemeItem[]>([]);
  const [drivePickerLoading, setDrivePickerLoading] = useState(false);
  const [draftErrors, setDraftErrors] = useState<string[]>([]);
  const [draftSaved, setDraftSaved] = useState(false);

  const selectedDraftMeme = getMemeById(draftMemeId);

  // Pick up meme forwarded from MEME.exe Live Google Drive Vault
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem('gyaan_studio_selected_drive_meme');
      if (raw) {
        const parsed = JSON.parse(raw) as DriveMemeItem;
        if (parsed?.id && parsed?.viewUrl) {
          setSelectedDriveMeme(parsed);
          setDraftMemeUrl(parsed.viewUrl);
          setActiveTab('cms');
        }
        window.sessionStorage.removeItem('gyaan_studio_selected_drive_meme');
      }
    } catch {
      // Ignore storage parsing errors
    }
  }, []);

  // Live Google Drive meme search inside CMS tab
  useEffect(() => {
    if (activeTab !== 'cms') return;
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      setDrivePickerLoading(true);
      try {
        const params = new URLSearchParams({
          q: drivePickerQuery.trim(),
          page: '1',
          limit: '8',
        });
        const res = await fetch(`/api/drive-memes?${params.toString()}`);
        const data = await res.json();
        if (!cancelled && res.ok && Array.isArray(data.items)) {
          setDrivePickerResults(data.items as DriveMemeItem[]);
        }
      } catch {
        // Silently keep existing list if offline
      } finally {
        if (!cancelled) setDrivePickerLoading(false);
      }
    }, 220);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [activeTab, drivePickerQuery]);

  const handleCreateDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    setDraftErrors([]);
    setDraftSaved(false);
    const res = await createEditorialDraft({
      title: draftTitle,
      department: draftDept,
      language: draftLang,
      summary: draftSummary,
      body: draftBody,
      memeSourceUrl: draftMemeUrl || undefined,
    });
    if (!res.ok) {
      setDraftErrors(res.errors ?? ['Invalid draft fields.']);
    } else {
      setDraftTitle('');
      setDraftSummary('');
      setDraftBody('');
      setDraftMemeUrl('');
      setDraftSaved(true);
      setTimeout(() => setDraftSaved(false), 3000);
    }
  };

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      {/* Electric Cyan + Deep Blue Workbench Banner */}
      <header className="bg-[#2128B4] text-[#FAF7F0] border-2 border-[#111618] zine-shadow overflow-hidden">
        <GraphicPatternBand
          pattern="globe-loops"
          primaryHex="#2128B4"
          secondaryHex="#00D6F0"
          className="w-full h-12 border-b-2 border-[#00D6F0]/40"
        />
        <div className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#00D6F0] mb-2">
              {aiEnabled
                ? 'EDITORIAL STUDIO · VISUALS, HIGH THINKING & CMS DESK'
                : 'EDITORIAL STUDIO · LAYERED VECTOR DIAGRAMS & CMS DESK'}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#FAF7F0]">
              The GYAAN.exe Workbench
            </h1>
            <p className="mt-3 text-base text-[#D8DCFA] leading-relaxed">
              {aiEnabled
                ? 'Inspect and remix layered editorial SVG explainers using our multi-colour Gen-Z swatches, run deep analytical inquiries, and draft essays with curated Google Drive memes.'
                : 'Inspect, recolor, reorder, and export layered editorial SVG explainers using our multi-colour Gen-Z swatches, and draft multilingual essays paired with curated Google Drive memes.'}
            </p>
          </div>

          <div className="text-xs font-mono text-[#C3C9F7]">
            {user ? `Signed in as ${user.displayName || user.email} · Firestore sync active` : 'Local browser mode · Sign in with Google for cloud sync'}
          </div>
        </div>
      </header>

      {/* Studio Tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Editorial studio tools">
        {[
          { id: 'svg', label: 'Editable Layered SVG Studio', icon: Layers, hex: '#00D6F0' },
          ...(aiEnabled
            ? [{ id: 'thinking', label: 'Deep Inquiry (High Thinking)', icon: Brain, hex: '#C69CE3' }]
            : []),
          { id: 'cms', label: 'Editorial CMS Desk', icon: FileText, hex: '#C6F963' },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id as StudioTab)}
              style={active ? { backgroundColor: tab.hex, color: '#111618' } : undefined}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-display font-bold border-2 transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'border-[#111618] zine-shadow-sm'
                  : 'bg-white dark:bg-[#171A20] text-[#2A3036] dark:text-[#C5CBD2] border-[#111618]/20 dark:border-[#F6F3EB]/18 hover:border-[#111618] dark:hover:border-[#00D6F0]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: EDITABLE LAYERED SVG STUDIO */}
      {activeTab === 'svg' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className={`${aiEnabled ? 'lg:col-span-5' : 'lg:col-span-12'} bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/18 p-5 space-y-3`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[11px] font-semibold text-[#525960] dark:text-[#A1A6AF]">
                  CURATED EDITABLE EDITORIAL DIAGRAMS
                </p>
                {svgSavedBanner && !aiEnabled && (
                  <p role="status" className="text-xs font-mono text-[#1D4B41] dark:text-[#C6F963] flex items-center gap-1.5">
                    <Check className="w-4 h-4" />
                    <span>{svgSavedBanner}</span>
                  </p>
                )}
              </div>
              <div className={aiEnabled ? 'space-y-2' : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5'}>
                {CURATED_DIAGRAMS.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => {
                      setSvgTitle(tpl.title);
                      setSvgTopic(tpl.topic);
                      setSvgMarkup(sanitizeSvg(tpl.svgMarkup));
                      setSvgError(null);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 border-2 text-xs transition-colors ${
                      svgTitle === tpl.title
                        ? 'border-[#111618] dark:border-[#00D6F0] bg-[#E5F9FC] dark:bg-[#2128B4]/30'
                        : 'border-[#111618]/14 dark:border-[#F6F3EB]/14 hover:border-[#111618] dark:hover:border-[#00D6F0]'
                    }`}
                  >
                    <span className="font-display font-bold text-[#111618] dark:text-[#F6F3EB] block">
                      {tpl.title}
                    </span>
                    <span className="text-[#525960] dark:text-[#A1A6AF]">{tpl.department}</span>
                  </button>
                ))}
              </div>
            </div>

            {aiEnabled && (
              <form
                onSubmit={handleGenerateLayeredSvg}
                className="lg:col-span-7 bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/18 p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="font-semibold text-[#2128B4] dark:text-[#00D6F0]">
                      NANO BANANA 3 · LAYERED SVG GENERATOR (v1beta)
                    </span>
                    <span className="text-[#525960] dark:text-[#A1A6AF]">DOMPurify Sanitized</span>
                  </div>
                  <label htmlFor="svg-prompt" className="block text-xs text-[#373E45] dark:text-[#C5CBD2]">
                    Generate a fresh editable multi-layer infographic SVG (toggleable &lt;g&gt; groups &amp; live &lt;text&gt; labels):
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      id="svg-prompt"
                      type="text"
                      value={svgPrompt}
                      onChange={(e) => setSvgPrompt(e.target.value)}
                      placeholder="e.g., How the Overton Window shifts across Indian public policy debates"
                      className="flex-1 px-3.5 py-2.5 text-sm bg-[#FAF7F0] dark:bg-[#101216] border-2 border-[#111618]/25 dark:border-[#F6F3EB]/20 text-[#111618] dark:text-[#F6F3EB]"
                    />
                    <button
                      type="submit"
                      disabled={svgGenerating}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#00D6F0] text-[#111618] border-2 border-[#111618] text-xs font-display font-bold whitespace-nowrap shrink-0 disabled:opacity-60 hover:bg-[#E9E900] transition-colors"
                    >
                      {svgGenerating ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Generating layers…</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" />
                          <span>Generate Layered SVG</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {svgError && (
                  <p role="alert" className="text-xs font-mono text-[#B91C1C] dark:text-[#FCA5A5] bg-[#B91C1C]/10 p-3">
                    {svgError}
                  </p>
                )}
                {svgSavedBanner && (
                  <p role="status" className="text-xs font-mono text-[#1D4B41] dark:text-[#C6F963] flex items-center gap-1.5">
                    <Check className="w-4 h-4" />
                    <span>{svgSavedBanner}</span>
                  </p>
                )}
              </form>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/18 zine-shadow-sm">
              <div className="px-5 py-3.5 border-b border-[#111618]/14 dark:border-[#F6F3EB]/14 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-serif text-xl text-[#111618] dark:text-[#F6F3EB]">{svgTitle}</h2>
                  <p className="text-xs font-mono text-[#525960] dark:text-[#A1A6AF]">{svgTopic}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="group"
                    aria-label="Canvas perspective mode"
                    className="inline-flex border-2 border-[#111618] dark:border-[#F6F3EB]/25 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setSvgViewMode('2d')}
                      className={`px-2.5 py-1.5 text-[11px] font-mono font-bold transition-colors ${
                        svgViewMode === '2d'
                          ? 'bg-[#E9E900] text-[#111618]'
                          : 'bg-white dark:bg-[#101216] text-[#111618] dark:text-[#F6F3EB]'
                      }`}
                    >
                      2D Canvas
                    </button>
                    <button
                      type="button"
                      onClick={() => setSvgViewMode('3d')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-mono font-bold border-l border-[#111618]/25 transition-colors ${
                        svgViewMode === '3d'
                          ? 'bg-[#00D6F0] text-[#111618]'
                          : 'bg-white dark:bg-[#101216] text-[#111618] dark:text-[#F6F3EB]'
                      }`}
                    >
                      <Box className="w-3 h-3" />
                      <span>3D Layers</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleSaveSvg()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 border-2 border-[#111618]/25 dark:border-[#F6F3EB]/25 text-xs font-display font-bold hover:border-[#111618] dark:hover:border-[#E9E900]"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportSvg}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#111618] text-[#E9E900] dark:bg-[#E9E900] dark:text-[#111618] text-xs font-display font-bold hover:opacity-90"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export .svg</span>
                  </button>
                </div>
              </div>

              {svgViewMode === '3d' ? (
                <SvgExploded3DStage
                  svgMarkup={sanitizedPreview}
                  highlightedLayerIdx={highlightedLayerIdx}
                  onHighlightLayer={setHighlightedLayerIdx}
                />
              ) : (
                <div
                  data-testid="editable-svg-canvas"
                  className="p-4 sm:p-6 bg-[#F2ECE0] dark:bg-[#101216] flex items-center justify-center overflow-x-auto [&_svg]:w-full [&_svg]:h-auto [&_svg]:max-h-[480px]"
                  dangerouslySetInnerHTML={{ __html: sanitizedPreview }}
                />
              )}
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/18 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-[#111618] dark:text-[#F6F3EB]">
                    VECTOR &lt;g&gt; LAYERS ({layers.length})
                  </h3>
                  <span className="text-[11px] font-mono text-[#525960] dark:text-[#A1A6AF]">Toggle · Reorder · Restyle</span>
                </div>

                <div className="space-y-2.5">
                  {layers.map((layer, idx) => (
                    <div
                      key={`${layer.id}-${idx}`}
                      onMouseEnter={() => setHighlightedLayerIdx(idx)}
                      onMouseLeave={() => setHighlightedLayerIdx(null)}
                      className={`p-3 border transition-colors space-y-2.5 ${
                        highlightedLayerIdx === idx
                          ? 'bg-[#E5F9FC] dark:bg-[#2128B4]/30 border-[#111618] dark:border-[#00D6F0]'
                          : 'bg-[#FAF7F0] dark:bg-[#101216] border-[#111618]/18 dark:border-[#F6F3EB]/14'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-display font-bold text-[#111618] dark:text-[#F6F3EB] capitalize truncate">
                          {idx + 1}. {layer.label}
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleToggleLayer(idx)}
                            aria-label={`${layer.visible ? 'Hide' : 'Show'} layer ${layer.label}`}
                            className="p-1.5 border border-[#111618]/20 dark:border-[#F6F3EB]/20 text-[#111618] dark:text-[#F6F3EB]"
                          >
                            {layer.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5 opacity-50" />}
                          </button>
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => handleReorderLayer(idx, 'up')}
                            aria-label={`Move layer ${layer.label} backward`}
                            className="p-1.5 border border-[#111618]/20 dark:border-[#F6F3EB]/20 disabled:opacity-30"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === layers.length - 1}
                            onClick={() => handleReorderLayer(idx, 'down')}
                            aria-label={`Move layer ${layer.label} forward`}
                            className="p-1.5 border border-[#111618]/20 dark:border-[#F6F3EB]/20 disabled:opacity-30"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-mono text-[#525960] dark:text-[#A1A6AF] mr-1">FILL:</span>
                        {EDITORIAL_SWATCHES.map((swatch) => (
                          <button
                            key={swatch.hex}
                            type="button"
                            onClick={() => handleRecolorLayer(idx, swatch.hex)}
                            aria-label={`Restyle ${layer.label} to ${swatch.label}`}
                            title={swatch.label}
                            className="w-6 h-6 sm:w-5 sm:h-5 border border-[#111618]/40 dark:border-[#F6F3EB]/40 transition-transform hover:scale-110"
                            style={{ backgroundColor: swatch.hex }}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/18 p-5 space-y-3">
                <h3 className="font-mono text-xs font-semibold tracking-wider text-[#111618] dark:text-[#F6F3EB]">
                  LIVE &lt;text&gt; COPY EDITOR ({texts.length})
                </h3>
                <div className="max-h-64 overflow-y-auto space-y-2 pr-1">
                  {texts.map((node) => (
                    <div key={node.index}>
                      <label htmlFor={`svg-text-${node.index}`} className="sr-only">
                        SVG Text label {node.index + 1}
                      </label>
                      <input
                        id={`svg-text-${node.index}`}
                        type="text"
                        value={node.text}
                        onChange={(e) => handleUpdateText(node.index, e.target.value)}
                        className="w-full px-3 py-1.5 text-xs bg-[#FAF7F0] dark:bg-[#101216] border border-[#111618]/20 dark:border-[#F6F3EB]/20 text-[#111618] dark:text-[#F6F3EB]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {svgProjects.length > 0 && (
                <div className="bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/18 p-5 space-y-3">
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-[#525960] dark:text-[#A1A6AF]">
                    SAVED DIAGRAMS ({svgProjects.length})
                  </h3>
                  <div className="space-y-2">
                    {svgProjects.map((proj) => (
                      <div
                        key={proj.id}
                        className="flex items-center justify-between gap-2 text-xs p-2.5 bg-[#FAF7F0] dark:bg-[#101216] border border-[#111618]/14 dark:border-[#F6F3EB]/14"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setSvgTitle(proj.title);
                            setSvgTopic(proj.topic);
                            setSvgMarkup(sanitizeSvg(proj.svgMarkup));
                          }}
                          className="text-left font-display font-semibold hover:text-[#2128B4] dark:hover:text-[#00D6F0] truncate"
                        >
                          {proj.title}
                        </button>
                        <button
                          type="button"
                          onClick={() => void deleteSvgProject(proj.id)}
                          aria-label={`Delete saved diagram ${proj.title}`}
                          className="text-[#525960] dark:text-[#A1A6AF] hover:text-[#B91C1C] dark:hover:text-[#FCA5A5] p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: HIGH-THINKING RESEARCH DESK */}
      {activeTab === 'thinking' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#F4ECFA] dark:bg-[#26165C]/45 border-2 border-[#111618] dark:border-[#C69CE3]/35 p-6 space-y-3">
              <p className="font-mono text-xs font-bold text-[#47259B] dark:text-[#C69CE3]">
                GEMINI 4 CARBON · THINKING LEVEL HIGH
              </p>
              <h2 className="font-serif text-3xl text-[#111618] dark:text-[#F6F3EB]">
                Deep Research Inquiry
              </h2>
              <p className="text-sm leading-relaxed text-[#373E45] dark:text-[#D9D0EA]">
                Bring your hardest political, philosophical, economic, or psychological question. Responses separate established facts, scholarly theories, and Indian/global context.
              </p>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-xs text-[#525960] dark:text-[#A1A6AF]">
                SUGGESTED COMPLEX INQUIRIES
              </p>
              {[
                'Compare India’s Basic Structure doctrine with US judicial review—where do their limits diverge?',
                'Why do first-past-the-post systems still produce strong regional parties in India unlike the US?',
                'How does Goodhart’s Law explain coaching-culture distortions in competitive exams?',
              ].map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => {
                    setThinkPrompt(prompt);
                    void runDeepThink(prompt);
                  }}
                  className="w-full text-left p-4 bg-white dark:bg-[#171A20] border-2 border-[#111618]/18 dark:border-[#F6F3EB]/16 hover:border-[#47259B] dark:hover:border-[#C69CE3] text-xs leading-relaxed text-[#111618] dark:text-[#F6F3EB]"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/18 zine-shadow-sm p-6 sm:p-8 space-y-5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void runDeepThink();
              }}
              className="space-y-4"
            >
              <label htmlFor="studio-deep-prompt" className="block font-mono text-xs text-[#525960] dark:text-[#A1A6AF]">
                YOUR QUESTION
              </label>
              <textarea
                id="studio-deep-prompt"
                rows={4}
                value={thinkPrompt}
                onChange={(e) => setThinkPrompt(e.target.value)}
                placeholder="Ask a multi-layered question about Indian federalism, game theory, cognitive bias, or technology policy…"
                className="w-full p-4 text-sm bg-[#FAF7F0] dark:bg-[#101216] border-2 border-[#111618]/25 dark:border-[#F6F3EB]/20 text-[#111618] dark:text-[#F6F3EB]"
              />
              <button
                type="submit"
                disabled={thinkLoading}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#26165C] text-[#C69CE3] dark:bg-[#C69CE3] dark:text-[#111618] border-2 border-[#111618] text-xs font-display font-bold disabled:opacity-60"
              >
                {thinkLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Running high-thinking synthesis…</span>
                  </>
                ) : (
                  <>
                    <Brain className="w-4 h-4" />
                    <span>Submit to Deep Research Desk</span>
                  </>
                )}
              </button>
            </form>

            {thinkError && (
              <p role="alert" className="text-xs font-mono text-[#B91C1C] dark:text-[#FCA5A5] bg-[#B91C1C]/10 p-4">
                {thinkError}
              </p>
            )}

            {thinkResult && (
              <div className="pt-5 border-t border-[#111618]/14 dark:border-[#F6F3EB]/14 whitespace-pre-line text-sm leading-relaxed text-[#111618] dark:text-[#F6F3EB]">
                {thinkResult}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: EDITORIAL CMS & MEME ATTRIBUTION DESK */}
      {activeTab === 'cms' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleCreateDraft}
            className="lg:col-span-6 bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/18 zine-shadow-sm p-6 sm:p-8 space-y-4"
          >
            <div>
              <p className="font-mono text-xs font-bold text-[#1D4B41] dark:text-[#C6F963] mb-1">
                ARTICLE &amp; MEME ATTRIBUTION CMS
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#111618] dark:text-[#F6F3EB]">
                Draft a New Editorial Piece
              </h2>
            </div>

            <div>
              <label htmlFor="cms-title" className="block text-xs font-mono text-[#525960] dark:text-[#A1A6AF] mb-1">
                Headline *
              </label>
              <input
                id="cms-title"
                type="text"
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                placeholder="e.g., Why Indian municipal elections rarely make prime-time news"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] dark:bg-[#101216] border-2 border-[#111618]/20 dark:border-[#F6F3EB]/20 text-[#111618] dark:text-[#F6F3EB]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="cms-dept" className="block text-xs font-mono text-[#525960] dark:text-[#A1A6AF] mb-1">
                  Department
                </label>
                <select
                  id="cms-dept"
                  value={draftDept}
                  onChange={(e) => setDraftDept(e.target.value as DepartmentSlug)}
                  className="w-full px-3 py-2.5 text-sm bg-[#FAF7F0] dark:bg-[#101216] border-2 border-[#111618]/20 dark:border-[#F6F3EB]/20 text-[#111618] dark:text-[#F6F3EB]"
                >
                  {DEPARTMENTS.map((d) => (
                    <option key={d.slug} value={d.slug}>
                      {d.exeTitle}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="cms-lang" className="block text-xs font-mono text-[#525960] dark:text-[#A1A6AF] mb-1">
                  Editorial Language
                </label>
                <select
                  id="cms-lang"
                  value={draftLang}
                  onChange={(e) => setDraftLang(e.target.value as LanguageCode)}
                  className="w-full px-3 py-2.5 text-sm bg-[#FAF7F0] dark:bg-[#101216] border-2 border-[#111618]/20 dark:border-[#F6F3EB]/20 text-[#111618] dark:text-[#F6F3EB]"
                >
                  {SUPPORTED_LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.name} ({l.nativeName})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="cms-summary" className="block text-xs font-mono text-[#525960] dark:text-[#A1A6AF] mb-1">
                Deck Summary *
              </label>
              <textarea
                id="cms-summary"
                rows={2}
                value={draftSummary}
                onChange={(e) => setDraftSummary(e.target.value)}
                placeholder="One-sentence intellectual hook explaining why this matters."
                className="w-full px-3.5 py-2 text-sm bg-[#FAF7F0] dark:bg-[#101216] border-2 border-[#111618]/20 dark:border-[#F6F3EB]/20 text-[#111618] dark:text-[#F6F3EB]"
              />
            </div>

            <div>
              <label htmlFor="cms-body" className="block text-xs font-mono text-[#525960] dark:text-[#A1A6AF] mb-1">
                Article Body *
              </label>
              <textarea
                id="cms-body"
                rows={5}
                value={draftBody}
                onChange={(e) => setDraftBody(e.target.value)}
                placeholder="Write the topic introduction, everyday situation, and core research explanation…"
                className="w-full px-3.5 py-2 text-sm bg-[#FAF7F0] dark:bg-[#101216] border-2 border-[#111618]/20 dark:border-[#F6F3EB]/20 text-[#111618] dark:text-[#F6F3EB]"
              />
            </div>

            <div className="space-y-3 p-4 bg-[#FDEBFB] dark:bg-[#1A1328] border-2 border-[#111618]/25 dark:border-[#F46CE8]/30">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="cms-meme-select" className="block text-xs font-mono font-bold text-[#6422C9] dark:text-[#F46CE8]">
                  Weave in a Curated Drive Meme *
                </label>
                <a
                  href={MEME_DRIVE_FOLDER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-mono text-[#2128B4] dark:text-[#00D6F0] hover:underline"
                >
                  <span>Drive Folder</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <select
                id="cms-meme-select"
                value={draftMemeId}
                onChange={(e) => {
                  const nextId = e.target.value;
                  setDraftMemeId(nextId);
                  setSelectedDriveMeme(null);
                  const picked = getMemeById(nextId);
                  if (picked) setDraftMemeUrl(picked.imageSourceUrl || picked.referenceUrl);
                }}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-[#171A20] border border-[#111618]/25 dark:border-[#F6F3EB]/20 text-[#111618] dark:text-[#F6F3EB]"
              >
                {AUTHENTIC_MEMES.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} — {m.connectedConcept}
                  </option>
                ))}
              </select>

              {/* Live Search Picker from the connected Google Drive Meme Folder */}
              <div className="space-y-2 pt-1">
                <div className="relative">
                  <label htmlFor="cms-drive-search" className="sr-only">
                    Search Google Drive meme folder
                  </label>
                  <Search className="w-3.5 h-3.5 text-[#525960] dark:text-[#A1A6AF] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="cms-drive-search"
                    type="search"
                    value={drivePickerQuery}
                    onChange={(e) => setDrivePickerQuery(e.target.value)}
                    placeholder="Or search all 1,000+ memes live in Google Drive…"
                    className="w-full pl-8 pr-3 py-1.5 text-xs bg-white dark:bg-[#171A20] border border-[#111618]/25 dark:border-[#F6F3EB]/20 text-[#111618] dark:text-[#F6F3EB]"
                  />
                </div>
                {drivePickerLoading ? (
                  <p className="text-[11px] font-mono text-[#525960] dark:text-[#A1A6AF]">
                    Searching Google Drive meme folder…
                  </p>
                ) : (
                  drivePickerResults.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {drivePickerResults.map((item) => {
                        const isSelected = selectedDriveMeme?.id === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setSelectedDriveMeme(item);
                              setDraftMemeUrl(item.viewUrl);
                            }}
                            title={item.name}
                            className={`text-left bg-white dark:bg-[#171A20] border-2 overflow-hidden transition-colors ${
                              isSelected
                                ? 'border-[#6422C9] ring-2 ring-[#E9E900]'
                                : 'border-[#111618]/20 dark:border-[#F6F3EB]/18 hover:border-[#6422C9]'
                            }`}
                          >
                            <img
                              src={item.thumbUrl}
                              alt={item.name}
                              loading="lazy"
                              className="w-full h-14 object-cover bg-[#111618]"
                            />
                            <p className="px-1.5 py-1 text-[10px] font-mono text-[#111618] dark:text-[#F6F3EB] truncate">
                              {item.name}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  )
                )}
              </div>

              {(selectedDriveMeme || selectedDraftMeme?.imageUrl) && (
                <div className="flex items-center gap-3 pt-1">
                  <img
                    src={selectedDriveMeme ? selectedDriveMeme.thumbUrl : selectedDraftMeme?.imageUrl}
                    alt={selectedDriveMeme ? selectedDriveMeme.name : selectedDraftMeme?.imageAlt || selectedDraftMeme?.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-12 object-cover object-top border border-[#111618]/25 shrink-0 bg-[#111618]"
                  />
                  <div className="min-w-0 text-xs">
                    <p className="font-display font-bold text-[#111618] dark:text-[#F6F3EB] truncate">
                      {selectedDriveMeme ? selectedDriveMeme.name : selectedDraftMeme?.name}
                    </p>
                    <p className="text-[11px] font-mono text-[#525960] dark:text-[#A1A6AF] truncate">
                      {selectedDriveMeme ? 'Live Google Drive Meme Folder' : selectedDraftMeme?.imageLicense}
                    </p>
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="cms-meme" className="block text-xs font-mono text-[#525960] dark:text-[#A1A6AF] mb-1">
                  Verified Provenance URL (Google Drive file or Know Your Meme)
                </label>
                <input
                  id="cms-meme"
                  type="url"
                  value={draftMemeUrl}
                  onChange={(e) => setDraftMemeUrl(e.target.value)}
                  placeholder="https://drive.google.com/file/d/..."
                  className="w-full px-3.5 py-2 text-sm bg-white dark:bg-[#171A20] border border-[#111618]/25 dark:border-[#F6F3EB]/20 text-[#111618] dark:text-[#F6F3EB]"
                />
              </div>
            </div>

            {draftErrors.length > 0 && (
              <ul role="alert" className="text-xs font-mono text-[#B91C1C] dark:text-[#FCA5A5] bg-[#B91C1C]/10 p-3 space-y-1">
                {draftErrors.map((err) => (
                  <li key={err}>• {err}</li>
                ))}
              </ul>
            )}

            {draftSaved && (
              <p role="status" className="text-xs font-mono font-semibold text-[#1D4B41] dark:text-[#C6F963]">
                Draft saved to editorial queue.
              </p>
            )}

            <button
              type="submit"
              className="px-6 py-3 bg-[#C6F963] text-[#111618] border-2 border-[#111618] text-xs font-display font-bold hover:bg-[#E9E900] transition-colors"
            >
              Save Editorial Draft
            </button>
          </form>

          <div className="lg:col-span-6 space-y-4">
            <div className="bg-white dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#F6F3EB]/18 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs font-semibold tracking-wider text-[#111618] dark:text-[#F6F3EB]">
                  EDITORIAL DRAFT QUEUE ({editorialDrafts.length})
                </h3>
                <span className="text-[11px] font-mono text-[#525960] dark:text-[#A1A6AF]">
                  Firestore-backed
                </span>
              </div>

              {editorialDrafts.length === 0 ? (
                <p className="text-sm text-[#525960] dark:text-[#A1A6AF] py-6">
                  No drafts yet. Create an essay draft on the left to test the editorial review pipeline.
                </p>
              ) : (
                <div className="space-y-3">
                  {editorialDrafts.map((draft) => (
                    <div
                      key={draft.id}
                      className="p-4 bg-[#FAF7F0] dark:bg-[#101216] border border-[#111618]/18 dark:border-[#F6F3EB]/14 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#525960] dark:text-[#A1A6AF]">
                        <span>
                          {draft.department.toUpperCase()}.exe · {draft.language.toUpperCase()} · STATUS:{' '}
                          <strong className="text-[#1D4B41] dark:text-[#C6F963]">
                            {draft.status.toUpperCase()}
                          </strong>
                        </span>
                        <button
                          type="button"
                          onClick={() => void deleteEditorialDraft(draft.id)}
                          aria-label={`Delete draft ${draft.title}`}
                          className="hover:text-[#B91C1C] dark:hover:text-[#FCA5A5]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="font-serif text-lg text-[#111618] dark:text-[#F6F3EB]">
                        {draft.title}
                      </p>
                      <p className="text-xs text-[#373E45] dark:text-[#C5CBD2]">{draft.summary}</p>
                      {draft.memeSourceUrl && (
                        <p className="text-[11px] font-mono text-[#6422C9] dark:text-[#F46CE8] truncate">
                          Meme source: {draft.memeSourceUrl}
                        </p>
                      )}
                      {draft.status === 'draft' && (
                        <button
                          type="button"
                          onClick={() => void updateDraftStatus(draft.id, 'in_review')}
                          className="mt-2 px-3 py-1.5 border border-[#111618]/30 dark:border-[#F6F3EB]/25 text-[11px] font-display font-bold hover:bg-[#E9E900] hover:text-[#111618]"
                        >
                          Submit for Editorial Review
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
