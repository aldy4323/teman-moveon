# PRODUCT REQUIREMENT DOCUMENT (PRD v2.0)
## Teman Move On — Emotional Recovery, Guided Journaling, & Self-Growth Ecosystem

**Versi:** 2.0 (Rebranded & Refactored)  
**Status:** Ready for Development / Antigravity Execution  
**Target Release:** MVP Q3 2026  
**Author:** Lead Product Manager / Founder  
**Domain:** Mental Health, Life Coaching, & Emotional Wellness SaaS  

---

## 1. Visi Produk & Ringkasan Eksekutif

**Teman Move On** adalah ekosistem pemulihan emosional mandiri (*self-guided recovery platform*), jurnal emosi terstruktur berbasis R.A.S.A Framework, serta platform pendampingan eksklusif[cite: 5]. Aplikasi ini dirancang khusus untuk membantu perempuan yang sedang mengalami krisis emosi, trauma hubungan, kecemasan, overthinking, atau kesulitan melepaskan kenangan masa lalu (*move on*).

> **Problem Statement:**  
> Perempuan yang sedang berjuang melepaskan masa lalu atau menyembuhkan luka batin sering kali mengalami serangan emosi intens di jam-jam rentan (seperti tengah malam) di mana tidak ada pendampingan langsung[cite: 1, 3, 5]. Mereka membutuhkan intervensi cepat yang aman, terstruktur, privat, tanpa hambatan login yang rumit saat krisis, serta jalur pemulihan jangka panjang melalui modul pembelajaran dan mentoring privat[cite: 1, 3, 5].

---

## 2. Rebranding Context & Design System Standard

Aplikasi ini mengalami **Rebranding Total** dari nama sebelumnya (*Teman Pulih*) menjadi **Teman Move On** untuk menyelaraskan dengan kepemilikan merek legal/HAKI dan ekosistem asli platform.

### Visual Identity & Palette Adaptation (Tailwind CSS v4)
Skema warna UI disesuaikan dari tone dingin (*Teal/Lavender*) menjadi tone hangat yang terinspirasi dari logo **Teman Move On** (menyimbolkan harapan, energi hangat, dan keberanian melangkah maju):

* **Primary Accent (Sunset Gold / Warm Amber):** `#F59E0B` / `#D97706` — Digunakan pada tombol utama, active tab, status badges, dan elemen interaktif utama.
* **Secondary Accent (Soft Coral / Warm Peach):** `#FF8A65` / `#FDBA74` — Digunakan pada latar kartu secondary, highlight, dan aksen lembut.
* **SOS Emergency Accent (Vibrant Coral Red):** `#EF4444` — Digunakan khusus untuk pemicu darurat pertolongan emosi instan (SOS)[cite: 1, 3, 5].
* **Background Base (Warm Off-White / Cream):** `#FAFAF9` — Warna dasar latar belakang aplikasi agar mata pengguna tidak cepat lelah (menghindari kontras putih terang yang menyilaukan)[cite: 1, 3].
* **Dark Neutral (Warm Charcoal):** `#1C1917` — Digunakan pada komponen dark mode, header darurat, dan teks utama dengan keterbacaan tinggi[cite: 1, 3].

---

## 3. Indicator Keberhasilan (OKRs & KPIs)

| Kategori Metric | Indikator Utama (KPI) | Target MVP |
|---|---|---|
| **User Engagement** | Completion Rate Fitur "SOS First-Aid" saat dipicu[cite: 1, 3] | > 85% pengguna menyelesaikan audio/breathing guide |
| **Retention Rate** | 7-Day Active Retention Rate untuk Mood Journaling[cite: 1, 3] | > 45% pengguna aktif mencatat mood min. 3x seminggu |
| **User Efficacy** | Penurunan skala intensitas emosi (Post-Session Mood Delta)[cite: 1, 3, 5] | Rata-rata penurunan skala cemas/sedih sebesar -2.5 poin[cite: 1, 3, 5] |
| **Conversion Rate** | Conversion Rate pengguna gratis ke Premium Membership & Privat Booking[cite: 3, 5] | 5 - 8% dari pengguna aktif bulanan[cite: 1, 3] |

---

## 4. Persyaratan Modul & Fitur (Functional Requirements)

### Module 1: Emergency First-Aid (Pertolongan Pertama Emosi 24/7)
* **FA-01: SOS Button 1-Click Access** [Priority: P0 - Critical]
  * *User Story:* Sebagai pengguna yang sedang cemas/panik, saya ingin menekan 1 tombol darurat untuk langsung masuk ke sesi penenangan tanpa hambatan login/PIN[cite: 1, 3, 5].
  * *Acceptance Criteria:* Tombol menyolok berwarna Coral Red (`#EF4444`), render time < 1 detik, bypassing PIN lock saat krisis[cite: 1, 3, 5].
* **FA-02: Interactive 4-7-8 Breathing Visualizer** [Priority: P0 - Critical]
  * *User Story:* Sebagai pengguna, saya ingin mengikuti visualisasi pernapasan (4-7-8) untuk meredakan detak jantung[cite: 1, 3, 5].
  * *Acceptance Criteria:* Lingkaran animasi membesar (Tarik 4s), menahan (Tahan 7s), dan mengecil (Hembus 8s) dengan warna Sunset Gold/Amber.
* **FA-03: Audio Guided Release Player** [Priority: P1 - High]
  * *User Story:* Sebagai pengguna, saya ingin mendengarkan audio penuntun relaksasi emosi sesuai perasaan saya[cite: 1, 3, 5].
  * *Acceptance Criteria:* Pilihan track (Cemas/Panik, Marah/Sesak, Sedih/Kesepian) dengan audio player internal yang mulus[cite: 3, 5].

### Module 2: Smart Mood Journal & R.A.S.A Framework
* **MJ-01: Mood & Intensity Picker** [Priority: P0 - Critical]
  * *User Story:* Sebagai pengguna, saya ingin memilih emosi harian dan menggeser intensitasnya (skala 1-10)[cite: 1, 3, 5].
  * *Acceptance Criteria:* Picker visual badge emosi & slider interaktif dengan indikator warna dinamis.
* **MJ-02: Guided R.A.S.A Journaling Prompts** [Priority: P1 - High]
  * *User Story:* Sebagai pengguna, saya ingin diberikan pertanyaan pemandu berdasar teknik coaching R.A.S.A (*Receive, Appreciate, Summarize, Action*)[cite: 1, 3, 5].
  * *Acceptance Criteria:* Pertanyaan dinamis menyesuaikan mood terpilih dan form input teks terenkripsi[cite: 1, 3].
* **MJ-03: Post-Session Emotion Rating & Mood Delta** [Priority: P1 - High]
  * *User Story:* Sebagai pengguna, saya ingin mencatat kembali intensitas emosi setelah journaling untuk melihat efektivitasnya[cite: 1, 3, 5].
  * *Acceptance Criteria:* Visualisasi komparasi skor emosi sebelum dan sesudah (kalkulasi poin penurunan cemas/sedih)[cite: 1, 3, 5].

### Module 3: Guided Move On Journey & Community
* **MEM-01: Guided Move On Journey Modules** [Priority: P1 - High]
  * *User Story:* Sebagai member, saya ingin mengakses modul materi video/audio pemulihan bertahap (misal: *7 Days to Move On & Reclaim Your Power*)[cite: 3, 5].
  * *Acceptance Criteria:* Daftar modul terstruktur dengan indikator status (*Completed*, *In-Progress*, *Locked*)[cite: 3, 5].
* **MEM-02: Private Mentoring Booking Gateway** [Priority: P1 - High]
  * *User Story:* Sebagai pengguna yang butuh bimbingan mendalam, saya ingin melakukan reservasi sesi privat langsung bersama Coach/Terapis[cite: 3, 5].
  * *Acceptance Criteria:* Portal informasi program konsultasi privat 1-on-1 dengan direct CTA ke WhatsApp Onboarding / Mayar Payment Gateway[cite: 3, 5].
* **MEM-03: Exclusive Community Support Wall** [Priority: P2 - Medium]
  * *User Story:* Sebagai pengguna, saya ingin berbagi pengalaman dan saling memberikan dukungan di forum anonim tanpa nama[cite: 3, 5].
  * *Acceptance Criteria:* Support wall dengan fitur posting anonim dan tombol apresiasi dukungan (*"Saling Peluk"*)[cite: 3, 5].

### Module 4: AI Life Coach Consultation (24/7)
* **AI-01: R.A.S.A-Trained AI Chatbot** [Priority: P1 - High]
  * *User Story:* Sebagai pengguna, saya ingin berkonsultasi 24/7 dengan AI yang merespon secara empatis berbasis R.A.S.A Framework[cite: 5].
  * *Acceptance Criteria:* Batasan durasi/kuota sesi harian berdasarkan tier membership (Free, Starter, Basic, Premium)[cite: 5], countdown timer, dan peringatan "5 Menit Terakhir".

### Module 5: Security, Analytics, & Safety
* **SEC-01: Privacy Lock (PIN & Reset via OTP)** [Priority: P0 - Critical]
  * *User Story:* Sebagai pengguna, saya ingin aplikasi terkunci rapat dan ada cara memulihkan PIN jika lupa[cite: 1, 3, 5].
  * *Acceptance Criteria:* Pengaturan PIN 4 angka, enkripsi data jurnal, dan alur "Lupa PIN? Reset via Email OTP"[cite: 1, 3, 5].
* **PA-01: Progress Analytics & Mood Delta History** [Priority: P1 - High]
  * *User Story:* Sebagai pengguna, saya ingin melihat grafik tren suasana hati saya selama 7–30 hari terakhir[cite: 1, 3, 5].
  * *Acceptance Criteria:* Recharts bar/line graph bersih dengan tampilan dominasi emosi dan streak tracker[cite: 3, 5].

---

## 5. Perbaikan Keamanan & Arsitektur Backend (Audit Fixes)

Berdasarkan laporan audit teknikal independen, versi PRD v2.0 ini mewajibkan penyelesaian celah keamanan berikut[cite: 5]:

1. **Secret Key Isolation:** Memindahkan `MAYAR_API_KEY` dan Supabase Service Role Key dari client-side bundle ke environment variable server-side[cite: 5].
2. **Anti-Forgery Payment Logic:** Menghapus toleransi aktivasi tier berdasarkan query parameter URL (`?payment=success`). Status keanggotaan hanya aktif setelah verifikasi webhook[cite: 5].
3. **Webhook HMAC Signature Verification:** Mengaktifkan validasi signature HTTP Header pada route `/api/webhooks/mayar` untuk mencegah injection request palsu[cite: 5].
4. **Realtime Presence Optimization:** Mengganti mekanisme `UPDATE profiles` berkala (polling DB 5 detik) dengan Supabase Realtime Broadcast / Presence Channel untuk menghemat IOPS database[cite: 5].
5. **Database Role Enforcement:** Menghapus hardcoded admin email check (`aldyaksan@gmail.com`) pada frontend dan menerapkan pengecekan via Supabase RLS `user_roles`[cite: 5].
6. **Automated Downgrade Cron Job:** Menjalankan Supabase `pg_cron` / Edge Function harian untuk mengurus ekspirasi membership secara terintegrasi[cite: 5].

---

## 6. Structure & Tech Stack

* **Frontend Framework:** TanStack Start (React 19, Vite, TanStack Router)[cite: 5]
* **Styling & UI Components:** Tailwind CSS v4 + Radix UI + Lucide Icons[cite: 5]
* **State & Data Visuals:** Recharts + Zustand / React Context API[cite: 1, 5]
* **Backend & Database:** Supabase PostgreSQL (Auth, Row Level Security, Realtime Channels)[cite: 5]
* **Integrasi Third-Party:** Mayar.id Payment Gateway & Google Gemini AI API (`gemini-flash-latest`)[cite: 5]

---

## 7. Sitemap & Navigasi Utama (5 Tabs Layout)

```text
[ Splash / Auth Screen ] -> [ PIN Gate Verification ] (SEC-01)[cite: 5]
                                  │
 ┌────────────────────────────────┼────────────────────────────────┐
 │                                │                                │
 ▼                                ▼                                ▼
[ Tab 1: Beranda ]       [ Tab 2: Modul ]                [ Tab 3: SOS ]
 ├── Quick SOS Banner     ├── 7-Day Move On Journey       ├── 4-7-8 Breathing Guide
 ├── Daily Check-in       └── Audio/Video Player          └── Audio Guided Release
 ├── Active Module Card
 └── Quick Exercises
                                  │
 ┌────────────────────────────────┴────────────────────────────────┐
 │                                                                 │
 ▼                                                                 ▼
[ Tab 4: Komunitas ]                                      [ Tab 5: Tren ]
 ├── Anonymous Support Wall                                ├── 7-30 Days Mood Chart
 └── "Saling Peluk" Reaction                               ├── Mood Delta Score
                                                           └── Private Mentoring Gateway