import { pageLayout, paginate, PX_PER_MM, type Interval } from "./paginate";

/** Things that should not be cut in half when they fit on a page. */
const ITEMS =
  ".entry, .masthead, .impact > *, .resume-contact, .contact, .cta-row, .resume-qr, figure, li, p, img";
const HEADINGS = "h1, h2, h3";
const MAX_CANVAS_PIXELS = 16_000_000; // mobile Safari's canvas limit

export class EmptyContentError extends Error {}

/** Vertical extents of items and text lines, relative to the top of the stacked sheets. */
function measure(sheet: HTMLElement, offset: number): Interval[] {
  const origin = sheet.getBoundingClientRect().top - offset;
  const box = (r: DOMRect): Interval => ({
    top: r.top - origin,
    bottom: r.bottom - origin,
  });
  const found: Interval[] = [];

  sheet
    .querySelectorAll(ITEMS)
    .forEach(el => found.push(box(el.getBoundingClientRect())));

  // A heading stays with whatever follows it.
  sheet.querySelectorAll(HEADINGS).forEach(heading => {
    const next = heading.nextElementSibling;
    const first = next?.matches("ul") ? next.firstElementChild : next;
    const head = box(heading.getBoundingClientRect());
    found.push({
      top: head.top,
      bottom: first ? box(first.getBoundingClientRect()).bottom : head.bottom,
    });
  });

  const walker = document.createTreeWalker(sheet, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  while (walker.nextNode()) {
    if (!walker.currentNode.textContent?.trim()) continue;
    range.selectNodeContents(walker.currentNode);
    Array.from(range.getClientRects()).forEach(r => found.push(box(r)));
  }
  return found.filter(i => i.bottom > i.top);
}

/** Builds a PDF of the sheets as laid out on screen, without the action buttons. */
export async function exportPdf(sheets: HTMLElement[], filename: string) {
  sheets.forEach(sheet => sheet.classList.add("pdf-export"));
  try {
    await buildPdf(sheets, filename);
  } finally {
    sheets.forEach(sheet => sheet.classList.remove("pdf-export"));
  }
}

async function buildPdf(sheets: HTMLElement[], filename: string) {
  const visible = sheets.filter(
    s => s.offsetWidth > 0 && s.offsetHeight > 0 && s.innerText.trim()
  );
  if (!visible.length) throw new EmptyContentError("No content to export");

  // Loaded only when needed, so the page itself stays light.
  const [{ jsPDF }, { domToCanvas }] = await Promise.all([
    import("jspdf"),
    import("modern-screenshot"),
  ]);
  await document.fonts.ready;

  const width = Math.max(...visible.map(s => s.getBoundingClientRect().width));
  let total = 0;
  const parts = visible.map(element => {
    const { height } = element.getBoundingClientRect();
    const part = { element, top: total, height };
    total += height;
    return part;
  });

  const layout = pageLayout(width, total);
  const items = parts.flatMap(p => {
    const inner = measure(p.element, p.top);
    // A sheet that fits on one page is itself an item: one sheet, one page.
    if (p.height <= layout.pageHeight + 1)
      inner.push({ top: p.top, bottom: p.top + p.height });
    return inner;
  });
  const pages = paginate(total, layout.pageHeight, items);
  if (!pages.length) throw new EmptyContentError("No content to export");

  const captures: { canvas: HTMLCanvasElement; top: number; height: number }[] =
    [];
  const ratio = Math.min(
    2,
    ...parts.map(p => Math.sqrt(MAX_CANVAS_PIXELS / (width * p.height)))
  );
  for (const p of parts) {
    const canvas = await domToCanvas(p.element, {
      scale: ratio,
      backgroundColor: "#ffffff",
      style: { margin: "0", boxShadow: "none" },
    });
    captures.push({ canvas, top: p.top, height: p.height });
  }

  const pdf = new jsPDF({
    orientation: layout.orientation,
    unit: "mm",
    format: "a4",
    compress: true,
  });
  const mmPerPx = layout.scale / PX_PER_MM;
  const left = (layout.width - width * mmPerPx) / 2;

  pages.forEach((page, index) => {
    if (index) pdf.addPage("a4", layout.orientation);
    const slice = document.createElement("canvas");
    slice.width = Math.round(width * ratio);
    slice.height =
      Math.round(page.bottom * ratio) - Math.round(page.top * ratio);
    const context = slice.getContext("2d");
    if (!context) throw new Error("Canvas is not available");
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, slice.width, slice.height);
    for (const c of captures) {
      context.drawImage(
        c.canvas,
        0,
        Math.round(c.top * ratio) - Math.round(page.top * ratio)
      );
    }
    pdf.addImage(
      slice.toDataURL("image/png"),
      "PNG",
      left,
      0,
      width * mmPerPx,
      (page.bottom - page.top) * mmPerPx,
      undefined,
      "FAST"
    );

    // The page is an image, so put clickable areas back over web, email and phone links.
    for (const p of parts) {
      const origin = p.element.getBoundingClientRect();
      p.element.querySelectorAll("a[href]").forEach(a => {
        const href = (a as HTMLAnchorElement).href;
        if (!/^(https?|mailto|tel):/.test(href)) return;
        Array.from(a.getClientRects()).forEach(r => {
          const y = p.top + r.top - origin.top;
          if (y < page.top - 1 || y >= page.bottom - 1) return;
          pdf.link(
            left + (r.left - origin.left) * mmPerPx,
            (y - page.top) * mmPerPx,
            r.width * mmPerPx,
            r.height * mmPerPx,
            { url: href }
          );
        });
      });
    }
  });

  await pdf.save(filename, { returnPromise: true });
}
