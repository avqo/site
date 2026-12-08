import Image from "next/image";
import Link from "next/link";
import { DownloadButtons } from "@/components/DownloadButtons";
import { site } from "@/content/site";
import canvas from "../../public/screenshots/canvas.png";
import workspaces from "../../public/screenshots/workspaces.png";

const wrap = "mx-auto max-w-6xl px-6";
const shot = "w-full rounded-xl border border-border shadow-2xl shadow-black/10";
const shotSizes = "(min-width: 1152px) 1104px, calc(100vw - 48px)";

const glue = [
  ["Make a branch and worktree", "One drag"],
  ["Paste the ticket into an agent", "The agent gets the ticket, repo and rules"],
  ["Remember to run tests", "Your validation command gates every PR"],
  ["Open the PR, link it, move status", "Done for you"],
  ["Track blockers", "Blocked work waits until its blockers merge"],
  ["Ticket changed", "The same PR updates"],
];

const features = [
  ["Bring your own agent", "Codex or Claude Code, signed in with your account. Tool approvals show in the app."],
  ["Workspace = worktree + chat", "Each gets its own branch, worktree and agent session. Your main checkout never moves. A ticket is optional."],
  ["Parallel agents", "3 at once by default, up to 10."],
  ["Blocker-aware", "Dependents wait for their blockers to be done and merged."],
  ["Never destructive", "No force-pushes, no auto-merges, no silently deleted work."],
  ["Linear-native, optional", "Your real cycle, synced live. Or skip Linear and just open a workspace."],
  ["Dependency canvas", "Your cycle as a map, with live agent status."],
  ["Lives in your menu bar", "Close the window and work carries on."],
];

const faq: [string, React.ReactNode][] = [
  [
    "What do I need?",
    <>
      macOS 13 or later on Apple silicon or Intel, the Claude Code or Codex CLI signed in, git, and{" "}
      <code>gh</code> signed in.
    </>,
  ],
  ["Do I need Linear?", "No. Skip Linear and just open a workspace."],
  ["How do updates work?", "The app updates itself."],
  [
    "Found a bug?",
    <>
      Use Help › Report a problem in the app, or{" "}
      <a href={site.links.reportProblem} className="underline underline-offset-4 hover:text-fg">
        open an issue on GitHub
      </a>
      .
    </>,
  ],
];

export default function Home() {
  return (
    <>
      <section className={`${wrap} pt-16 pb-20 sm:pt-24`}>
        <div className="max-w-3xl">
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">{site.tagline}</h1>
          <p className="mt-6 text-lg text-pretty text-muted sm:text-xl">{site.description}</p>
          <div className="mt-10">
            <DownloadButtons />
          </div>
        </div>
        <Image
          src={canvas}
          preload
          sizes={shotSizes}
          className={`mt-16 ${shot}`}
          alt="The dependency canvas: a cycle's tickets as cards linked by their blockers, each marked done, in review, working, blocked or to do, beside a panel for dropping tickets onto a repository to start or attach them."
        />
      </section>

      <section aria-labelledby="why" className="border-y border-border bg-surface">
        <div className={`${wrap} py-20`}>
          <h2 id="why" className="text-3xl font-semibold tracking-tight text-balance">
            Agents can write the code. The glue is still you.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-pretty text-muted">
            You plan in Linear and agents can write the code, but the glue in between (branches, worktrees, prompts,
            tests, PRs, status updates, waiting on blockers) is still you.
          </p>
          <table className="mt-10 w-full max-w-4xl border-collapse text-left">
            <thead>
              <tr className="border-b border-border text-sm text-muted">
                <th scope="col" className="w-1/2 py-3 pr-6 font-medium">By hand</th>
                <th scope="col" className="py-3 font-medium">With {site.name}</th>
              </tr>
            </thead>
            <tbody>
              {glue.map(([before, after]) => (
                <tr key={before} className="border-b border-border">
                  <td className="py-4 pr-6 text-muted">{before}</td>
                  <td className="py-4 font-medium">{after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="features" aria-labelledby="features-title" className={`${wrap} py-20`}>
        <h2 id="features-title" className="text-3xl font-semibold tracking-tight">Features</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(([title, body]) => (
            <li key={title} className="rounded-xl border border-border p-5">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted">{body}</p>
            </li>
          ))}
        </ul>
        <Link href="/features" className="mt-6 inline-block font-medium text-accent hover:underline">
          See all features <span aria-hidden="true">→</span>
        </Link>
        <Image
          src={workspaces}
          sizes={shotSizes}
          className={`mt-12 ${shot}`}
          alt="A workspace for ticket MST-42: the agent chat in the middle, the run's steps from queued to in review on the right with the ticket and its open pull request, and the repository's workspaces in the sidebar."
        />
      </section>

      <div className={`${wrap} grid gap-4 pb-20 md:grid-cols-2`}>
        <section aria-labelledby="conductor" className="rounded-xl border border-border bg-surface p-8">
          <h2 id="conductor" className="text-2xl font-semibold tracking-tight">Coming from Conductor?</h2>
          <p className="mt-3 text-muted">
            {site.name} reads your repo&apos;s <code>.conductor/settings.toml</code> setup script, and your
            scripts&apos; <code>$CONDUCTOR_*</code> variables still work. It runs locally, and it&apos;s free during
            the beta.
          </p>
        </section>
        <section aria-labelledby="keys" className="rounded-xl border border-border bg-surface p-8">
          <h2 id="keys" className="text-2xl font-semibold tracking-tight">Your code, your keys.</h2>
          <p className="mt-3 text-muted">
            {site.name} runs on your Mac. Agents use your own Claude Code or Codex login, so there&apos;s no token
            markup and we never see your code.
          </p>
        </section>
      </div>

      <section id="pricing" aria-labelledby="pricing-title" className="border-y border-border bg-surface">
        <div className={`${wrap} py-20 text-center`}>
          <h2 id="pricing-title" className="text-sm font-medium text-muted">Pricing</h2>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Free during the beta.</p>
          <p className="mt-3 text-lg text-muted">Bring your own Claude or Codex plan, always.</p>
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-title" className={`${wrap} py-20`}>
        <h2 id="faq-title" className="text-3xl font-semibold tracking-tight">FAQ</h2>
        <dl className="mt-10 grid max-w-3xl gap-8">
          {faq.map(([question, answer]) => (
            <div key={question}>
              <dt className="font-semibold">{question}</dt>
              <dd className="mt-2 text-muted">{answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
