// Boost X entry program (Node 22, standard library only).
// The entry itself is the four quote posts listed in POSTS.json; this program
// only copies that list to the output directory, unchanged, and exits 0.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));

// The four posts are also printed so the run log shows exactly what was entered.
import { readFileSync } from "node:fs";
const entered = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8")) as { posts: string[] };
for (const post of entered.posts) console.log(`entered: ${post}`);
