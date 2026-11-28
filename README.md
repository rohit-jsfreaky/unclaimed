# Unclaimed

**The issues nobody has taken yet.** List the repos your contribution sprint will work on. Unclaimed finds the issues
labelled for newcomers that are still open, with nobody assigned and no pull request linked, and makes:

- a handout (PDF, A4) for the tables: each repo with its contributing guide, how many issues carry the labels and how
  many are unclaimed, then the unclaimed ones with their labels, comments and age, and a box to tick
- an email for attendees before the sprint: what to set up, and for each repo its guide and first issues
- a card (PNG, 1200 × 630) for the event page: unclaimed against labelled, per repo

Built with [Hyper Elements](https://github.com/hyper-elements/hyper-elements) for the Hyper Elements Template Challenge.

**Live:** https://unclaimed.rohitkashyapmrt.workers.dev

![Unclaimed with four repos: each with its contributing guide and the issues still free](media/desk.png)

## Why this exists

Labels stay on after someone picks an issue up. Newcomers feel it: "I've had a hard time finding issues that are good
for beginners that aren't completely taken over already … even the documentation edits are grabbed"
([r/learnprogramming](https://www.reddit.com/r/learnprogramming/comments/j48nkn/)). Maintainers want the right people
to find theirs: "I'm planning to create several 'good first issues' for open source projects and want to make sure
they're visible to people who are looking to contribute" ([r/opensource](https://www.reddit.com/r/opensource/comments/1mn9miu/)).

**A real sprint.** Four repos checked on 29 November 2026 with "good first issue" and "help wanted": scikit-learn 88
unclaimed of 169 labelled, JupyterLab 37 of 57, Zulip 1 of 70, VS Code 3 of 441. 737 labelled, 129 actually free.
VS Code alone has 17 open "good first issue" issues and none unassigned without a linked pull request.

| Handout (page 1) | Attendee email | Card |
|---|---|---|
| ![Handout](media/handout.png) | ![Email](media/note-top.png) | ![Card](media/card.png) |

The landing page (7 sections with an FAQ): [media/landing.jpg](media/landing.jpg). On a phone:
[media/mobile.png](media/mobile.png). The full email: [media/note.png](media/note.png). The sample handout:
[public/landing/handout.pdf](public/landing/handout.pdf).

## How it works

| Step | What happens (`templates/_shared/issues.ts`) |
|---|---|
| **Read** | `parseRepos()`: owner/name or github.com links, up to six; `parseLabels()`: a comma list ("good first issue, help wanted" by default). |
| **Search** | GitHub's REST API from the browser, without a login. Per repo: the repo (description, language, stars), its community profile (the contributing guide), the count of open issues with any of the labels, and the unclaimed ones: `is:issue is:open label:"…","…" no:assignee -linked:pr`. Search is limited to 10 requests a minute without a login, so the app waits 7 seconds between searches and shows its progress. |
| **Order** | Issues with the first label (usually "good first issue") first, then GitHub's newest-first order; up to eight a repo on the handout. |
| **Say what it can't know** | A claim made only in a comment isn't visible to search, so the handout shows the comment count and asks people to read the thread and claim the issue before starting. A repo with none free says so and suggests other labels. |

## How Hyper Elements is used

The three outputs are **Hyper Elements templates** in `templates/`. The app renders them in the browser
(`src/lib/render-route.ts`, so the site runs on Cloudflare as static files), and the CLI renders the same files.

- **Typed fields with rules:** up to six repos (`min: 1`), up to eight issues each, issue and repo pages as
  `prop.link`, counts as integers, the totals a typed object.
- **`<Document>` + `renderPdf()`** for the handout in Rubik and Fira Code: a tick box per issue, `Link`s to every
  issue and guide, repo headers and issue rows as separate blocks put onto pages by estimated height.
- **`<Email>`** for attendees, with lint (`lang`, `contrast`, `link-text`), email client checks and preview text.
- **`<Canvas>` + `renderImage()`** for the card: a bar per repo drawn with `Svg` `Rect`s (grey for labelled, cyan for
  unclaimed over it), `fit` on the event name, repo names and date, and `image/overflow`, `image/glyph`, `image/fit`
  required.
- **Values files + CLI:** `npm run sheets` turns `docs/sample.json` into values files with `hyper-elements design new`,
  then renders all three with `hyper-elements render`.

## Run it

Needs Node 22.6+.

```bash
npm install
npm run dev            # http://localhost:3000 (landing) and /sprint (the app)
```

```bash
npm test               # repo and label parsing, the search query, the sample's counts, ages (4 tests)
npm run check          # check the three templates with their example
npm run sheets         # docs/sample.json → renders/docs/ (handout PDF, email, card PNG)
npm run sample         # rebuild docs/sample.json from public/samples/
npm run preview:email  # the email as each email client draws it
npm run build && npx wrangler dev   # the static site, served the way Cloudflare does
```

## Sample data

`public/samples/sprint.json` is GitHub's public answers for the four repos (read 29 November 2026, without a login).
The event, venue and host are made up; the repos and issues are real. Claims change by the hour: run it close to the
event.

## License

MIT for the code. Fonts: Rubik and Fira Code, SIL Open Font License 1.1.
