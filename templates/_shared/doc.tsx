/**
 * What every Unclaimed template shares: the fields (the event, the labels searched, each repo with how many issues
 * carry the label and which are still free) and a sprint-board look: Rubik, Fira Code for repo names and issue
 * numbers, cyan for what's free, grey for what's taken.
 */
import { defineTheme, prop } from "@hyper-elements/react";
import sample from "./example.ts";

export const fields = {
  event: prop.text({ label: "Event", required: true, maxLength: 70 }),
  when: prop.text({ label: "When", maxLength: 60 }),
  where: prop.text({ label: "Where", maxLength: 80 }),
  host: prop.text({ label: "Host", maxLength: 60 }),
  note: prop.text({ label: "Note", maxLength: 300 }),
  labels: prop.text({ label: "Labels searched", required: true, maxLength: 120 }),
  checked: prop.text({ label: "Checked at", required: true, maxLength: 40 }),
  date: prop.date({ label: "Checked on", required: true }),
  totals: prop.object(
    {
      repos: prop.number({ label: "Repos", required: true, min: 0, integer: true }),
      labelled: prop.number({ label: "Issues with the labels", required: true, min: 0, integer: true }),
      free: prop.number({ label: "Unclaimed", required: true, min: 0, integer: true }),
    },
    { label: "Totals", required: true },
  ),
  repos: prop.list(
    prop.object(
      {
        name: prop.text({ label: "Repo", required: true, maxLength: 100 }),
        description: prop.text({ label: "About", maxLength: 160 }),
        language: prop.text({ label: "Language", maxLength: 30 }),
        stars: prop.number({ label: "Stars", min: 0, integer: true }),
        url: prop.link({ label: "Repo page", required: true }),
        contributing: prop.link({ label: "Contributing guide" }),
        labelled: prop.number({ label: "With the labels", required: true, min: 0, integer: true }),
        free: prop.number({ label: "Unclaimed", required: true, min: 0, integer: true }),
        issues: prop.list(
          prop.object(
            {
              number: prop.number({ label: "Issue", required: true, min: 1, integer: true }),
              title: prop.text({ label: "Title", required: true, maxLength: 140 }),
              url: prop.link({ label: "Issue page", required: true }),
              labels: prop.list(prop.text({ label: "Label", maxLength: 30 }), { label: "Labels", max: 4 }),
              comments: prop.number({ label: "Comments", required: true, min: 0, integer: true }),
              age: prop.text({ label: "Open for", maxLength: 20 }),
            },
            { label: "Issue" },
          ),
          { label: "Unclaimed issues", max: 8 },
        ),
      },
      { label: "Repo" },
    ),
    { label: "Repos", min: 1, max: 6 },
  ),
};

export type Issue = { number: number; title: string; url: string; labels: string[]; comments: number; age: string };
export type Repo = { name: string; description?: string; language?: string; stars?: number; url: string; contributing?: string; labelled: number; free: number; issues: Issue[] };
export type Values = { event: string; when?: string; where?: string; host?: string; note?: string; labels: string; checked: string; date: string; totals: { repos: number; labelled: number; free: number }; repos: Repo[] };

/** The sample: a made-up sprint night on four real repos. */
export const example = sample as unknown as Values;

/* ---------- look ---------- */

export const INK = "#111827";
export const INK2 = "#374151";
export const MUTED = "#5B6472";
export const LINE = "#E5E7EB";
export const WASH = "#F4F6F8";
export const PAPER = "#FFFFFF";
export const CYAN = "#0E7490";
export const ICE = "#CFFAFE";
export const TAKEN = "#D1D5DB";

export const SANS = "Rubik, 'Helvetica Neue', Arial, sans-serif";
export const MONO = "'Fira Code', Menlo, monospace";

export const FONT_FILES = [
  { family: "Rubik", src: "../fonts/Rubik-400.ttf", weight: 400 },
  { family: "Rubik", src: "../fonts/Rubik-500.ttf", weight: 500 },
  { family: "Rubik", src: "../fonts/Rubik-700.ttf", weight: 700 },
  { family: "Fira Code", src: "../fonts/FiraCode-500.ttf", weight: 500 },
];
// The email loads its fonts from a CDN (Fontsource, OFL); clients that block web fonts fall back to Arial and Menlo.
const CDN = "https://cdn.jsdelivr.net/npm/@fontsource";
export const FONT_URLS = [
  { family: "Rubik", src: `${CDN}/rubik@5.3.0/files/rubik-latin-400-normal.woff2`, weight: 400 },
  { family: "Rubik", src: `${CDN}/rubik@5.3.0/files/rubik-latin-700-normal.woff2`, weight: 700 },
];

export const theme = defineTheme({
  colors: { background: WASH, foreground: INK, primary: CYAN, primaryForeground: PAPER, muted: MUTED, border: LINE, paper: PAPER },
  fonts: { body: SANS, heading: SANS },
  fontSizes: { body: 16 },
  lineHeights: { body: 1.5 },
  elements: { Heading: { fontWeight: 700, letterSpacing: -0.3, lineHeight: 1.2, by: { level: { 1: { fontSize: 27, mobile: { fontSize: 23 } }, 2: { fontSize: 19 } } } } },
  styles: {
    label: { fontFamily: SANS, fontWeight: 500, fontSize: 12, letterSpacing: 1, textTransform: "uppercase", color: MUTED },
    card: { backgroundColor: PAPER, padding: 26, gap: 16, border: `1px solid ${LINE}` },
  },
});

export const compact = (n: number) => (n >= 1e4 ? `${Math.round(n / 1e3)}k` : n >= 1e3 ? `${(n / 1e3).toFixed(1).replace(/\.0$/, "")}k` : String(n));
