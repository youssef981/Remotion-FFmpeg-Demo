import { execSync } from "child_process";
import { existsSync, mkdirSync } from "fs";

// --- config ---
const COMPOSITIONS = ["Intro", "Skills", "Outro"];
const OUT_DIR = "./out";
const AUDIO = "./assets/audio.mp3"; // drop any MP3 here, or remove audio step

// --- setup ---
if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR);

// --- step 1: render each composition to MP4 ---
console.log(" Rendering compositions...");
for (const id of COMPOSITIONS) {
    console.log(`  → ${id}`);
    execSync(
        `npx remotion render ${id} ${OUT_DIR}/${id}.mp4`,
        { stdio: "inherit" }
    );
}

// --- step 2: create concat list for FFmpeg ---
console.log("\n Concatenating clips...");
const concatList = COMPOSITIONS.map(id => `file '${id}.mp4'`).join("\n");
import { writeFileSync } from "fs";
writeFileSync(`${OUT_DIR}/concat.txt`, concatList);

execSync(
    `ffmpeg -y -f concat -safe 0 -i ${OUT_DIR}/concat.txt -c copy ${OUT_DIR}/merged.mp4`,
    { stdio: "inherit" }
);

// --- step 3: add audio (if file exists) ---
let sourceForOverlay = `${OUT_DIR}/merged.mp4`;

if (existsSync(AUDIO)) {
    console.log("\n Adding audio...");
    execSync(
        `ffmpeg -y -i ${OUT_DIR}/merged.mp4 -i ${AUDIO} \
     -map 0:v:0 -map 1:a:0 \
     -shortest -c:v copy -c:a aac \
     ${OUT_DIR}/merged_audio.mp4`,
        { stdio: "inherit" }
    );
    sourceForOverlay = `${OUT_DIR}/merged_audio.mp4`;
} else {
    console.log("\n  No audio file found at ./assets/audio.mp3 — skipping.");
}

// --- step 4: burn in text overlay ---
console.log("\n  Adding text overlay...");
execSync(
    `ffmpeg -y -i ${sourceForOverlay} \
   -vf "drawtext=text='Youssef Ez-zahnouni':fontsize=28:fontcolor=white@0.7:\
x=w-tw-30:y=h-th-30:box=1:boxcolor=black@0.3:boxborderw=8" \
   -codec:a copy \
   ${OUT_DIR}/final.mp4`,
    { stdio: "inherit" }
);

console.log("\n Done! Output: ./out/final.mp4");