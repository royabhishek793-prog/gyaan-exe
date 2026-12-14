export interface DriveMemeItem {
  id: string;
  name: string;
  fileName: string;
  viewUrl: string;
  thumbUrl: string;
  fullUrl: string;
}

export const DRIVE_MEME_FOLDER_ID = '1UXKquhbrh_aC48FeqY60TW6YXls9gAMD';
export const DRIVE_MEME_FOLDER_URL = `https://drive.google.com/drive/folders/${DRIVE_MEME_FOLDER_ID}`;

const IMAGE_EXT_RE = /\.(png|jpe?g|webp|gif)$/i;
const SAFE_DRIVE_ID_RE = /^[A-Za-z0-9_-]{15,64}$/;

export function isValidDriveFileId(id: string): boolean {
  return SAFE_DRIVE_ID_RE.test(id);
}

export function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_m, dec) => String.fromCharCode(Number(dec)))
    .trim();
}

export function cleanDriveMemeName(fileName: string): string {
  return fileName
    .trim()
    .replace(IMAGE_EXT_RE, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseDriveEmbeddedFolderHtml(html: string): DriveMemeItem[] {
  const re =
    /id="entry-([A-Za-z0-9_-]+)"[\s\S]*?<a[^>]*href="([^"]+)"[\s\S]*?<div class="flip-entry-title">([\s\S]*?)<\/div>/g;

  const seen = new Set<string>();
  const items: DriveMemeItem[] = [];
  let match: RegExpExecArray | null;

  while ((match = re.exec(html)) !== null) {
    const [, id, href, rawTitle] = match;
    if (!isValidDriveFileId(id) || seen.has(id)) continue;
    if (href.includes('/folders/')) continue;

    const fileName = decodeHtmlEntities(rawTitle);
    if (!IMAGE_EXT_RE.test(fileName)) continue;

    seen.add(id);
    items.push({
      id,
      name: cleanDriveMemeName(fileName),
      fileName,
      viewUrl: `https://drive.google.com/file/d/${id}/view`,
      thumbUrl: `/api/drive-meme-image/${id}?w=480`,
      fullUrl: `/api/drive-meme-image/${id}?w=1000`,
    });
  }

  return items;
}

export function queryDriveMemes(
  items: DriveMemeItem[],
  query: string,
  page: number,
  limit: number
): {
  items: DriveMemeItem[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
} {
  const safeLimit = Math.max(1, Math.min(60, Math.floor(limit) || 24));
  const safePage = Math.max(1, Math.floor(page) || 1);
  const terms = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  const filtered =
    terms.length === 0
      ? items
      : items.filter((item) => {
          const hay = `${item.name} ${item.fileName}`.toLowerCase();
          return terms.every((t) => hay.includes(t));
        });

  const start = (safePage - 1) * safeLimit;
  const sliced = filtered.slice(start, start + safeLimit);

  return {
    items: sliced,
    total: filtered.length,
    page: safePage,
    limit: safeLimit,
    hasMore: start + sliced.length < filtered.length,
  };
}
