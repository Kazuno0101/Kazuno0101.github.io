# DESIGN.md — brutalist developer theme

## Prinsip desain

1. **Jujur, bukan dekoratif** — tidak ada gradient, shadow lembut, atau animasi berlebihan. Yang terlihat adalah struktur aslinya.
2. **Kontras tinggi** — hitam/putih sebagai basis, satu-dua warna aksen solid.
3. **Border tebal sebagai pengganti spacing halus** — elemen dipisahkan oleh garis tegas, bukan whitespace lembut.
4. **Tipografi sebagai elemen visual utama** — ukuran besar, tebal, kadang campur monospace untuk sentuhan "kode".
5. **Sudut tajam** — tidak ada border-radius (kecuali disengaja untuk 1-2 elemen sebagai aksen).

## Warna

| Nama                      | Hex                          | Penggunaan                  |
| ------------------------- | ---------------------------- | --------------------------- |
| Background                | `#FFFFFF`                    | Base background             |
| Ink (teks utama & border) | `#0A0A0A`                    | Teks, border, garis pemisah |
| Muted                     | `#6B6B6B`                    | Teks sekunder, label        |
| Accent primary            | `#F2B705` (amber)            | CTA, highlight, badge       |
| Accent secondary          | `#E14434` (coral/merah bata) | Kartu proyek, hover state   |
| Dark mode bg              | `#0A0A0A`                    | Jika pakai dark mode        |
| Dark mode ink             | `#F5F5F0`                    | Teks di dark mode           |

Aturan: maksimal 2 warna aksen aktif dalam satu layar. Jangan campur lebih dari itu supaya tetap terasa "brutalist" bukan "colorful".

## Tipografi

- **Heading**: sans-serif tebal, ukuran besar (misal `Space Grotesk`, `General Sans`, atau `Inter` weight 500-700). h1: 40-56px, h2: 28-32px, h3: 20-22px.
- **Body**: sans-serif reguler, 16px, line-height 1.6.
- **Aksen/label/kode**: monospace (`JetBrains Mono`, `IBM Plex Mono`), dipakai untuk nav label, tag tech stack, prompt-style text (`$ whoami`, `// about`).
- Semua teks **sentence case**, hindari ALL CAPS kecuali untuk logo/badge kecil yang disengaja.

## Border & spacing

- Border standar: `3px solid` warna ink
- Border-radius: `0px` di semua elemen (default), kecuali badge/pill kecil yang sengaja dibuat kontras
- Spacing dasar pakai kelipatan 8px (8, 16, 24, 32, 48px)
- Section dipisah dengan border tebal, bukan margin besar

## Komponen

### Nav

Bar horizontal, border-bottom tebal, logo/nama di kiri (bisa monospace), link menu di kanan.

### Hero

Prompt-style label kecil (`$ whoami`) di atas headline besar. Headline 2 baris maksimal. CTA button dengan border tebal, tanpa radius, background warna aksen.

### Project card

Grid 2-3 kolom (mobile: 1 kolom). Tiap kartu:

- Border tebal
- Warna latar aksen bergantian (amber/coral/putih) — bukan acak, tapi konsisten per kategori
- Label nomor proyek (`01 / project`) dalam monospace
- Judul proyek besar
- Tech stack sebagai tag kecil monospace di bagian bawah

### Tombol

Border 3px, tanpa radius, background solid saat primary, transparent + border saat secondary. Hover: invert warna (bg jadi ink, teks jadi putih) — bukan shadow atau opacity fade.

### Footer

Border-top tebal, layout flex justify-between, teks kecil monospace untuk copyright.

## Motion

- Minim animasi. Kalau ada, gunakan transisi cepat (100-150ms) dan tegas — misal invert warna saat hover, bukan fade halus.
- Tidak ada parallax atau scroll-reveal yang rumit; kalau mau tambah "hidup", cukup translate kecil (2-4px) saat hover pada kartu.

## Aksesibilitas

- Pastikan kontras teks vs background minimal AA (rasio 4.5:1) — warna amber di atas putih perlu dicek, mungkin butuh versi lebih gelap untuk teks.
- Semua warna aksen harus tetap punya alternatif teks yang kontras (jangan taruh teks putih di atas amber terang).
- Fokus state harus terlihat jelas (border tebal berubah warna saat :focus-visible).
