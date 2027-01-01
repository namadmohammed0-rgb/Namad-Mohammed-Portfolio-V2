/** Pure page-sizing and pagination maths. All lengths are CSS pixels unless noted. */

export type Interval = { top: number; bottom: number };

export const A4_MM = { width: 210, height: 297 };
export const PX_PER_MM = 96 / 25.4;
const EPS = 1;

export function pageLayout(contentWidth: number, contentHeight: number) {
  const orientation = contentWidth > contentHeight ? "landscape" : "portrait";
  const width = orientation === "portrait" ? A4_MM.width : A4_MM.height;
  const height = orientation === "portrait" ? A4_MM.height : A4_MM.width;
  // Shrink content that is wider than the paper, but never enlarge it.
  const scale = Math.min(1, (width * PX_PER_MM) / contentWidth);
  return {
    orientation: orientation as "portrait" | "landscape",
    width, // mm
    height, // mm
    scale,
    /** How much of the content fits on one page. */
    pageHeight: (height * PX_PER_MM) / scale,
  };
}

/**
 * Splits [0, total] into page slices that touch exactly. A cut that would pass
 * through an item moves up to the top of that item. Items taller than a page
 * are ignored here, so they are split between their own lines instead.
 * Slices containing no items are dropped, so no blank pages are produced.
 */
export function paginate(
  total: number,
  pageHeight: number,
  items: Interval[]
): Interval[] {
  if (!(total > 0) || !(pageHeight > 0)) return [];
  const keep = items.filter(i => i.bottom - i.top <= pageHeight + EPS);
  const pages: Interval[] = [];
  let start = 0;
  while (total - start > EPS) {
    let cut = Math.min(start + pageHeight, total);
    for (;;) {
      const crossing = keep.filter(
        i => i.top > start + EPS && i.top < cut - EPS && i.bottom > cut + EPS
      );
      if (!crossing.length) break;
      cut = Math.min(...crossing.map(i => i.top));
    }
    pages.push({ top: start, bottom: cut });
    start = cut;
  }
  return pages.filter(
    page =>
      !items.length ||
      items.some(i => i.bottom > page.top + EPS && i.top < page.bottom - EPS)
  );
}
