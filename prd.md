# PRD — website portofolio (brutalist developer theme)

## 1. Ringkasan

Website portofolio pribadi untuk developer/programmer. Tujuan: menampilkan profil, skill, proyek, dan cara menghubungi, dengan tema visual brutalist yang punya sentuhan "developer terminal" — bold, kontras tinggi, jujur, tanpa dekorasi berlebihan.

## 2. Tujuan

- Menampilkan identitas profesional secara ringkas dan mudah diingat
- Menonjolkan proyek-proyek terbaik dengan konteks yang jelas (masalah, solusi, tech stack)
- Memberi jalur kontak yang jelas (email, sosial, resume)
- Load cepat, mobile-friendly, aksesibel

## 3. Target pengguna

- Recruiter / hiring manager yang melakukan quick scan (< 30 detik)
- Sesama developer yang ingin lihat detail teknis proyek
- Klien freelance yang ingin menilai kredibilitas

## 4. Struktur halaman (single-page atau multi-page — pilih salah satu)

1. **Header/Nav** — nama/logo, link ke section (work, about, contact), toggle dark mode (opsional)
2. **Hero** — headline singkat, satu kalimat value proposition, CTA ke proyek
3. **About** — cerita singkat, stack teknis, mungkin timeline pengalaman
4. **Projects** — grid kartu proyek (min. 3-6), tiap kartu: nama, deskripsi singkat, tech stack, link demo/repo
5. **Skills** — daftar tech stack dikelompokkan (bahasa, framework, tools)
6. **Contact/Footer** — email, link sosial (GitHub, LinkedIn), tahun/copyright

## 5. Konten yang perlu disiapkan user

- [ ] Nama & tagline singkat
- [ ] Foto/avatar (opsional untuk brutalist — bisa diganti inisial/ASCII)
- [ ] 3-6 proyek: nama, deskripsi 1-2 kalimat, tech stack, link
- [ ] Daftar skill/tools
- [ ] Link kontak (email, GitHub, LinkedIn, dll)
- [ ] Resume/CV (opsional, link download)

## 6. Non-functional requirements

- Responsive: mobile, tablet, desktop
- Performa: Lighthouse score >90 (performance & accessibility)
- Aksesibilitas: kontras warna cukup (walau brutalist, tetap harus AA), alt text di gambar, navigasi keyboard
- SEO dasar: meta title/description, Open Graph tags
- Deploy-ready ke Vercel/Netlify

## 7. Out of scope (v1)

- CMS/admin panel untuk edit konten
- Blog
- Multi-bahasa
- Backend/database (semua konten bisa hardcode/JSON lokal dulu)

## 8. Tech stack yang disarankan

- Next.js (React) + Tailwind CSS
- shadcn/ui sebagai basis komponen (dicustom ke gaya brutalist)
- Deploy: Vercel

## 9. Definition of done

- Semua section di atas ada dan berfungsi
- Responsive di 3 breakpoint utama (mobile/tablet/desktop)
- Tidak ada broken link
- Lulus audit aksesibilitas dasar
- Siap deploy
