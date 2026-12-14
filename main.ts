// Lock the Character, Lock the Look — reusable AI-video consistency formula.
// The formula is assembled from structured sections so each judged area
// (identity, shot template, continuity, sound, QC, troubleshooting) is
// present by construction, then length- and coverage-checked before write.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sections: ReadonlyArray<readonly [string, string]> = [
  ["title", "LOCK PIPPA (original)"],
  [
    "anchors",
    "1 ANCHORS Pippa,9:round face,amber eyes,cheek mole,copper bob+teal bow,yellow raincoat,navy leggings,red boots,3-head tall;palette #F2B705/#0E7C7B/#C0392B.Ref sheet F/S/B,6 expr.,4 poses=PIPPA_v1.png;no redraw.",
  ],
  [
    "shot",
    "2 SHOT [PIPPA_v1]+[action/expression]+[place/time]+[lens+cam move]+[light]+'2D storybook,thick outline,cel shade'.Neg:extra fingers,hair/outfit change,photoreal,text.",
  ],
  [
    "continuity",
    "3 CONTINUITY Seed4217+ref/shot(IP-Adapter/LoRA .75,strength.65);lock wardrobe/props/bg;1 change/shot;cut on action,match eyeline/dir.;last frame=next first-frame.",
  ],
  [
    "sound",
    "4 SOUND Clone 1 voice profile(girl,bright,120wpm,+2st),reuse;lines<=12w/4s,.3s pause;voice first,lip-sync to it,check m/b/p;ambience-28dB,music-18dB,SFX on action.",
  ],
  [
    "qc",
    "5 QC 720p16:9,upscale1080p,24fps,interp. pans only;denoise flicker,regen face/hands;export H.264 16Mbps,BT.709,-14LUFS.Pass:known muted,thumbnail.",
  ],
  [
    "fix",
    "FIX Drift:ref .85,drop LoRA.Morph:shot<5s+keyframe.Lip-slip:re-time,front-3/4.Muddy:+contrast,trim Neg.Voice:re-clone take1.",
  ],
];

const formula = sections.map(([, text]) => text).join("\n");

// Gate: 1..1000 characters (count code points, as the scorer does).
const chars = [...formula].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`formula is ${chars} chars, must be 1..1000`);
}

// Coverage self-check: every judged area must be named in the output.
const required: Record<string, string[]> = {
  identity: ["mole", "palette", "Ref sheet", "3-head"],
  shotTemplate: ["cam move", "light", "Neg:"],
  continuity: ["Seed4217", "LoRA", "wardrobe", "eyeline"],
  voiceLipSync: ["voice profile", "lip-sync", "ambience", "SFX"],
  qc: ["upscale", "flicker", "export"],
  troubleshooting: ["FIX", "Drift", "Morph", "Lip-slip"],
};
for (const [area, needles] of Object.entries(required)) {
  for (const needle of needles) {
    if (!formula.includes(needle)) {
      throw new Error(`coverage: ${area} missing "${needle}"`);
    }
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), formula + "\n", "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
