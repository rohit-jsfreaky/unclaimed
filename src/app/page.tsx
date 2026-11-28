import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle, File06, GitPullRequest, Image01, Mail01, Tag01, UserX01 } from "@untitledui/icons";
import { Logo } from "@/components/Logo";

const WRAP = "mx-auto max-w-[1200px] px-6";

export default function Home() {
  return (
    <div className="bg-paper text-ink">
      <Nav />
      <Hero />
      <Why />
      <Example />
      <Meaning />
      <How />
      <Outputs />
      <Faq />
      <Close />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-30 bg-paper/95 backdrop-blur border-b border-line">
      <div className={`${WRAP} h-16 flex items-center gap-4 md:gap-8`}>
        <Link href="/" className="flex items-center gap-2 font-bold text-[19px]">
          <Logo /> Unclaimed
        </Link>
        <nav className="hidden md:flex gap-6 text-[15px] text-muted">
          <a href="#why" className="hover:text-ink">Why</a>
          <a href="#example" className="hover:text-ink">Example</a>
          <a href="#meaning" className="hover:text-ink">What unclaimed means</a>
          <a href="#outputs" className="hover:text-ink">What you get</a>
          <a href="#faq" className="hover:text-ink">FAQ</a>
        </nav>
        <div className="flex-1" />
        <Link href="/sprint" className="btn btn-ink">
          <span className="hidden sm:inline">Plan a sprint</span>
          <span className="sm:hidden">Start</span> <ArrowRight size={16} />
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="border-b border-line">
      <div className={`${WRAP} pt-16 md:pt-24 grid lg:grid-cols-[1fr_1.1fr] gap-12 items-center`}>
        <div>
          <p className="label">For sprint organisers, meetup hosts and maintainers</p>
          <h1 className="mt-5 font-bold text-[44px] md:text-[66px] leading-[1.03] tracking-[-0.03em]">The issues nobody has taken yet.</h1>
          <p className="mt-6 text-[19px] leading-relaxed text-ink-2 max-w-[540px]">
            List the repos your contribution sprint will work on. Unclaimed finds the issues labelled for newcomers that are still open, with nobody assigned and no pull request linked, and makes the handout for the tables, the email for attendees and a card for the event page.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/sprint" className="btn btn-ink !px-5 !py-3 !text-[16px]">
              Plan a sprint <ArrowRight size={17} />
            </Link>
            <a href="/landing/handout.pdf" className="btn btn-line !px-5 !py-3 !text-[16px]">
              Sample handout (PDF)
            </a>
          </div>
        </div>
        <Image src="/landing/card.png" alt="Up for grabs: 129 unclaimed issues of 737 labelled across scikit-learn, jupyterlab, zulip and vscode" width={1200} height={630} priority className="w-full h-auto rounded-xl border border-line shadow-[0_30px_70px_-34px_rgb(17_24_39/0.45)]" />
      </div>
      <div className={`${WRAP} mt-14`}>
        <figure className="rounded-t-xl border border-b-0 border-rule bg-wash p-2.5 pb-0">
          <Image src="/landing/desk.png" alt="Unclaimed with four repos: each with its contributing guide and the issues still free" width={1440} height={900} className="w-full h-auto rounded-t-lg border border-b-0 border-line" />
        </figure>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section id="why" className="border-b border-line bg-wash">
      <div className={`${WRAP} py-20 md:py-28`}>
        <Head n="01" eyebrow="Why" title="“Good first issue” doesn't mean nobody's on it.">
          Labels stay on long after someone has picked an issue up. A newcomer at a sprint opens the list, finds an issue, reads it, and only then sees it was assigned months ago or already has a pull request. Twenty minutes gone, and the energy with it.
        </Head>
        <div className="mt-12 grid md:grid-cols-3 gap-4">
          <blockquote className="bg-paper border border-line rounded-xl p-6 flex flex-col">
            <p className="text-[18px] font-medium leading-snug flex-1">&ldquo;I&apos;ve had a hard time finding issues that are good for beginners that aren&apos;t completely taken over already … even the documentation edits are grabbed.&rdquo;</p>
            <footer className="mt-5 text-[14px] text-muted">
              Looking to contribute.{" "}
              <a className="underline underline-offset-2 hover:text-ink" href="https://www.reddit.com/r/learnprogramming/comments/j48nkn/">
                r/learnprogramming
              </a>
            </footer>
          </blockquote>
          <blockquote className="bg-paper border border-line rounded-xl p-6 flex flex-col">
            <p className="text-[18px] font-medium leading-snug flex-1">&ldquo;I&apos;m planning to create several &lsquo;good first issues&rsquo; for open source projects and want to make sure they&apos;re visible to people who are looking to contribute.&rdquo;</p>
            <footer className="mt-5 text-[14px] text-muted">
              A maintainer.{" "}
              <a className="underline underline-offset-2 hover:text-ink" href="https://www.reddit.com/r/opensource/comments/1mn9miu/">
                r/opensource
              </a>
            </footer>
          </blockquote>
          <div className="bg-paper border border-line rounded-xl p-6 flex flex-col">
            <p className="text-[18px] font-medium leading-snug flex-1">On 29 November 2026, microsoft/vscode had 441 open issues labelled “good first issue” or “help wanted”. 3 had nobody assigned and no linked pull request.</p>
            <footer className="mt-5 text-[14px] text-muted">From GitHub&apos;s issue search, read by Unclaimed.</footer>
          </div>
        </div>
      </div>
    </section>
  );
}

function Example() {
  return (
    <section id="example" className="border-b border-line">
      <div className={`${WRAP} py-20 md:py-28 grid lg:grid-cols-[1fr_1fr] gap-12 items-center`}>
        <Head n="02" eyebrow="A real sprint" title="737 labelled. 129 actually free.">
          A sample sprint night on four real repos, checked on 29 November 2026: scikit-learn has 88 unclaimed of 169 labelled, JupyterLab 37 of 57, Zulip 1 of 70, VS Code 3 of 441. The handout lists the free ones under each repo, with its contributing guide, so every table starts on something nobody else is doing.
        </Head>
        <Image src="/landing/handout.png" alt="The handout PDF, page 1" width={1241} height={1754} className="w-full max-w-[520px] mx-auto h-auto rounded-xl border border-line shadow-[0_24px_60px_-34px_rgb(17_24_39/0.4)]" />
      </div>
    </section>
  );
}

const RULES: Array<[ReactNode, string, string]> = [
  [<Tag01 key="t" size={20} />, "Labelled for newcomers", "Any of your labels: “good first issue” and “help wanted” by default, or the ones your projects use."],
  [<CheckCircle key="c" size={20} />, "Open", "Not closed, and an issue, not a pull request."],
  [<UserX01 key="u" size={20} />, "Nobody assigned", "GitHub's no:assignee: no one has been given it."],
  [<GitPullRequest key="g" size={20} />, "No linked pull request", "GitHub's -linked:pr: nobody has opened a fix that links to it."],
];

function Meaning() {
  return (
    <section id="meaning" className="border-b border-line bg-wash">
      <div className={`${WRAP} py-20 md:py-28`}>
        <Head n="03" eyebrow="What unclaimed means" title="Four filters, from GitHub's own search." />
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {RULES.map(([icon, t, d]) => (
            <div key={t} className="bg-paper border border-line rounded-xl p-6">
              <span className="grid place-items-center size-11 rounded-lg bg-ice text-cyan">{icon}</span>
              <h3 className="mt-4 font-bold text-[18px]">{t}</h3>
              <p className="mt-2 text-[15px] text-ink-2 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[15px] text-muted max-w-[760px]">Someone may still have said “I&apos;ll take this” in a comment, so the handout shows the comment count and asks people to read the thread and say they&apos;re taking it before they start.</p>
      </div>
    </section>
  );
}

function How() {
  const steps = [
    ["List the repos", "Up to six. Links or owner/name."],
    ["Pick the labels", "Whatever your projects use for newcomers."],
    ["Check the day before", "Claims move fast: run it close to the event, and again in the morning."],
    ["Print and send", "A handout per table, the email to attendees, the card on the event page."],
  ];
  return (
    <section className="border-b border-line">
      <div className={`${WRAP} py-20 md:py-28`}>
        <Head n="04" eyebrow="How it works" title="Repos in. A sprint plan out." />
        <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="border-t-4 border-cyan pt-5">
              <span className="font-bold text-[34px] leading-none text-cyan">{i + 1}</span>
              <h3 className="mt-2 font-bold text-[18px]">{t}</h3>
              <p className="mt-2 text-[15.5px] text-ink-2 leading-relaxed">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Outputs() {
  return (
    <section id="outputs" className="border-b border-line bg-wash">
      <div className={`${WRAP} py-20 md:py-28`}>
        <Head n="05" eyebrow="What you get" title="A handout, an email and a card.">
          Three Hyper Elements templates, rendered in your browser or from the command line.
        </Head>
        <div className="mt-12 grid md:grid-cols-12 gap-4">
          <Tile className="md:col-span-5 md:row-span-2" icon={<File06 size={17} />} name="The handout" note="A4 PDF · per repo: guide, counts, the free issues to tick">
            <Image src="/landing/handout.png" alt="The handout PDF" width={1241} height={1754} className="w-full h-auto rounded-lg border border-line" />
          </Tile>
          <Tile className="md:col-span-7" icon={<Image01 size={17} />} name="The card" note="1200 × 630 PNG · free against labelled, per repo">
            <Image src="/landing/card.png" alt="The up for grabs card" width={1200} height={630} className="w-full h-auto rounded-lg border border-line" />
          </Tile>
          <Tile className="md:col-span-7" icon={<Mail01 size={17} />} name="The attendee email" note="What to set up, and where to start">
            <div className="h-[300px] overflow-hidden rounded-lg border border-line bg-wash">
              <Image src="/landing/note.png" alt="Email: before the sprint" width={745} height={980} className="w-full h-auto" />
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}

function Tile({ className = "", icon, name, note, children }: { className?: string; icon: ReactNode; name: string; note: string; children: ReactNode }) {
  return (
    <div className={`min-w-0 bg-paper border border-line rounded-2xl p-5 md:p-6 flex flex-col gap-5 ${className}`}>
      <div className="flex items-center gap-3">
        <span className="grid place-items-center size-10 shrink-0 rounded-lg bg-ink text-white">{icon}</span>
        <div className="min-w-0">
          <p className="font-bold text-[17px] leading-tight">{name}</p>
          <p className="text-[13px] text-muted">{note}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

const FAQ = [
  ["Where does it look?", "GitHub's issue search, from your browser, without a login: is:issue is:open, your labels, no:assignee and -linked:pr, for each repo, plus the repo's details and its contributing guide."],
  ["Why so slow?", "Without a login, GitHub allows ten searches a minute. Unclaimed makes two a repo and waits seven seconds between them, so six repos take about a minute and a half."],
  ["My project shows 0.", "Either every labelled issue is taken, or the project uses other labels (“easy”, “beginner”, “good-first-issue”…). Change the labels and run it again."],
  ["Can someone still be working on a free one?", "Yes, if they only said so in a comment. The handout shows each issue's comment count and asks people to read the thread and claim it before starting."],
  ["Private repos?", "No: it reads public repos without a login."],
  ["Is anything stored?", "No. The handout, email and card are made in your browser."],
] as const;

function Faq() {
  return (
    <section id="faq" className="border-b border-line">
      <div className={`${WRAP} py-20 md:py-28 grid md:grid-cols-[360px_1fr] gap-12`}>
        <div className="md:sticky md:top-28 self-start">
          <Head n="06" eyebrow="FAQ" title="Before the sprint." />
        </div>
        <div className="border-t-2 border-cyan">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-medium text-[18px]">
                {q}
                <span className="grid place-items-center size-8 shrink-0 rounded-md bg-ice text-cyan text-[18px] font-bold transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-6 pr-12 text-[16px] text-ink-2 leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Close() {
  return (
    <>
      <section className="bg-ink text-white">
        <div className={`${WRAP} py-16 md:py-20 grid md:grid-cols-[1fr_auto] gap-8 items-end`}>
          <div>
            <p className="label !text-white/60">07 · Start</p>
            <h2 className="mt-3 font-bold text-[38px] md:text-[58px] leading-[1.04] tracking-[-0.025em] max-w-[780px]">Every table starts on something nobody else is doing.</h2>
          </div>
          <Link href="/sprint" className="btn bg-white !text-ink hover:bg-white/90 !px-6 !py-3.5 !text-[16px]">
            Plan a sprint <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <footer className={`${WRAP} py-10 flex flex-col md:flex-row gap-3 justify-between text-[13.5px] text-muted`}>
        <span className="flex items-center gap-2 font-bold text-[18px] text-ink">
          <Logo size={22} /> Unclaimed
        </span>
        <p className="max-w-[720px] md:text-right">
          Built with{" "}
          <a className="underline underline-offset-2 hover:text-ink inline-flex items-center gap-0.5" href="https://github.com/hyper-elements/hyper-elements">
            Hyper Elements <ArrowUpRight size={12} />
          </a>
          . Issues from GitHub&apos;s public API. Not affiliated with GitHub or any project named. The sample event is made up; the issues are real.
        </p>
      </footer>
    </>
  );
}

function Head({ n, eyebrow, title, children }: { n: string; eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="max-w-[820px]">
      <p className="label">
        <span className="text-cyan">{n}</span> · {eyebrow}
      </p>
      <h2 className="mt-4 font-bold text-[36px] md:text-[50px] leading-[1.06] tracking-[-0.025em]">{title}</h2>
      {children ? <p className="mt-5 text-[18px] leading-relaxed text-ink-2">{children}</p> : null}
    </div>
  );
}
