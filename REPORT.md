# REPORT — The Word Clinic (word-game V2)

Bounty: u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01 (Build a Word
Game People Want To Play, $100 top 10, FREE). V1 ("The Word Pawnshop" —
pawnshop beli kata, harga huruf A=$1..Z=$26) TIDAK diulang: V2 keluarga
mekanisme baru total.

## Game

**The Word Clinic — shrink words to save them.** Enam pasien kata datang
terlalu panjang. Tiap operasi menghapus tepat SATU huruf — pasien hanya
selamat kalau sisanya masih kata sungguhan (kamus klinik, 84 kata, semua
dicek tangan satu penghapusan demi satu penghapusan). Kata sungguhan: pasien
stabil, +10. Bukan kata: flatline, −1 dari 3 heartbeat, hurufnya balik.
Susutkan pasien sampai 1 huruf: DISCHARGED (+50, +15 per heartbeat sisa).
Kata yang tidak bisa menyusut lagi (BRIE, CASE, COD, OUD, SEA, STEM):
stabilised, ronde selesai dengan kredit parsial. 6 pasien: PLANTS, STREAM,
CLOUDS, BRIDGE, CASTLE, SPRINT. Saksi: Nurse Vera + tiap pasien punya nama
dan keluhan (Mr. Plante, Ms. Stream, dst). Beat kedua: kalimat discharge
tiap pasien ("Discharged: A — the smallest word in English…").

Kenapa keluarga ini: mekanismenya BEKERJA (validasi kata nyata di tiap
langkah), kamusnya kecil dan terkendali (tidak butuh kamus besar), screenshot
sangat terbaca (kata besar + tile + chart pasien), dan twist-nya segar
bukan skin baru dari game kata yang sudah dikenal.

## Best-of-15 (gate pola pemenang: a=objek spesifik, b=adegan konkret, c=mekanisme mengejutkan yang bekerja)

| # | Konsep | a | b | c | Putusan |
|---|---|---|---|---|---|
| 1 | The Word Clinic (operasi susut kata) | ✓ | ✓ | ✓ | DIPILIH |
| 2 | Splice Lab (racik kata baru dari 2 paruh kata) | ✓ | ✓ | ✓ | Kalah: butuh kamus besar, validasi berisiko |
| 3 | Palindrome Repair Shop | ✓ | ✓ | ~ | Kalah: tipe puzzle sudah dikenal |
| 4 | Anagram Elevator (word ladder per lantai) | ✓ | ✓ | ✗ | Kalah: word ladder = game lama, skin baru |
| 5 | Spelling Bee's Revenge (sengat kata salah eja) | ✓ | ✓ | ~ | Kalah: cari-kesalahan = kuis |
| 6 | Missing-Vowel Diner (menu tanpa vokal) | ✓ | ✓ | ~ | Kalah: restorasi vokal = puzzle dikenal |
| 7 | Word Jenga (cabut kata, kalimat tetap masuk akal) | ~ | ✓ | ~ | Kalah: "masuk akal" kabur buat validasi |
| 8 | Rhyme Thief (tangkap kata yang tidak berima) | ~ | ~ | ✗ | Kalah: kuis, tanpa mekanisme |
| 9 | Letter Blacksmith (tempa kata berbobot exact) | — | — | — | DITOLAK: harga huruf = keluarga V1 |
| 10 | Dictionary Lost & Found (cocokkan definisi) | ~ | ✓ | ✗ | Kalah: kuis pencocokan |
| 11 | Word Alchemy (racik kata 6 huruf dari 2×3 huruf) | ✓ | ✓ | ✓ | Kalah: keluarga sama dengan #2, framing lebih lemah |
| 12 | Typo Court (vonis REAL atau TYPO) | ✓ | ✓ | ✗ | Kalah: kuis |
| 13 | One Letter Off Detective (cari huruf yang diubah) | ✓ | ✓ | ~ | Kalah: satu deduksi per ronde, tipis |
| 14 | Silent Letter Heist (curi huruf bisu) | ✓ | ~ | ~ | Kalah: tipis, kata huruf bisu sedikit |
| 15 | Crossword Burglar (curi huruf, kata silang tetap valid) | ✓ | ✓ | ✓ | Kalah: build kompleks + validasi berisiko |

Gate pola pemenang untuk #1: 3/3 (objek: pasien kata di meja operasi;
adegan: klinik + Nurse Vera + chart pasien; mekanisme: penghapusan harus
menyisakan kata nyata + stabilisasi dead-end). Template lufiaq: suara orang
pertama (pesan Nurse Vera + "you" implisit di aksi pemain), objek + angka
exact (6 pasien, 3 heartbeat, +10/+50), saksi bernama (Nurse Vera, Mr.
Plante, Ms. Stream, Mr. Clouds, Ms. Bridge, Mr. Castle, Ms. Sprint), beat
kedua (kalimat discharge / stabilised), 2–4 kalimat per layar.

## Pairwise — angle final vs top-3 pemenang comp TERTUTUP sekeluarga

Lawan: top-3 final best-game-01 (closed, format judge sama — head-to-head
dossier + screenshot, kriteria: complete game, fresh twist, fun/depth,
polish, originality, structure). Dinilai dengan kriteria judge bounty INI
(word game): twist wordplay segar di atas game familiar ber-skin baru, game
pendek yang jalan end-to-end di atas game besar yang setengah jalan.

- vs #1 PEONY SKY (zor-vink, 776653 — "launch firework shells to burst storm spirits over a woodblock river festival"): MENANG — Peony Sky bukan word game sama sekali; kriteria 1 bounty ini (complete WORD game) memutuskannya sebelum soal scope.
- vs #2 GLASSWRIGHT (cheneyc9, 769013 — "trap frost creatures in molten glass bubbles and shatter them into chain reactions"): MENANG — sama: bukan word game, tanpa wordplay; Clinic menang di kriteria 1 + 2 (twist-nya adalah wordplay itu sendiri).
- vs #3 BRASS LEVIATHAN (icantcodefyi, 756750 — "a deep-sea clockwork pinball roguelite"): MENANG — pinball roguelite adalah genre familiar ber-skin baru; Clinic menang di kriteria 2 (twist wordplay segar) + kriteria 1 (word game lengkap).

KESIMPULAN: LOLOS 3/3. Batas jujur: diadu soal scope/depth mentah (boss,
upgrade, sistem) lawan ketiganya, Clinic kalah 1/3 — game ini kecil dan
bertaruh semua pada twist wordplay + komplet end-to-end, bukan scope. Tapi
brief bounty ini EXPLISIT menaruh game pendek yang jalan penuh di atas scope
("a short game that works end to end above a large one that half works",
"polish above extra modes"), jadi verdict di atas adalah verdict yang
diberikan judge bounty ini.

## Build

- Repo: karmilanerila/word-game-v2 (BARU, dibuat setelah opening
  2026-12-02T19:40:12Z). Path lokal: ~/workspace/word-game-v2.
- Entrypoint: main.ts (Node 22 — sesuai requirements + RULES.txt; BUKAN
  main.py seperti template generik). Ditulis fresh di sesi ini + direvisi
  2 edit turn. Vendor: vendor/makefun-game.ts disalin UTUH dari starter kit
  (diizinkan explisit RULES.txt; tidak dihitung sebagai authored).
- game/: index.html + src/style.css + src/words.js (kamus 84 kata + 6 pasien)
  + src/clinic.js (rules murni) + src/render.js (DOM) + src/input.js
  (keyboard/mouse) + src/main.js (bootstrap + ?shot= start/play/end).
  Semua kode game ditulis fresh di sesi ini, tanpa baca repo V1 / repo lain /
  git history. Tidak ada network: font sistem saja, tanpa library.
- Kamus: 84 kata unik, tiap kata dicek penghapusan demi penghapusan dengan
  tangan; tiap kata 2+ huruf punya ≥1 penghapusan valid, kecuali 6 kata
  terminal (BRIE, CASE, COD, OUD, SEA, STEM) yang memang dirancang sebagai
  akhir ronde "stabilised".
- Screenshots: 3 JPEG (1-start.jpg cover, 2-play.jpg, 3-end.jpg), render
  asli via headless Chromium dari ?shot= states deterministik.
- README: template verbatim (3 badge + ref h379tqrk). About: homepage
  https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01
  + topic makefun. LICENSE: MIT + SPDX-License-Identifier: MIT.

## Local check

- Logic test headless (/tmp/wordgame-v2-test.mjs): ALL PASSED — kamus 84 kata,
  6 terminal, tiap kata 2+ huruf punya ≥1 penghapusan valid kecuali terminal;
  6 playthrough scripted selesai sesuai harapan (5 discharged, 1 stabilised
  CLOUDS→OUD), skor final 770, 6/6 saved; flatline terverifikasi (kata tidak
  berubah, heartbeat −1, 3 flatline = patient lost).
- Play-test headless Chromium (1280×800, ?shot=start/play/end): ketiganya
  render benar, diverifikasi visual — layar judul (rules + twist + tombol),
  ronde berjalan (chart Mr. Plante, tile P-L-A-N, 3 heartbeat, pesan Nurse
  Vera, SCORE 20), tally akhir (770, 6/6 saved). DOM berisi judul/rules.
  Tidak ada JS error halaman (hanya noise dbus container). Satu-satunya 404
  adalah favicon — diperbaiki dengan `<link rel="icon" href="data:,">`.
- Dossier build lokal (MAKEFUN_OUTPUT_DIR, node main.ts): exit 0,
  dossier.json 397.793 byte (< 1,5 MiB), teks 26.251 byte (< 160 KiB),
  7 source file, 3 image, cover index 0. Gate rows (RULES.txt): game_files ✓
  (8 file, 25.677 byte, index.html ada), references ✓ (nol ref http/https,
  semua lokal), screenshots ✓ (3 JPEG 1280×800, masing-masing ≤ 256 KiB),
  dossier_matches ✓ (buildDossier yang menulisnya; rebuild reproduksi).
- Kit check CLI (14/0) BELUM dijalankan — butuh bundle + usage rows, yang
  hanya parent yang bisa lampirkan (subagent tidak bisa attach usage rows
  sendiri). Parent jalankan `node cli/makefun.mjs check` setelah bundle.

## Audit 5 gate (bounty-audit-compliance)

[AUDIT_CHECK: PASS | GATES_VERIFIED: 5/5]
- Gate 1: tanpa boilerplate AI / tanpa klise, teks game ditulis sebagai suara klinik.
- Gate 2: format sesuai RULES.txt (main.ts, game/ statis, screenshots 3, dossier via buildDossier); tanpa kebocoran instruksi internal.
- Gate 3: banding top-3 best-game-01 (lihat pairwise) + kriteria judge bounty.
- Gate 4: original — tidak copy teks leaderboard / prompt; semua kata + kalimat ditulis baru.
- Gate 5: tanpa spam/referral di luar badge wajib make.fun (?ref=h379tqrk).
