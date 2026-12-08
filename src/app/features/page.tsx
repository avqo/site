import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import { DownloadButtons } from "@/components/DownloadButtons";
import { site } from "@/content/site";
import canvas from "../../../public/screenshots/canvas.png";
// Close-ups are crops of the full screenshots; re-crop them if those change.
import canvasBlockers from "../../../public/screenshots/canvas-blockers.png";
import canvasTray from "../../../public/screenshots/canvas-tray.png";
import onboardingConnect from "../../../public/screenshots/onboarding-connect.png";
import workspaceComposer from "../../../public/screenshots/workspace-composer.png";
import workspaceRun from "../../../public/screenshots/workspace-run.png";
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
const shot = "rounded-xl border border-border shadow-2xl shadow-black/10";
const shotSizes = "(min-width: 1152px) 1104px, calc(100vw - 48px)";

type Feature = [string, React.ReactNode];
type Row = { image: StaticImageData; alt: string; features: Feature[]; wide?: boolean };

const sections: { id: string; kicker: string; title: string; rows: Row[] }[] = [
  {
    id: "plan",
    kicker: "Plan",
    title: "Your real Linear cycle, laid out as a map.",
    rows: [
      {
        image: canvasBlockers,
        alt: "Close-up of the dependency canvas: MST-43 in review and MST-41 working, with dashed links to the blocked tickets MST-44 and MST-42, and OPS-12 still to do.",
        features: [
          ["Dependency canvas", "See your cycle as a map: blockers, parent frames and live agent status on every card."],
          ["Blocker-aware", "Dependents wait for blockers to be done and merged, then pull in the updated base branch."],
        ],
      },
      {
        image: canvasTray,
        alt: "Close-up of the canvas tray headed Drop to start or attach, listing the maestro repository's tickets MST-41 to MST-45 with their statuses, above blocked ticket cards.",
        features: [
          [
            "Drag and drop",
            "Drag a ticket from the list or canvas onto a repository to start it, or onto a workspace to attach it. A tray on the canvas lists every repository and workspace, so the sidebar can stay hidden.",
          ],
          [
            "Linear-native",
            "Your real cycle, synced live. Filter by Status, Assignee, Team, Cycle, Project and Label exactly like Linear, and save the result as a view.",
          ],
          [
            "Automations",
            <>
              Rules like <em>Status is Todo and (Label is frontend or Project is Web)</em> start matching tickets on
              their own, with a live preview before anything goes live.
            </>,
          ],
        ],
      },
    ],
  },
  {
    id: "work",
    kicker: "Work",
    title: "Every workspace is a worktree with its own coding-agent chat.",
    rows: [
      {
        image: workspaces,
        wide: true,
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
        ],
      },
      {
        image: workspaceRun,
        alt: "Close-up of a workspace's run rail: queued is done, set up worktree is paused with a Resume button, and implement, validate, open pull request and in review are still to come, above ticket MST-42 and its acceptance criteria.",
        features: [
          [
            "You stay in control",
            "Pause, Resume or Retry, or type in the chat to steer a run. Agents work in parallel: 3 by default, up to 10 in Settings.",
          ],
          [
            "An agent that acts",
            `Ask in chat and the agent changes Linear or ${site.name} directly: edit tickets, or start, attach, ship, run or pause workspaces. Risky actions (trash, archive, cancel, remove) wait for your OK unless Auto-approve is on.`,
          ],
        ],
      },
      {
        image: workspaceComposer,
        alt: "Close-up of the chat composer: Ask for anything, slash for skills, with the Context switch on, a Link menu, a Codex model picker and a Fast toggle.",
        features: [
          ["Bring your own agent", "Codex or Claude Code, signed in with your account. Tool approvals show up in the app."],
          [
            "Context on tap",
            "One switch gives the agent the ticket's parent, siblings, blockers and active work nearby. Link other workspaces and chats to let it read them too.",
          ],
          [
            "Chats",
            <>
              Ask about a codebase or a ticket&apos;s tree over fresh read-only checkouts, with <code>/skills</code>{" "}
              from your Mac, then choose Start work here to carry it into a workspace.
            </>,
          ],
        ],
      },
    ],
  },
  {
    id: "trust",
    kicker: "Trust",
    title: "No force-pushes, no auto-merges, no silently deleted work.",
    rows: [
      {
        image: onboardingConnect,
        alt: "Close-up of the welcome screen: Your cycle, in motion, a field for a Linear personal API key with a Connect Linear button, an Add a repository button, and a note that it runs on your Mac with your Codex or Claude Code account.",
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

function FeatureList({ features, className }: { features: Feature[]; className: string }) {
  return (
    <div className={className}>
      {features.map(([name, body]) => (
        <div key={name}>
          <h3 className="text-xl font-semibold">{name}</h3>
          <p className="mt-2 text-muted">{body}</p>
        </div>
      ))}
    </div>
  );
}

export default function Features() {
  return (
    <>
      <section className={`${wrap} pt-16 pb-20 sm:pt-24`}>
        <p className="text-sm font-medium text-accent">Features</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
          Your Linear cycle, in motion.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-pretty text-muted sm:text-xl">
          Drop a ticket on a repo and it runs to a PR, or open an empty workspace and just talk to the agent.
        </p>
        <Image
          src={canvas}
          preload
          sizes={shotSizes}
          className={`mt-16 w-full ${shot}`}
          alt="The dependency canvas: a cycle's tickets as cards linked by their blockers, each marked done, in review, working, blocked or to do, beside a panel for dropping tickets onto a repository to start or attach them."
        />
      </section>

      {sections.map((section, i) => (
        <section
          key={section.id}
          aria-labelledby={section.id}
          className={i % 2 ? "border-y border-border bg-surface" : "border-t border-border"}
        >
          <div className={`${wrap} py-20 sm:py-24`}>
            <p className="text-sm font-medium text-accent">{section.kicker}</p>
            <h2 id={section.id} className="mt-2 max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {section.title}
            </h2>
            <div className="mt-14 grid gap-20">
              {section.rows.map((row, j) =>
                row.wide ? (
                  <div key={row.alt}>
                    <FeatureList features={row.features} className="grid gap-8 md:grid-cols-2" />
                    <Image src={row.image} sizes={shotSizes} className={`mt-10 w-full ${shot}`} alt={row.alt} />
                  </div>
                ) : (
                  <div key={row.alt} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                    <FeatureList
                      features={row.features}
                      className={`grid gap-8 lg:col-span-5 ${j % 2 ? "lg:order-last" : ""}`}
                    />
                    {/* Shown no larger than the crop itself, so the close-up stays sharp. */}
                    <Image
                      src={row.image}
                      sizes={`${row.image.width}px`}
                      className={`mx-auto lg:col-span-7 ${shot}`}
                      alt={row.alt}
                    />
                  </div>
                ),
              )}
            </div>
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

      <section aria-labelledby="get-started" className="border-t border-border bg-surface">
        <div className={`${wrap} py-20`}>
          <h2 id="get-started" className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Free during the beta.
          </h2>
          <p className="mt-3 text-lg text-muted">Bring your own Claude or Codex plan, always.</p>
          <div className="mt-10">
            <DownloadButtons />
          </div>
        </div>
      </section>
    </>
  );
}
