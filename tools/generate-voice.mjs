import { copyFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  backOutside,
  lookLine,
  maraBlocksDoor,
  maraGoneLine,
  nextOpening,
  takeLine,
  talkLine,
  useLine,
} from "../src/lines.js";

const ids = ["nix", "mara", "hatch", "tag", "crate", "lamp", "sign", "puddle"];
const locked = { hatchOpen: false, hasTag: false, tagTaken: false, selectedItem: null };
const holding = { hatchOpen: false, hasTag: true, tagTaken: true, selectedItem: "tag" };
const opened = { hatchOpen: true, hasTag: false, tagTaken: true, selectedItem: null, maraGone: false };
const gone = { hatchOpen: true, hasTag: false, tagTaken: true, selectedItem: null, maraGone: true };
const next = { scene: "next" };
const nextIds = ["nix", "mara", "door", "cooler", "clipboard", "plant"];

const lines = [];

function add(text, kind) {
  if (!text) return;
  if (lines.some((line) => line.text === text)) return;
  lines.push({ text, kind });
}

for (const id of ids) {
  add(lookLine(id, locked), "narrator");
  add(lookLine(id, opened), "narrator");
  add(talkLine(id, locked), id === "mara" ? "mara" : id === "nix" ? "nix" : "narrator");
  add(talkLine(id, holding), id === "mara" ? "mara" : id === "nix" ? "nix" : "narrator");
  add(talkLine(id, opened), id === "mara" ? "mara" : id === "nix" ? "nix" : "narrator");
  add(takeLine(id, locked), "nix");
  add(takeLine(id, holding), "nix");
  add(useLine(id, locked), id === "hatch" ? "narrator" : "nix");
  add(useLine(id, holding), id === "hatch" ? "narrator" : "nix");
  add(useLine(id, opened), id === "hatch" ? "narrator" : "nix");
}

add("You pocket the tag. It is damp, like everything else in your life.", "nix");
add("The lock clicks like it just remembered its job. The hatch grinds open. Mara steps out like this was always the plan.", "narrator");
add(lookLine("hatch", gone), "narrator");
add(useLine("hatch", gone), "narrator");
add(maraGoneLine, "narrator");
add(maraBlocksDoor, "narrator");
add(nextOpening, "narrator");
add(backOutside, "narrator");
for (const id of nextIds) {
  add(lookLine(id, next), "narrator");
  add(talkLine(id, next), id === "mara" ? "mara" : id === "nix" ? "nix" : "narrator");
  add(takeLine(id, next), "nix");
  add(useLine(id, next), "nix");
}

const voiceFor = { narrator: "slt", nix: "rms", mara: "kal" };
const outDirs = [
  new URL("../public/voice/", import.meta.url),
  new URL("../voice/", import.meta.url),
];
for (const outDir of outDirs) {
  mkdirSync(outDir, { recursive: true });
}
const outDir = outDirs[0];

const map = {};
for (const line of lines) {
  const id = createHash("sha1").update(line.text).digest("hex").slice(0, 12);
  const wav = `/tmp/voice-${id}.wav`;
  const ogg = new URL(`${id}.ogg`, outDir);
  const oggCopy = new URL(`${id}.ogg`, outDirs[1]);
  const spoken = line.text.replace(/^Mara:\s*/, "").replace(/^Nix:\s*/, "");
  if (!existsSync(ogg.pathname)) {
    const result = spawnSync("flite", ["-voice", voiceFor[line.kind], "-t", spoken, wav], {
      encoding: "utf8",
    });
    if (result.status !== 0) {
      throw new Error(`flite failed for: ${line.text}\n${result.stderr}`);
    }
    const ff = spawnSync("ffmpeg", ["-y", "-i", wav, "-c:a", "libvorbis", "-q:a", "4", ogg.pathname], {
      encoding: "utf8",
    });
    if (ff.status !== 0) {
      throw new Error(`ffmpeg failed for: ${line.text}\n${ff.stderr}`);
    }
  }
  copyFileSync(ogg.pathname, oggCopy.pathname);
  map[line.text] = `voice/${id}.ogg`;
}

writeFileSync(
  new URL("../src/voice-map.js", import.meta.url),
  `export default ${JSON.stringify(map, null, 2)};\n`,
);
console.log(`Wrote ${lines.length} voice clips`);
