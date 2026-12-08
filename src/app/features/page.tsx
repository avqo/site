import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import { site } from "@/content/site";
import canvas from "../../../public/screenshots/canvas.png";
import onboarding from "../../../public/screenshots/onboarding.png";
import workspaces from "../../../public/screenshots/workspaces.png";

const title = "Features";
const description = `Every ${site.name} feature, from planning your Linear cycle to running Codex or Claude Code in parallel worktrees, plus what carries over from Conductor.`;

export const metadata: Metadata = {
  title,
  description,
  // A page's openGraph replaces the root one (image included), so repeat the shared fields.
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${title} · ${site.name}`,
    description,
    images: "/opengraph-image",
  },
};

const wrap = "mx-auto max-w-6xl px-6";
const shot = "w-full rounded-xl border border-border shadow-2xl shadow-black/10";
const shotSizes = "(min-width: 1152px) 1104px, calc(100vw - 48px)";

type Feature = [string, React.ReactNode];

const sections: { id: string; title: string; image: StaticImageData; alt: string; features: Feature[] }[] = [
  {
    id: "plan",
    title: "Plan",
    image: canvas,
    alt: "The dependency canvas: a cycle's tickets as cards linked by their blockers, each marked done, in review, working, blocked or to do, beside a panel for dropping tickets onto a repository to start or attach them.",
    features: [
      [
        "Linear-native",
        "Your real cycle, synced live. Filter by Status, Assignee, Team, Cycle, Project and Label exactly like Linear, and save the result as a view.",
      ],
      ["Dependency canvas", "See your cycle as a map: blockers, parent frames and live agent status on every card."],
      [
        "Drag and drop",
        "Drag a ticket from the list or canvas onto a repository to start it, or onto a workspace to attach it. A tray on the canvas lists every repository and workspace, so the sidebar can stay hidden.",
      ],
      [
        "Automations",
        <>
          Rules like <em>Status is Todo and (Label is frontend or Project is Web)</em> start matching tickets on their
          own, with a live preview before anything goes live.
        </>,
      ],
      ["Blocker-aware", "Dependents wait for blockers to be done and merged, then pull in the updated base branch."],
    ],
  },
  {
    id: "work",
    title: "Work",
    image: workspaces,
    alt: "A workspace for ticket MST-42: the agent chat in the middle, the run's steps from queued to in review on the right with the ticket and its open pull request, and the repository's workspaces in the sidebar.",
    features: [
      [
        "Workspace = worktree + chat",
        "Each workspace has its own branch, worktree and agent session. Start one from a ticket, or empty from a repository's + button. Your main checkout never moves.",
      ],
      [
        "Full-window workspaces",
        "Chat, Changes and Log beside a rail with the run, its ticket, context, linked work and pull requests. Ship opens or updates the PR; Run sends a ticket workspace through the pipeline.",
      ],
      ["Bring your own agent", "Codex or Claude Code, signed in with your account. Tool approvals show up in the app."],
      [
        "An agent that acts",
        `Ask in chat and the agent changes Linear or ${site.name} directly: edit tickets, or start, attach, ship, run or pause workspaces. Risky actions (trash, archive, cancel, remove) wait for your OK unless Auto-approve is on.`,
      ],
      [
        "Context on tap",
        "One switch gives the agent the ticket's parent, siblings, blockers and active work nearby. Link other workspaces and chats to let it read them too.",
      ],
      [
        "Chats",
        <>
          Ask about a codebase or a ticket&apos;s tree over fresh read-only checkouts, with <code>/skills</code> from
          your Mac, then choose Start work here to carry it into a workspace.
        </>,
      ],
      [
        "You stay in control",
        "Pause, Resume or Retry, or type in the chat to steer a run. Agents work in parallel: 3 by default, up to 10 in Settings.",
      ],
    ],
  },
  {
    id: "trust",
    title: "Trust",
    image: onboarding,
    alt: "The welcome screen: a field for a Linear personal API key with a Connect Linear button, an Add a repository button, and a note that it runs on your Mac with your Codex or Claude Code account.",
    features: [
      [
        "Never destructive",
        "No force-pushes, no auto-merges, no silently deleted work. Failures land in Needs attention with logs and changes intact.",
      ],
      [
        "One status everywhere",
        "The sidebar, list, canvas, tray and headers show the same status, and each repository in the sidebar says how many of its workspaces need you.",
      ],
      ["Lives in your menu bar", "Close the window and work carries on."],
      ["Looks the part", "Light and Dark, with Sage, Tide, Signal, Rose, Unicorn and Mono themes."],
    ],
  },
];

const conductor: Feature[] = [
  [
    "Your scripts come with you",
    <>
      When you add a repository, {site.name} reads its <code>.conductor/settings.toml</code> and fills in the setup
      script and default run script.
    </>,
  ],
  [
    "The same variables work",
    <>
      <code>$CONDUCTOR_ROOT_PATH</code> and <code>$CONDUCTOR_WORKSPACE_PATH</code> are set in every script, beside{" "}
      {site.name}&apos;s own <code>$MAESTRO_ROOT_PATH</code> and <code>$MAESTRO_WORKSPACE_PATH</code>.
    </>,
  ],
  ["The same agents", "Claude Code and Codex run with your own accounts."],
];

export default function Features() {
  return (
    <>
      <section className={`${wrap} pt-16 pb-12 sm:pt-24`}>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Features</h1>
        <p className="mt-6 max-w-3xl text-lg text-pretty text-muted sm:text-xl">{description}</p>
      </section>

      {sections.map((section, i) => (
        <section
          key={section.id}
          aria-labelledby={section.id}
          className={i % 2 ? "border-y border-border bg-surface" : undefined}
        >
          <div className={`${wrap} py-20`}>
            <h2 id={section.id} className="text-3xl font-semibold tracking-tight">{section.title}</h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {section.features.map(([name, body]) => (
                <li key={name} className="rounded-xl border border-border bg-bg p-5">
                  <h3 className="font-semibold">{name}</h3>
                  <p className="mt-2 text-sm text-muted">{body}</p>
                </li>
              ))}
            </ul>
            <Image src={section.image} sizes={shotSizes} className={`mt-12 ${shot}`} alt={section.alt} />
          </div>
        </section>
      ))}

      <div className={`${wrap} pb-20`}>
        <section aria-labelledby="conductor" className="rounded-xl border border-border bg-surface p-8">
          <h2 id="conductor" className="text-2xl font-semibold tracking-tight">Coming from Conductor?</h2>
          <dl className="mt-6 grid gap-6 md:grid-cols-3">
            {conductor.map(([name, body]) => (
              <div key={name}>
                <dt className="font-semibold">{name}</dt>
                <dd className="mt-2 text-muted">{body}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
