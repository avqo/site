// Product name, tagline and links. Renaming the app is a change to `name` here.
export const site = {
  name: "Maestro",
  tagline: "Drag a ticket onto a repo. Get back a review-ready pull request.",
  // Live address, used for absolute links in social previews. Update when the domain changes.
  url: "https://endearing-paprenjak-a9fbae.netlify.app",
  description:
    "A Mac app where every workspace is a git worktree with its own coding-agent chat. Run Claude Code and Codex in parallel, with your own login.",
  links: {
    releases: "https://github.com/avqo/Releases/releases",
    reportProblem: "https://github.com/avqo/Releases/issues/new/choose",
  },
  // Header nav. Point these at /pricing etc. once those routes exist.
  nav: [
    { label: "Features", href: "/#features" },
    { label: "Pricing", href: "/#pricing" },
    { label: "FAQ", href: "/#faq" },
  ],
} as const;
