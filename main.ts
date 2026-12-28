import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry runner for the boost-x-daily bounty: publishes the list of X posts.
const pkgRoot = dirname(fileURLToPath(import.meta.url));
const destDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

await mkdir(destDir, { recursive: true });
const listText = await readFile(join(pkgRoot, "POSTS.json"), "utf8");
const list = JSON.parse(listText) as { posts: string[] };
const payload = JSON.stringify({ posts: list.posts }, null, 2) + "\n";
await writeFile(join(destDir, "POSTS.json"), payload, "utf8");
console.log(`entry list of ${list.posts.length} posts written to ${destDir} from ${pkgRoot}`);
