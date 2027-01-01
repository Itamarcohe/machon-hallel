import type { CollectionEntry } from 'astro:content';

export function getArticleSlug(entry: CollectionEntry<'articles'>): string {
  const custom = entry.data.urlSlug?.trim();
  if (custom) {
    return custom
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-_]/g, '');
  }
  return entry.id.replace(/\.md$/, '');
}

export function getArticleTags(entry: CollectionEntry<'articles'>): string[] {
  const tagSet = new Set<string>(
    (entry.data.tags || [])
      .flatMap((t) => t.split('#'))
      .map((t) => t.trim().replace(/\s+/g, ' '))
      .filter(Boolean)
  );

  // בדיקת שורות תגיות בתקציר ובגוף הכתבה
  const sources = [entry.data.excerpt || '', entry.body || ''];

  for (const text of sources) {
    const lines = text.split('\n');
    for (const rawLine of lines) {
      const line = rawLine.trim();
      // מזהה שורה שמכילה האשטאגים (למשל: #הורות # כיתה א # ויסות רגשי)
      // מתעלם מכותרות Markdown רגילות כמו "## כותרת" או "# כותרת בודדת"
      const hashCount = (line.match(/#/g) || []).length;
      const isMarkdownHeading = /^#{1,6}\s+[^#]+$/.test(line);

      if (line.startsWith('#') && !isMarkdownHeading && hashCount >= 1) {
        const parts = line.split('#').map((p) => p.trim()).filter(Boolean);
        parts.forEach((p) => tagSet.add(p));
      }
    }
  }

  return Array.from(tagSet);
}

// מנקה שורת האשטאגים מהתקציר שמוצג בכרטיסייה כדי שיראה נקי
export function getCleanExcerpt(excerpt: string): string {
  return excerpt
    .split('\n')
    .filter((line) => {
      const trimmed = line.trim();
      const isMarkdownHeading = /^#{1,6}\s+[^#]+$/.test(trimmed);
      return !(trimmed.startsWith('#') && !isMarkdownHeading);
    })
    .join('\n')
    .trim();
}

export interface YouTubeEmbedInfo {
  videoId: string;
  embedUrl: string;
  isShort: boolean;
}

export function getYouTubeEmbedInfo(rawUrl?: string | null): YouTubeEmbedInfo | null {
  const input = rawUrl?.trim();
  if (!input) return null;

  const normalized = /^https?:\/\//i.test(input) ? input : `https://${input}`;
  let parsed: URL;
  try {
    parsed = new URL(normalized);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;

  const host = parsed.hostname.replace(/^(www\.|m\.)/i, '').toLowerCase();
  const isYouTubeHost =
    host === 'youtube.com' || host === 'youtube-nocookie.com' || host === 'youtu.be';
  if (!isYouTubeHost) return null;

  const path = parsed.pathname.replace(/\/+$/, '');
  let videoId = '';
  let isShort = false;

  if (host === 'youtu.be') {
    videoId = path.split('/').filter(Boolean)[0] || '';
  } else if (path === '/watch') {
    videoId = parsed.searchParams.get('v') || '';
  } else {
    const parts = path.split('/').filter(Boolean);
    if (parts[0] === 'shorts' && parts[1]) {
      videoId = parts[1];
      isShort = true;
    } else if ((parts[0] === 'embed' || parts[0] === 'live') && parts[1]) {
      videoId = parts[1];
    }
  }

  if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) return null;

  return {
    videoId,
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`,
    isShort,
  };
}

export function getArticleAuthor(date: Date): string {
  if (!Number.isNaN(date.getTime())) {
    // שימוש ב-UTC מונע סטייה של יום בגלל אזורי זמן בתאריך בפורמט YYYY-MM-DD
    const year = date.getUTCFullYear();
    const month = date.getUTCMonth() + 1; // 1 = ינואר, 4 = אפריל, 5 = מאי
    if (year < 2023 || (year === 2023 && month <= 4)) {
      return 'אלעד כהן, פסיכולוג';
    }
  }

  return 'אלעד כהן, פסיכולוג חינוכי מומחה';
}
