/**
 * The issues nobody has claimed yet, from the repos an event will work on: open, labelled for newcomers, no one
 * assigned and no linked pull request (GitHub's search qualifiers `no:assignee` and `-linked:pr`), next to how many
 * carry the label at all. GitHub's REST API, CORS open, read without a login: search is limited to 10 requests a
 * minute, the rest to 60 an hour, so the app spaces its searches.
 * Pure, no imports: the app, the sample script, the templates and the tests share it.
 */

export const DEFAULT_LABELS = ["good first issue", "help wanted"];

/** "owner/name" or github.com links, up to six, in order. */
export function parseRepos(text: string) {
  const out: string[] = [];
  for (const m of text.matchAll(/(?:github\.com\/)?([A-Za-z0-9-]+\/[A-Za-z0-9._-]+?)(?:\.git)?(?=$|[\s,/?#])/gm)) {
    const r = m[1];
    if (/^(orgs|users|settings|search|topics)\//i.test(r)) continue;
    if (!out.some((x) => x.toLowerCase() === r.toLowerCase())) out.push(r);
  }
  return out.slice(0, 6);
}
export const parseLabels = (text: string) => [...new Set(text.split(",").map((l) => l.trim()).filter(Boolean))].slice(0, 5);

const API = "https://api.github.com";
/** The search: every open labelled issue (just the count), or the unclaimed ones (newest first). */
export function searchUrl(repo: string, labels: string[], free: boolean) {
  const q = `repo:${repo} is:issue is:open label:${labels.map((l) => `"${l}"`).join(",")}${free ? " no:assignee -linked:pr" : ""}`;
  return `${API}/search/issues?q=${encodeURIComponent(q)}&per_page=${free ? 30 : 1}&sort=created&order=desc`;
}
export const repoUrl = (repo: string) => `${API}/repos/${repo}`;
export const communityUrl = (repo: string) => `${API}/repos/${repo}/community/profile`;

type Issue = { number: number; title: string; html_url: string; labels?: Array<{ name: string } | string>; comments?: number; created_at?: string };
type RepoRes = { full_name: string; description?: string | null; language?: string | null; stargazers_count?: number; html_url: string };
type CommunityRes = { files?: { contributing?: { html_url?: string } | null } } | null;

const DAY = 86400000;
export function age(iso: string, today: string) {
  const d = Math.max(0, Math.round((Date.parse(`${today}T12:00:00Z`) - Date.parse(iso)) / DAY));
  if (d < 1) return "today";
  if (d < 60) return `${d} day${d === 1 ? "" : "s"}`;
  const m = Math.round(d / 30.44);
  return m < 24 ? `${m} months` : `${Math.round(m / 12)} years`;
}

export type Repo = { name: string; description?: string; language?: string; stars?: number; url: string; contributing?: string; labelled: number; free: number; issues: Issue[] };

/** A repo's answers → one repo for the handout. */
export function repo(r: RepoRes, community: CommunityRes, labelled: { total_count: number }, free: { total_count: number; items: Issue[] }): Repo {
  return {
    name: r.full_name,
    description: r.description?.slice(0, 160) || undefined,
    language: r.language ?? undefined,
    stars: r.stargazers_count,
    url: r.html_url,
    contributing: community?.files?.contributing?.html_url ?? undefined,
    labelled: labelled.total_count,
    free: free.total_count,
    issues: free.items,
  };
}

const has = (i: Issue, label?: string) => !!label && (i.labels ?? []).some((l) => (typeof l === "string" ? l : l.name).toLowerCase() === label.toLowerCase());

export type Meta = { event: string; when?: string; where?: string; host?: string; note?: string; labels: string[]; checked: string; date: string };

/** The values the three templates take. */
export function toValues(repos: Repo[], meta: Meta) {
  const shown = repos.slice(0, 6).map((r) => ({
    name: r.name,
    description: r.description,
    language: r.language,
    stars: r.stars,
    url: r.url,
    contributing: r.contributing,
    labelled: r.labelled,
    free: r.free,
    // Issues with the first label (usually "good first issue") come first; GitHub's order (newest first) otherwise.
    issues: [...r.issues]
      .sort((a, b) => Number(has(b, meta.labels[0])) - Number(has(a, meta.labels[0])))
      .slice(0, 8)
      .map((i) => ({
      number: i.number,
      title: i.title.replace(/\s+/g, " ").trim().slice(0, 140),
      url: i.html_url,
      labels: (i.labels ?? []).map((l) => (typeof l === "string" ? l : l.name)).filter((l) => l.length <= 30).slice(0, 4),
      comments: i.comments ?? 0,
      age: i.created_at ? age(i.created_at, meta.date) : "",
    })),
  }));
  return {
    event: meta.event.trim().slice(0, 70) || "Contribution sprint",
    when: meta.when?.trim().slice(0, 60) || undefined,
    where: meta.where?.trim().slice(0, 80) || undefined,
    host: meta.host?.trim().slice(0, 60) || undefined,
    note: meta.note?.trim().slice(0, 300) || undefined,
    labels: meta.labels.join(", ").slice(0, 120),
    checked: meta.checked,
    date: meta.date,
    totals: { repos: shown.length, labelled: shown.reduce((n, r) => n + r.labelled, 0), free: shown.reduce((n, r) => n + r.free, 0) },
    repos: shown,
  };
}
