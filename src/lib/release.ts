// No imports: src/lib/release.test.mjs loads this file directly with Node.
type Release = {
  tag_name: string;
  assets: { name: string; browser_download_url: string }[];
};

export type Downloads = { version: string; arm64?: string; intel?: string };

export function pickDownloads(release: Release): Downloads {
  const dmgs = release.assets.filter((a) => a.name.endsWith(".dmg"));
  const isArm = (name: string) => name.endsWith("-arm64.dmg");
  return {
    version: release.tag_name,
    arm64: dmgs.find((a) => isArm(a.name))?.browser_download_url,
    intel: dmgs.find((a) => !isArm(a.name))?.browser_download_url,
  };
}

// Newest release, pre-releases included, refetched at most hourly.
// Null when GitHub fails; callers then link to the releases page.
export async function getLatestDownloads(): Promise<Downloads | null> {
  try {
    const res = await fetch(
      "https://api.github.com/repos/avqo/Releases/releases?per_page=1",
      { headers: { Accept: "application/vnd.github+json" }, next: { revalidate: 3600 } },
    );
    if (!res.ok) return null;
    const [latest] = (await res.json()) as Release[];
    return latest ? pickDownloads(latest) : null;
  } catch {
    return null;
  }
}
