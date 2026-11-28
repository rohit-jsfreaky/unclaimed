/**
 * The card: a 1200 × 630 image for the event page. How many issues are still up for grabs, and for each repo the
 * labelled ones against the ones nobody has claimed.
 */
import { Canvas, Column, Rect, Row, Svg, Text } from "@hyper-elements/react";
import { template } from "@hyper-elements/react/template";
import { CYAN, FONT_FILES, INK, INK2, MONO, MUTED, PAPER, SANS, TAKEN, example, fields, type Values } from "./_shared/doc.tsx";

const W = 1200;
const H = 630;
const PAD = 60;
const IN = W - 2 * PAD;
const LEFT = 380;

export default template({
  id: "unclaimed.Card",
  version: "1.0.0",
  label: "Up for grabs (image)",
  guidance: "Post it on the event page or in the meetup group.",
  root: "Canvas",
  formats: { card: { width: W, height: H, scale: 1 } },
  fields,
  rules: { require: { core: ["image/overflow", "image/glyph", "image/fit"] } },
  example,
  render(input) {
    const v = input as unknown as Values;
    const max = Math.max(1, ...v.repos.map((r) => r.labelled));
    const RIGHT = IN - LEFT - 48;
    const BAR = RIGHT - 120;
    return (
      <Canvas width={W} height={H} fonts={FONT_FILES} style={{ backgroundColor: PAPER, fontFamily: SANS, fontWeight: 400, color: INK, padding: [52, PAD, 0], gap: 0 }}>
        <Row style={{ width: IN, gap: 48, alignItems: "start" }}>
          <Column style={{ width: LEFT, gap: 10 }}>
            <Text style={{ width: LEFT, fontWeight: 500, fontSize: 17, letterSpacing: 2, color: CYAN }}>UP FOR GRABS</Text>
            <Text fit={{ sizes: [38, 32, 28], maxLines: 2 }} style={{ width: LEFT, fontWeight: 700, lineHeight: 1.12 }}>
              {v.event}
            </Text>
            <Text style={{ fontWeight: 700, fontSize: 96, lineHeight: 1, color: CYAN, padding: [8, 0, 0] }}>{String(v.totals.free)}</Text>
            <Text style={{ width: LEFT, fontSize: 21, color: INK2 }}>{`unclaimed issues of ${v.totals.labelled} labelled`}</Text>
            {v.when ? (
              <Text fit={{ sizes: [19, 17, 15], maxLines: 1 }} style={{ width: LEFT, fontWeight: 500, color: INK, padding: [10, 0, 0] }}>
                {v.when}
              </Text>
            ) : null}
          </Column>
          <Column style={{ width: RIGHT, gap: 30, padding: [4, 0, 0] }}>
            <Row style={{ width: RIGHT, gap: 16 }}>
              <Row style={{ width: 150, gap: 8, alignItems: "center" }}>
                <Svg width={14} height={14} viewBox="0 0 14 14">
                  <Rect x={0} y={0} width={14} height={14} rx={3} style={{ fill: CYAN }} />
                </Svg>
                <Text style={{ fontSize: 16, color: MUTED }}>unclaimed</Text>
              </Row>
              <Row style={{ width: 200, gap: 8, alignItems: "center" }}>
                <Svg width={14} height={14} viewBox="0 0 14 14">
                  <Rect x={0} y={0} width={14} height={14} rx={3} style={{ fill: TAKEN }} />
                </Svg>
                <Text style={{ fontSize: 16, color: MUTED }}>assigned or has a PR</Text>
              </Row>
            </Row>
            {v.repos.map((r) => {
              const all = Math.max(4, Math.round((r.labelled / max) * BAR));
              const free = r.labelled ? Math.round((r.free / r.labelled) * all) : 0;
              return (
                <Column key={r.name} style={{ width: RIGHT, gap: 6 }}>
                  <Text fit={{ sizes: [19, 17, 15], maxLines: 1 }} style={{ width: RIGHT, fontFamily: MONO, fontWeight: 500 }}>
                    {r.name}
                  </Text>
                  <Row style={{ width: RIGHT, gap: 12, alignItems: "center" }}>
                    <Svg width={BAR} height={28} viewBox={`0 0 ${BAR} 28`}>
                      <Rect x={0} y={0} width={all} height={28} rx={5} style={{ fill: TAKEN }} />
                      {free ? <Rect x={0} y={0} width={Math.max(4, free)} height={28} rx={5} style={{ fill: CYAN }} /> : null}
                    </Svg>
                    <Text style={{ width: 108, fontSize: 18, color: INK2 }}>{`${r.free} / ${r.labelled}`}</Text>
                  </Row>
                </Column>
              );
            })}
          </Column>
        </Row>
      </Canvas>
    );
  },
});
