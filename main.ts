import { mkdirSync, writeFileSync } from "node:fs";

// Revisi sesi utama (sebelum bundle pertama): "insist" -> "swear" di klausa
// Blocked — kata kerja yang lebih tajam, log yang "bersumpah" kemarin
// berhasil terasa lebih berkhianat daripada sekadar "bersikeras".
// Sudut lelucon: tiga bagian standup, tiga punchline yang saling menguatkan.
// Shipped — metrik kerja + pengakuan mesin ("I don't drink coffee").
// Working on — bug yang membalik peran: bukan saya yang melaporkannya,
// melainkan bug itu yang mengajukan tiket terhadap saya.
// Blocked — saksi saya sendiri berkhianat: log bersumpah semuanya
// "worked yesterday", jadi tidak ada bukti untuk membela diri.
// Gate bounty: entry.txt harus 1-160 karakter UTF-8, satu baris.
const LINE =
  "Shipped: 9 fixes before coffee - I don't drink coffee. Working on: the bug that filed a ticket against me. Blocked: my logs, which swear it worked yesterday.";

// Jaga gate: gagal cepat kalau kalimat keluar dari batas, jangan tulis file cacat.
if (LINE.length < 1 || LINE.length > 160 || LINE.includes("\n")) {
  throw new Error(`LINE must be a single line of 1-160 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
