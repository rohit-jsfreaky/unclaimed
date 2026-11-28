import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DEFAULT_LABELS, age, parseLabels, parseRepos, repo, searchUrl, toValues } from "../templates/_shared/issues.ts";

const data = JSON.parse(readFileSync(new URL("../public/samples/sprint.json", import.meta.url), "utf8"));
const repos = Object.keys(data).map((r) => repo(data[r].repo, data[r].community, data[r].labelled, data[r].free));

test("reads repos from names and links, without repeats; labels from a comma list", () => {
  assert.deepEqual(parseRepos("https://github.com/scikit-learn/scikit-learn\nzulip/zulip, https://github.com/zulip/zulip.git\ngithub.com/microsoft/vscode/issues?q=x\nhttps://github.com/orgs/foo/people"), ["scikit-learn/scikit-learn", "zulip/zulip", "microsoft/vscode"]);
  assert.deepEqual(parseLabels(" good first issue, help wanted ,good first issue,, easy"), ["good first issue", "help wanted", "easy"]);
});

test("the unclaimed search asks for open issues, no assignee, no linked pull request", () => {
  const u = decodeURIComponent(searchUrl("zulip/zulip", DEFAULT_LABELS, true));
  assert.ok(u.includes('repo:zulip/zulip is:issue is:open label:"good first issue","help wanted" no:assignee -linked:pr'));
  assert.ok(u.includes("per_page=30"));
  assert.ok(!decodeURIComponent(searchUrl("zulip/zulip", DEFAULT_LABELS, false)).includes("no:assignee"));
});

test("the sample: labelled against unclaimed per repo", () => {
  const v = toValues(repos, { event: "Sprint", labels: DEFAULT_LABELS, checked: "now", date: "2026-11-29" });
  assert.deepEqual(v.totals, { repos: 4, labelled: 737, free: 129 });
  const vs = v.repos.find((r) => r.name === "microsoft/vscode")!;
  assert.equal(vs.labelled, 441);
  assert.equal(vs.free, 3);
  assert.equal(vs.issues.length, 3);
  assert.ok(v.repos.every((r) => r.issues.length <= 8));
  // Issues with the first label come first.
  assert.ok(v.repos[0].issues[0].labels.includes("good first issue"));
});

test("age reads like a person would say it", () => {
  assert.equal(age("2026-11-23T10:00:00Z", "2026-11-29"), "6 days");
  assert.equal(age("2026-05-01T10:00:00Z", "2026-11-29"), "7 months");
  assert.equal(age("2020-01-01T10:00:00Z", "2026-11-29"), "7 years");
});
