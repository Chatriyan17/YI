// The film's sounds come from SFX Kit by Wyzowl (320 effects, CC0), as packed on npm. Only the ones the
// script uses are kept, in assets/sfx/ (not committed: this fetches them again, pinned by hash).
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";

const PACK = "https://registry.npmjs.org/@fastmotion/sfx/-/sfx-0.7.0.tgz";
const HASH = "sha512-HsjnggdW4k6iZWdWO1Pu1N2jGZm+h7nEI8u7zry20z0G8ftqa7U2R5FEy02jtCbKR3Z+S3cRDS+rCxHPPu2PHQ==";

/** makes sure every id is in dir; returns {id: {duration, sync, lufs}} */
export function sounds(ids, dir) {
  const list = dir + "sounds.json", have = existsSync(list) ? JSON.parse(readFileSync(list)) : {};
  if (ids.some((id) => !have[id] || !existsSync(`${dir}${id}.flac`))) {
    const tmp = mkdtempSync(tmpdir() + "/sfx-");
    try {
      execFileSync("curl", ["-sSfL", "-m", "180", "-o", tmp + "/p.tgz", PACK]);
      if ("sha512-" + createHash("sha512").update(readFileSync(tmp + "/p.tgz")).digest("base64") !== HASH) throw new Error("the sound pack is not the one this film was made with");
      execFileSync("tar", ["-xzf", tmp + "/p.tgz", "-C", tmp, "--no-same-owner"]);
      const all = new Map(JSON.parse(readFileSync(tmp + "/package/sounds.json")).sounds.map((s) => [s.id, s]));
      ids.forEach((id) => {
        const s = all.get(id); if (!s || !/^sounds\/[a-z-]+\/[a-z0-9-]+\.flac$/.test(s.file)) throw new Error("no sound " + id);
        copyFileSync(`${tmp}/package/${s.file}`, `${dir}${id}.flac`); have[id] = { duration: s.duration, sync: s.sync.at, lufs: s.level.lufs };
      });
    } finally { rmSync(tmp, { recursive: true, force: true }); }
  }
  const used = Object.fromEntries([...ids].sort().map((id) => [id, have[id]]));
  writeFileSync(list, JSON.stringify(used, null, 1) + "\n");
  return used;
}
