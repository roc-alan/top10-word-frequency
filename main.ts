// Fastest Top-10 Word Frequency Sprint in Node.
//
// Reads lowercase ASCII words separated by whitespace and writes
// the 10 most frequent as "<word> <count>", count descending then
// word ascending. Counting is one pass over the split tokens into a
// Map; only the distinct words are sorted, never the whole stream,
// and ties break lexicographically for a deterministic top 10.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";

function top10(text) {
  const counts = new Map();
  for (const word of text.split(/\s+/)) {
    if (word) counts.set(word, (counts.get(word) || 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
    .slice(0, 10)
    .map(([word, count]) => word + " " + count)
    .join("\n") + "\n";
}

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
let names = [];
try {
  names = readdirSync(inDir).filter((name) => name.endsWith(".in"));
} catch {
  names = [];
}
if (names.length) {
  mkdirSync(outDir, { recursive: true });
  for (const name of names.sort()) {
    const text = readFileSync(inDir + "/" + name, "utf8");
    writeFileSync(outDir + "/" + name.slice(0, -3) + ".out", top10(text));
  }
} else {
  process.stdout.write(top10(readFileSync(0, "utf8")));
}
