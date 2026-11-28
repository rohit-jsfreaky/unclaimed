"use client";

import NextLink from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AlertTriangle, ArrowLeft, ArrowUpRight, Download01, File06, Image01, Mail01, XClose } from "@untitledui/icons";
import { DEFAULT_LABELS, communityUrl, parseLabels, parseRepos, repo, repoUrl, searchUrl, toValues, type Repo } from "../../templates/_shared/issues.ts";
import { renderLocal } from "@/lib/render-local";
import { SAMPLE, SAMPLE_REPOS } from "@/lib/sample";
import { Logo } from "./Logo";

type Out = "handout" | "note" | "card";
const OUTS: Array<{ key: Out; label: string; icon: ReactNode; file: string }> = [
  { key: "handout", label: "Handout", icon: <File06 size={16} />, file: "sprint-handout.pdf" },
  { key: "note", label: "Attendee email", icon: <Mail01 size={16} />, file: "before-the-sprint.html" },
  { key: "card", label: "Card", icon: <Image01 size={16} />, file: "up-for-grabs.png" },
];
const today = () => new Date().toISOString().slice(0, 10);
const stamp = () => new Date().toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
// GitHub allows 10 searches a minute without a login: one every 7 seconds stays under it.
const SEARCH_GAP = 7000;

async function gh(url: string) {
  const r = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
  if (r.status === 404) throw new Error("404");
  if (r.status === 403 || r.status === 429) throw new Error("GitHub's limit for requests without a login is used up for now. Wait a few minutes and try again.");
  if (!r.ok) throw new Error(`GitHub answered ${r.status}.`);
  return r.json();
}

export function Desk() {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [labels, setLabels] = useState<string[]>(DEFAULT_LABELS);
  const [checked, setChecked] = useState("");
  const [meta, setMeta] = useState({ event: "", when: "", where: "", host: "", note: "" });
  const [sheet, setSheet] = useState<Out | null>(null);
  const [progress, setProgress] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function run(text: string, labelText: string, sample = false) {
    setError(null);
    const names = parseRepos(text);
    const ls = parseLabels(labelText);
    if (!names.length) return setError("Give at least one repo, like scikit-learn/scikit-learn.");
    if (!ls.length) return setError("Give at least one label.");
    try {
      if (sample) {
        // The saved answers stand in for the live API, so the sample always shows what it showed on 29 Nov 2026.
        const d = await (await fetch("/samples/sprint.json")).json();
        setRepos(names.map((r) => repo(d[r].repo, d[r].community, d[r].labelled, d[r].free)));
        setLabels(DEFAULT_LABELS);
        setChecked(SAMPLE.checked);
        setMeta({ event: SAMPLE.event, when: SAMPLE.when, where: SAMPLE.where, host: SAMPLE.host, note: SAMPLE.note });
        return;
      }
      const got: Repo[] = [];
      for (const [k, name] of names.entries()) {
        setProgress(`Reading ${name} (${k + 1} of ${names.length})…`);
        const info = await gh(repoUrl(name)).catch((e) => {
          throw new Error(e.message === "404" ? `There's no public repo ${name}.` : e.message);
        });
        const community = await gh(communityUrl(name)).catch(() => null);
        if (k) await wait(SEARCH_GAP);
        const labelled = await gh(searchUrl(info.full_name, ls, false));
        await wait(SEARCH_GAP);
        const free = await gh(searchUrl(info.full_name, ls, true));
        got.push(repo(info, community, labelled, free));
      }
      setLabels(ls);
      setChecked(stamp());
      setRepos(got);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setProgress(null);
    }
  }

  const values = useMemo(() => (repos ? toValues(repos, { ...meta, labels, checked, date: today() }) : null), [repos, meta, labels, checked]);

  if (!repos || !values) return <Start progress={progress} error={error} run={run} />;

  return (
    <div className="min-h-dvh flex flex-col bg-wash">
      <header className="h-14 shrink-0 bg-paper border-b border-line flex items-center gap-3 px-4 md:px-6">
        <NextLink href="/" className="flex items-center gap-2 font-bold text-[18px]" aria-label="Unclaimed home">
          <Logo /> <span className="max-[420px]:hidden">Unclaimed</span>
        </NextLink>
        <div className="flex-1" />
        <div className="flex gap-1.5">
          {OUTS.map((o) => (
            <button key={o.key} className={`btn !py-1.5 max-lg:!px-2.5 ${o.key === "handout" ? "btn-ink" : "btn-line"}`} onClick={() => setSheet(o.key)} aria-label={o.label}>
              {o.icon} <span className="hidden lg:inline">{o.label}</span>
            </button>
          ))}
        </div>
        <button className="btn btn-line !py-1.5 max-sm:!px-2.5" onClick={() => setRepos(null)} aria-label="Other repos">
          <ArrowLeft size={16} /> <span className="hidden sm:inline">Other repos</span>
        </button>
      </header>

      <div className="flex-1 mx-auto w-full max-w-[1240px] px-4 md:px-6 py-6 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[320px_minmax(0,1fr)] gap-6 items-start">
        <aside className="min-w-0 space-y-4 lg:sticky lg:top-6">
          <section className="bg-paper border border-line rounded-lg p-4 space-y-3">
            <p className="label">The event</p>
            {(
              [
                ["event", "Name", 70, "Open Source Sprint Night"],
                ["when", "When", 60, "Thursday 3 December, 18:30"],
                ["where", "Where", 80, ""],
                ["host", "Host", 60, ""],
              ] as const
            ).map(([k, l, max, ph]) => (
              <label key={k} className="block">
                <span className="text-[12.5px] font-medium text-ink-2">{l}</span>
                <input className="input mt-1 !py-1.5 !text-[14px]" maxLength={max} placeholder={ph} value={meta[k]} onChange={(e) => setMeta({ ...meta, [k]: e.target.value })} />
              </label>
            ))}
            <label className="block">
              <span className="text-[12.5px] font-medium text-ink-2">Note for attendees</span>
              <textarea className="input mt-1 !text-[14px] h-20" maxLength={300} value={meta.note} onChange={(e) => setMeta({ ...meta, note: e.target.value })} />
            </label>
          </section>
          <section className="bg-cyan text-white rounded-lg p-4">
            <p className="text-[44px] font-bold leading-none">{values.totals.free}</p>
            <p className="text-[14px] mt-1">{`unclaimed of ${values.totals.labelled} labelled “${values.labels}”, checked ${checked}`}</p>
          </section>
        </aside>

        <main className="min-w-0 space-y-4">
          {values.repos.map((r) => (
            <section key={r.name} className="bg-paper border border-line rounded-lg">
              <div className="p-4 flex flex-wrap items-start gap-x-4 gap-y-1">
                <div className="flex-1 min-w-0">
                  <a href={r.url} target="_blank" rel="noreferrer" className="font-mono text-[16px] font-medium hover:underline break-all">
                    {r.name}
                  </a>
                  <p className="text-[13.5px] text-muted">{[r.description, r.language].filter(Boolean).join(" · ")}</p>
                  {r.contributing ? (
                    <a href={r.contributing} target="_blank" rel="noreferrer" className="text-[13px] font-medium text-cyan inline-flex items-center gap-1">
                      Contributing guide <ArrowUpRight size={13} />
                    </a>
                  ) : (
                    <p className="text-[13px] text-muted">No contributing guide found.</p>
                  )}
                </div>
                <div className="text-right">
                  <p className={`text-[22px] font-bold ${r.free ? "text-cyan" : "text-muted"}`}>{r.free}</p>
                  <p className="text-[12.5px] text-muted">{`unclaimed of ${r.labelled}`}</p>
                </div>
              </div>
              {r.issues.length ? (
                <ol className="border-t border-line divide-y divide-line">
                  {r.issues.map((i) => (
                    <li key={i.number} className="px-4 py-2.5 flex gap-3 items-start">
                      <span className="font-mono text-[13px] text-cyan w-[70px] shrink-0">{`#${i.number}`}</span>
                      <span className="flex-1 min-w-0">
                        <a href={i.url} target="_blank" rel="noreferrer" className="text-[14.5px] hover:underline">
                          {i.title}
                        </a>
                        <span className="block text-[12.5px] text-muted">{i.labels.join(" · ")}</span>
                      </span>
                      <span className="text-[12.5px] text-muted whitespace-nowrap">{`${i.comments} · ${i.age}`}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="border-t border-line px-4 py-3 text-[14px] text-muted">Every labelled issue is assigned or has a pull request. Try other labels this project uses, or ask its maintainers for one.</p>
              )}
            </section>
          ))}
        </main>
      </div>

      {sheet ? <Sheet out={sheet} setOut={setSheet} values={values} onClose={() => setSheet(null)} /> : null}
    </div>
  );
}

/* ---------- start ---------- */

function Start({ progress, error, run }: { progress: string | null; error: string | null; run: (t: string, l: string, sample?: boolean) => void }) {
  const [text, setText] = useState("");
  const [labels, setLabels] = useState(DEFAULT_LABELS.join(", "));
  return (
    <div className="min-h-dvh grid place-items-center p-4 md:p-8 bg-wash">
      <div className="w-full max-w-[620px] bg-paper border border-line rounded-xl overflow-hidden shadow-[0_30px_60px_-34px_rgb(17_24_39/0.35)]">
        <div className="p-6 md:p-8 border-b border-line">
          <NextLink href="/" className="flex items-center gap-2 font-bold text-[18px]">
            <Logo /> Unclaimed
          </NextLink>
          <h1 className="mt-6 font-bold text-[30px] md:text-[36px] leading-[1.1] tracking-[-0.02em]">Which repos is the sprint on?</h1>
          <p className="mt-2 text-[15px] text-muted leading-relaxed">Up to six public GitHub repos, one a line. Your browser asks GitHub directly, without a login, one search every seven seconds (its limit is ten a minute).</p>
        </div>
        <div className="p-6 md:p-8 space-y-3">
          <textarea className="input h-28 !text-[14px] font-mono" value={text} onChange={(e) => setText(e.target.value)} placeholder={"scikit-learn/scikit-learn\nhttps://github.com/jupyterlab/jupyterlab"} aria-label="Repos" />
          <label className="block">
            <span className="text-[12.5px] font-medium text-ink-2">Labels for newcomers (any of them)</span>
            <input className="input mt-1 !text-[14px]" value={labels} onChange={(e) => setLabels(e.target.value)} aria-label="Labels" />
          </label>
          <div className="flex flex-wrap gap-2">
            <button className="btn btn-ink" disabled={!!progress || !parseRepos(text).length} onClick={() => run(text, labels)}>
              Find unclaimed issues
            </button>
            <button className="btn btn-line" disabled={!!progress} onClick={() => run(SAMPLE_REPOS, DEFAULT_LABELS.join(", "), true)}>
              Sample: a four-repo sprint
            </button>
          </div>
          {progress ? <p className="text-[13px] text-muted">{progress}</p> : null}
          {error ? (
            <p className="text-[13.5px] text-red flex gap-2">
              <AlertTriangle size={16} className="shrink-0 mt-0.5" /> {error}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/* ---------- outputs ---------- */

function Sheet({ out, setOut, values, onClose }: { out: Out; setOut: (o: Out) => void; values: ReturnType<typeof toValues>; onClose: () => void }) {
  const [view, setView] = useState<{ url?: string; html?: string; issues?: string[] } | null>(null);
  const key = JSON.stringify(values);
  useEffect(() => {
    let alive = true;
    const timer = setTimeout(async () => {
      const res = await renderLocal({ method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ output: out, values }) });
      const type = res.headers.get("Content-Type") ?? "";
      const next = type.includes("json")
        ? await res.json().then((j) => (res.ok ? { html: j.html as string } : { issues: (j.diagnostics ?? [{ message: j.error }]).map((d: { message: string; path?: string }) => `${d.path ? `${d.path.replace(/^values\./, "")}: ` : ""}${d.message}`) }))
        : { url: URL.createObjectURL(await res.blob()) };
      if (!alive) return;
      setView((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return next;
      });
    }, 150);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [out, key]);

  function download() {
    if (!view || view.issues) return;
    const a = document.createElement("a");
    a.href = view.url ?? URL.createObjectURL(new Blob([view.html ?? ""], { type: "text/html" }));
    a.download = `${values.event.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40)}-${OUTS.find((o) => o.key === out)!.file}`;
    a.click();
  }

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-ink/35" onClick={onClose}>
      <div className="w-full md:w-[min(1040px,94vw)] h-full bg-paper flex flex-col shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="h-14 shrink-0 border-b border-line flex items-center gap-1 sm:gap-2 px-3 sm:px-5">
          {OUTS.map((o) => (
            <button key={o.key} onClick={() => o.key !== out && (setOut(o.key), setView(null))} className={`px-2.5 sm:px-3 py-1.5 rounded-md text-[14px] font-medium whitespace-nowrap ${out === o.key ? "bg-cyan text-white" : "text-muted hover:text-ink"}`}>
              <span className="sm:hidden">{o.label.split(" ")[0]}</span>
              <span className="max-sm:hidden">{o.label}</span>
            </button>
          ))}
          <div className="flex-1" />
          <button className="btn btn-ink max-sm:!px-2.5" onClick={download} disabled={!view || !!view.issues} aria-label="Download">
            <Download01 size={16} /> <span className="hidden sm:inline">Download</span>
          </button>
          <button className="text-muted hover:text-ink ml-1" onClick={onClose} aria-label="Close">
            <XClose size={20} />
          </button>
        </div>
        <div className="flex-1 min-h-0 bg-wash flex">
          {view?.issues ? (
            <div className="m-6 rounded-lg bg-ice p-4 space-y-1 self-start">
              <p className="font-medium text-red text-[14px]">The template refused these values</p>
              {view.issues.map((m) => (
                <p key={m} className="text-[13px]">
                  {m}
                </p>
              ))}
            </div>
          ) : view?.url && out === "handout" ? (
            <iframe title="Sprint handout" src={view.url} className="flex-1" />
          ) : view?.url ? (
            <div className="flex-1 min-h-0 flex items-center justify-center p-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={view.url} alt="Up for grabs card" className="max-h-full max-w-full object-contain border border-line rounded-lg shadow-lg" />
            </div>
          ) : view?.html ? (
            <iframe title="Attendee email" srcDoc={view.html} className="flex-1 bg-white" />
          ) : (
            <p className="m-auto text-[14px] text-muted">Rendering with Hyper Elements…</p>
          )}
        </div>
      </div>
    </div>
  );
}
