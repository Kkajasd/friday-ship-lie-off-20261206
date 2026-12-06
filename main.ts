// The Friday Ship Lie-Off — writes one line (<=140 chars) to /output/entry.txt
const fs = require("fs");
const path = require("path");

const entry = "If I ship at 4:59, any bug in it is officially Monday's problem — and Monday-me is a genius.";

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log("chars:", entry.length);
