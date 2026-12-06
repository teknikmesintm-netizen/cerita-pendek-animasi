// Cerita Pendek Terbaik untuk Animasi AI — make.fun entry (program/v1).
//
// The entry is one short story in Bahasa Indonesia, at most 1000 characters,
// written to be animated: a flooded village, a girl's paper boats carrying
// messages to her far-away father, a white heron, and a homecoming. The
// program writes the story to /output/entry.txt (the sealed scorer reads it
// from there) and also prints it, so a local run shows exactly what the
// judge will see. 733 characters, verified against the 1000-character cap.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Di desa yang tergenang setiap musim hujan, Lila (9) melipat perahu kertas dari surat-surat ayahnya yang bekerja jauh di seberang laut. Setiap perahu ia beri satu kalimat: \"Ayah, sawah kita sudah hijau lagi.\" \"Ayah, Ibu sudah tidak batuk.\" Suatu sore, banjir datang lebih tinggi dari biasanya dan merenggut semua perahu dari tangannya. Lila menangis — sampai ia melihat seekor bangau putih mendarat di atap rumahnya, membawa selembar kertas basah di paruhnya: gambar perahu kertas, digambar dengan crayon biru. Di baliknya, tulisan tangan ayah: \"Perahumu sampai, Nak. Tahun depan, Ayah yang menjemputmu naik perahu sungguhan.\" Lila tersenyum. Esoknya, ia melipat perahu terbesar yang pernah ia buat — kali ini, untuk ayah yang pulang.";

// Guard: the sealed scorer only accepts 1–1000 characters. Fail loudly
// instead of shipping an over-long story.
if (LINE.length < 1 || LINE.length > 1000) {
  console.error(`entry is ${LINE.length} characters, must be 1-1000`);
  process.exit(1);
}

// The grader hands the program its output directory in
// MAKEFUN_OUTPUT_DIR; locally it defaults to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
