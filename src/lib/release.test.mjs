import { test } from "node:test";
import assert from "node:assert/strict";
import { pickDownloads } from "./release.ts";

const release = (...names) => ({
  tag_name: "v1.2.0",
  assets: names.map((name) => ({ name, browser_download_url: `https://dl/${name}` })),
});

test("picks the arm64 and Intel DMGs, ignoring zips, blockmaps and yml", () => {
  assert.deepEqual(
    pickDownloads(release("latest-mac.yml", "App-1.2.0-arm64-mac.zip", "App-1.2.0-arm64.dmg.blockmap", "App-1.2.0-arm64.dmg", "App-1.2.0.dmg")),
    { version: "v1.2.0", arm64: "https://dl/App-1.2.0-arm64.dmg", intel: "https://dl/App-1.2.0.dmg" },
  );
});

test("leaves Intel empty when only an arm64 DMG exists", () => {
  assert.deepEqual(pickDownloads(release("App-1.2.0-arm64.dmg")), {
    version: "v1.2.0",
    arm64: "https://dl/App-1.2.0-arm64.dmg",
    intel: undefined,
  });
});
