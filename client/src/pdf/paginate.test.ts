import { describe, expect, it } from "vitest";
import { pageLayout, paginate, PX_PER_MM } from "./paginate";

const A4H = 297 * PX_PER_MM;

describe("pageLayout", () => {
  it("uses A4 portrait at natural size for an A4 sheet", () => {
    const l = pageLayout(210 * PX_PER_MM, 3 * A4H);
    expect([l.orientation, l.width, l.height, l.scale]).toEqual([
      "portrait",
      210,
      297,
      1,
    ]);
  });
  it("uses landscape for wide content and shrinks it to fit", () => {
    const l = pageLayout(1600, 900);
    expect(l.orientation).toBe("landscape");
    expect(l.scale).toBeCloseTo((297 * PX_PER_MM) / 1600);
  });
  it("never enlarges narrow content", () => {
    expect(pageLayout(390, 5000).scale).toBe(1);
  });
});

describe("paginate", () => {
  it("returns no pages for empty content", () => {
    expect(paginate(0, 100, [])).toEqual([]);
  });
  it("gives one page per A4-sized sheet", () => {
    const sheets = [0, 1, 2].map(n => ({
      top: n * A4H,
      bottom: (n + 1) * A4H,
    }));
    expect(paginate(3 * A4H, A4H, sheets)).toHaveLength(3);
  });
  it("moves an item to the next page instead of cutting it", () => {
    expect(
      paginate(180, 100, [
        { top: 0, bottom: 80 },
        { top: 90, bottom: 120 },
      ])
    ).toEqual([
      { top: 0, bottom: 90 },
      { top: 90, bottom: 180 },
    ]);
  });
  it("splits an oversized item between its lines, without gaps or overlap", () => {
    const lines = Array.from({ length: 25 }, (_, n) => ({
      top: n * 12,
      bottom: n * 12 + 12,
    }));
    const pages = paginate(300, 100, [{ top: 0, bottom: 300 }, ...lines]);
    expect(pages.map(p => p.top)).toEqual([0, 96, 192, 288]);
    pages.slice(1).forEach((p, n) => expect(p.top).toBe(pages[n].bottom));
    expect(pages.at(-1)!.bottom).toBe(300);
  });
  it("drops trailing blank space", () => {
    expect(paginate(250, 100, [{ top: 10, bottom: 60 }])).toHaveLength(1);
  });
});
