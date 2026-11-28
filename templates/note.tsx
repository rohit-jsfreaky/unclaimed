/**
 * The note: an email to attendees before the sprint. When and where, what to set up, and for each repo its guide and
 * the first few unclaimed issues.
 */
import { Column, Email, Heading, Link, Section, Text } from "@hyper-elements/react";
import { lint } from "@hyper-elements/lint";
import { template } from "@hyper-elements/react/template";
import { CYAN, FONT_URLS, INK, INK2, LINE, MONO, MUTED, WASH, example, fields, theme, type Values } from "./_shared/doc.tsx";

const label = { fontWeight: 500, fontSize: 12, letterSpacing: 1, textTransform: "uppercase", color: MUTED } as const;

export default template({
  id: "unclaimed.Note",
  version: "1.0.0",
  label: "Before the sprint (email)",
  guidance: "Send it to attendees a day or two before: what to set up, and where to start.",
  root: "Email",
  fields,
  rules: { plugins: { lint: lint() }, require: { lint: ["lang", "contrast", "link-text"] }, root: { previewText: true } },
  example,
  render(input) {
    const v = input as unknown as Values;
    return (
      <Email theme={theme} lang="en" width={600} fonts={FONT_URLS} title={`${v.event}: before the sprint`} previewText={`${v.totals.free} unclaimed issues across ${v.totals.repos} repos${v.when ? `. ${v.when}` : ""}.`} style={{ gap: 0 }}>
        <Section style={{ padding: [28, 24, 12] }}>
          <Text style={{ ...label, color: CYAN }}>Before the sprint</Text>
        </Section>
        <Column style={{ apply: ["card"] }}>
          <Heading level={1}>{v.event}</Heading>
          {v.when || v.where ? <Text style={{ fontWeight: 700, color: INK }}>{[v.when, v.where].filter(Boolean).join(" · ")}</Text> : null}
          {v.note ? <Text style={{ color: INK2 }}>{v.note}</Text> : null}
          <Text style={{ padding: [12, 14], backgroundColor: WASH, color: INK }}>{`Before you come: pick a repo below, read its contributing guide, and get it running on your laptop. On the night, choose an issue, comment that you're taking it, and start.`}</Text>
          {v.repos.map((r) => (
            <Column key={r.name} style={{ gap: 4, padding: [12, 0, 0], border: { top: `1px solid ${LINE}` } }}>
              <Text style={{ fontFamily: MONO, fontSize: 16, color: INK }}>{r.name}</Text>
              <Text style={{ fontSize: 14, color: INK2 }}>{`${r.description ? `${r.description} ` : ""}${r.free} unclaimed of ${r.labelled} labelled.`}</Text>
              {r.contributing ? (
                <Link href={r.contributing} style={{ fontSize: 14, color: CYAN }}>{`Contributing guide for ${r.name}`}</Link>
              ) : null}
              {r.issues.slice(0, 3).map((i) => (
                <Text key={i.number} style={{ fontSize: 14, color: INK }}>
                  <Link href={i.url} style={{ color: INK }}>{`#${i.number} ${i.title}`}</Link>
                </Text>
              ))}
              {r.issues.length > 3 ? <Text style={{ fontSize: 13, color: MUTED }}>{`…and ${r.issues.length - 3} more on the handout${r.free > r.issues.length ? ` (${r.free} unclaimed in all)` : ""}.`}</Text> : null}
              {!r.free ? <Text style={{ fontSize: 14, color: MUTED }}>Every labelled issue is taken: the maintainers will suggest one on the night.</Text> : null}
            </Column>
          ))}
        </Column>
        <Section style={{ padding: [16, 24, 28] }}>
          <Text style={{ fontSize: 14, color: MUTED }}>{`${v.host ? `${v.host}. ` : ""}Issues labelled “${v.labels}” with nobody assigned and no linked pull request, checked ${v.checked}.`}</Text>
        </Section>
      </Email>
    );
  },
});
