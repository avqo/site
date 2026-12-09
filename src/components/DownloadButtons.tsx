// Downloads are off until the public beta; git history has the real buttons (and src/lib/release.ts still picks the DMGs).
export function DownloadButtons() {
  return (
    <div id="download">
      <p className="inline-block rounded-lg border border-border px-5 py-3 font-medium">Beta testing coming soon</p>
      <p className="mt-4 text-sm text-muted">For macOS 13 or later, on Apple silicon and Intel.</p>
    </div>
  );
}
