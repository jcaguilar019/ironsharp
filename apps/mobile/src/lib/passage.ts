/**
 * Turning a day's passage reference ("Romans 8", "Matthew 6:5–13",
 * "Psalm 46:10") into the book, chapter and verse range the Bible text is
 * stored under. Shared by the reader and Commute Mode so they always show and
 * read the same verses.
 */

const BOOK_ALIASES: Record<string, string> = {
  Psalm: "Psalms",
  "Song of Songs": "Song of Solomon",
  "Song of Sol": "Song of Solomon",
};

export function parsePassageRef(ref: string): { book: string; chapter: number } | null {
  const match = ref.match(/^(.+?)\s+(\d+)(?:[:.]|$)/);
  if (!match) return null;
  const raw = match[1]!;
  return { book: BOOK_ALIASES[raw] ?? raw, chapter: Number(match[2]) };
}

/** "Matthew 6:5–13" → { from: 5, to: 13 }; a whole chapter → null. */
export function parseVerseRange(ref: string): { from: number; to: number } | null {
  const match = ref.match(/:(.+)$/);
  if (!match) return null;
  const range = match[1]!.trim().replace(/[–—]/g, "-");
  const [fromStr, toStr] = range.split("-");
  const from = parseInt(fromStr ?? "");
  const to = parseInt(toStr ?? fromStr ?? "");
  if (isNaN(from)) return null;
  return { from, to: isNaN(to) ? from : to };
}

/** The verses a reference covers, out of the whole chapter's verses. */
export function versesFor(ref: string, chapterVerses: string[]): string[] {
  const range = parseVerseRange(ref);
  return range ? chapterVerses.slice(range.from - 1, range.to) : chapterVerses;
}

/**
 * Scripture as it should be heard: plain sentences, without the paragraph
 * marks and bracketed notes some printings carry.
 */
export function versesForListening(verses: string[]): string {
  return verses
    .map((v) => v.replace(/[¶]/g, "").replace(/\[[^\]]*\]/g, "").replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .join(" ");
}
