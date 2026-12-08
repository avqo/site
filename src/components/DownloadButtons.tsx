import { site } from "@/content/site";
import { getLatestDownloads } from "@/lib/release";

export async function DownloadButtons() {
  const release = await getLatestDownloads();
  const fallback = site.links.releases;

  return (
    <div id="download">
      <div className="flex flex-wrap items-center gap-3">
        <a
          href={release?.arm64 ?? fallback}
          className="rounded-lg bg-fg px-5 py-3 font-medium text-bg hover:opacity-90"
        >
          Download for Apple silicon
        </a>
        <a
          href={release?.intel ?? fallback}
          aria-label="Download for Intel"
          className="rounded-lg border border-border px-5 py-3 font-medium hover:bg-surface"
        >
          Intel
        </a>
      </div>
      <p className="mt-4 text-sm text-muted">
        Not sure? Apple menu › About This Mac shows your chip.
      </p>
      <p className="mt-1 text-sm text-muted">
        {release && `${release.version} · `}Requires macOS 13 or later.
      </p>
    </div>
  );
}
