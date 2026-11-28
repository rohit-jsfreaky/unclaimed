/**
 * The handout: an A4 PDF for the tables at a contribution sprint. For each repo, what it is, its contributing guide,
 * how many issues carry the newcomer labels and how many are still unclaimed, then the unclaimed ones with their
 * labels, comments and age. Blocks go onto pages by estimated height, because a Document page doesn't flow by itself.
 */
import { Fragment, type ReactNode } from "react";
import { Column, Document, Link, PageBreak, PageFooter, PageNumber, Row, Text } from "@hyper-elements/react";
import { template } from "@hyper-elements/react/template";
import { CYAN, FONT_FILES, ICE, INK, INK2, LINE, MONO, MUTED, SANS, WASH, compact, example, fields, type Repo, type Values } from "./_shared/doc.tsx";

const W = 682;
const label = { fontFamily: SANS, fontWeight: 500, fontSize: 7.5, letterSpacing: 0.9, textTransform: "uppercase", color: MUTED } as const;
const lines = (s: string, per: number) => Math.max(1, Math.ceil(s.length / per));

function RepoHead({ r }: { r: Repo }) {
  return (
    <Column style={{ width: W, gap: 3, padding: [10, 0, 4], border: { top: `1.5px solid ${INK}` } }}>
      <Row style={{ width: W, alignItems: "end" }}>
        <Column>
          <Text style={{ fontFamily: MONO, fontWeight: 500, fontSize: 13 }}>
            <Link href={r.url} style={{ color: INK }}>{r.name}</Link>
          </Text>
        </Column>
        <Column style={{ width: 260 }}>
          <Text style={{ fontWeight: 700, fontSize: 10, color: r.free ? CYAN : MUTED, textAlign: "right" }}>{`${r.free} unclaimed of ${r.labelled} labelled`}</Text>
        </Column>
      </Row>
      <Text style={{ fontSize: 9, color: INK2 }}>{[r.description, r.language, r.stars !== undefined ? `${compact(r.stars)} stars` : undefined].filter(Boolean).join(" · ")}</Text>
      {r.contributing ? (
        <Text style={{ fontSize: 8.5, color: INK2 }}>
          {"Read first: "}
          <Link href={r.contributing} style={{ color: CYAN }}>{r.contributing.replace("https://github.com/", "github.com/")}</Link>
        </Text>
      ) : null}
      {!r.free ? <Text style={{ fontSize: 9, color: MUTED, padding: [4, 8], backgroundColor: WASH }}>{`Every labelled issue here is assigned or has a pull request. Ask the maintainers at the sprint for one.`}</Text> : null}
    </Column>
  );
}

export default template({
  id: "unclaimed.Handout",
  version: "1.0.0",
  label: "Sprint handout (PDF)",
  guidance: "Print one per table: the repos, their guides, and the issues nobody had claimed when it was made.",
  root: "Document",
  formats: { a4: { size: "A4", orientation: "portrait" } },
  fields,
  example,
  render(input) {
    const v = input as unknown as Values;
    const blocks: Array<[ReactNode, number]> = [];
    for (const r of v.repos) {
      blocks.push([<RepoHead key={`h${r.name}`} r={r} />, 50 + (r.contributing ? 12 : 0) + (r.free ? 0 : 22)]);
      for (const i of r.issues)
        blocks.push([
          <Row key={`${r.name}#${i.number}`} style={{ width: W, gap: 10, padding: [5, 0], border: { top: `0.75px solid ${LINE}` }, alignItems: "start" }}>
            <Column style={{ width: 12, height: 12, border: `1px solid ${INK}` }}>
              <Text style={{ fontSize: 1, color: "#FFFFFF" }}> </Text>
            </Column>
            <Text style={{ width: 52, fontFamily: MONO, fontWeight: 500, fontSize: 9, color: CYAN }}>{`#${i.number}`}</Text>
            <Column style={{ width: W - 12 - 52 - 110 - 30, gap: 2 }}>
              <Text style={{ fontSize: 9.5, color: INK }}>
                <Link href={i.url} style={{ color: INK }}>{i.title}</Link>
              </Text>
              {i.labels.length ? <Text style={{ fontSize: 7.5, color: MUTED }}>{i.labels.join(" · ")}</Text> : null}
            </Column>
            <Text style={{ width: 110, fontSize: 8, color: INK2, textAlign: "right" }}>{`${i.comments} comment${i.comments === 1 ? "" : "s"} · ${i.age}`}</Text>
          </Row>,
          14 + 13 * lines(i.title, 85) + (i.labels.length ? 10 : 0),
        ]);
    }
    const pages: ReactNode[][] = [[]];
    let room = v.note ? 640 : 680;
    for (const [node, h] of blocks) {
      if (h > room && pages.at(-1)!.length) {
        pages.push([]);
        room = 880;
      }
      pages.at(-1)!.push(node);
      room -= h;
    }
    return (
      <Document size="A4" margin={56} title={`${v.event}: unclaimed issues`} lang="en" fonts={FONT_FILES} style={{ fontFamily: SANS, fontSize: 10, color: INK, gap: 8 }}>
        <Row style={{ width: W, alignItems: "end", padding: [0, 0, 6], border: { bottom: `2px solid ${CYAN}` } }}>
          <Column>
            <Text style={{ ...label, color: CYAN }}>Unclaimed · contribution sprint</Text>
          </Column>
          <Column style={{ width: 320 }}>
            <Text style={{ ...label, textAlign: "right" }}>{`Checked ${v.checked}`}</Text>
          </Column>
        </Row>
        <Row style={{ width: W, gap: 16, alignItems: "end" }}>
          <Column style={{ gap: 3 }}>
            <Text style={{ fontWeight: 700, fontSize: 24, lineHeight: 1.15 }}>{v.event}</Text>
            <Text style={{ fontSize: 10, color: INK2 }}>{[v.when, v.where, v.host].filter(Boolean).join(" · ")}</Text>
          </Column>
          <Column style={{ width: 170, padding: [8, 12], backgroundColor: ICE, gap: 1 }}>
            <Text style={{ fontWeight: 700, fontSize: 22, color: CYAN }}>{String(v.totals.free)}</Text>
            <Text style={{ fontSize: 8, color: INK2 }}>{`unclaimed, of ${v.totals.labelled} labelled “${v.labels}”`}</Text>
          </Column>
        </Row>
        <Text style={{ width: W, fontSize: 9, color: INK2, padding: [6, 10], backgroundColor: WASH }}>
          {"Each issue below was open, with nobody assigned and no linked pull request, when this was made. Comment on the issue to say you are taking it before you start, and read the repo's guide first. Tick the box when you have."}
        </Text>
        {v.note ? <Text style={{ width: W, fontSize: 9.5 }}>{v.note}</Text> : null}
        {pages.map((page, i) => (
          <Fragment key={i}>
            {i ? <PageBreak /> : null}
            {page}
          </Fragment>
        ))}
        <PageFooter style={{ padding: [8, 0, 0], border: { top: `0.75px solid ${LINE}` } }}>
          <Row>
            <Column>
              <Text style={{ fontSize: 7.5, color: MUTED }}>{`Unclaimed · from GitHub's issue search (open, no assignee, no linked pull request), ${v.checked}. Claims move fast: check the issue before you start.`}</Text>
            </Column>
            <Column style={{ width: 70 }}>
              <Text style={{ fontSize: 7.5, color: MUTED, textAlign: "right" }}>
                Page <PageNumber /> of <PageNumber total />
              </Text>
            </Column>
          </Row>
        </PageFooter>
      </Document>
    );
  },
});
