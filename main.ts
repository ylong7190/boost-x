// Boost X entry: hand in the list of X posts that boost make.fun.
// The house reads each post's likes, reposts and quotes and scores them;
// this program only copies POSTS.json to the output directory.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(here, "POSTS.json"), "utf-8");
const parsed = JSON.parse(raw) as { posts: string[] };
if (!Array.isArray(parsed.posts) || parsed.posts.length === 0) {
  throw new Error("POSTS.json must list at least one post URL");
}
for (const url of parsed.posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(url)) {
    throw new Error(`not an X post URL: ${url}`);
  }
}

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "POSTS.json"), join(outDir, "POSTS.json"));
console.log(`handed in ${parsed.posts.length} post(s)`);
