import { createFileRoute } from "@tanstack/react-router";
import {
  ShieldCheck,
  HeartPulse,
  NotebookPen,
  Sparkles,
  Users,
  Lock,
  Leaf,
  Star,
  ArrowRight,
  MessageCircle,
  Fingerprint,
  Waves,
  BrainCircuit,
  Heart,
} from "lucide-react";
import { BreathingWidget } from "@/components/landing/BreathingWidget";
import { PainCards } from "@/components/landing/PainCards";
import { FreeOffer } from "@/components/landing/FreeOffer";
import { Testimonials } from "@/components/landing/Testimonials";
import { RasaFramework } from "@/components/landing/RasaFramework";
import { CommunityWallPreview } from "@/components/landing/CommunityWallPreview";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Teman Move On — Ruang Aman Pemulihan Emosional & Self-Growth Ecosystem" },
      {
        name: "description",
        content:
          "Jurnal emosi terstruktur R.A.SA Framework, SOS pertolongan pertama panik 24/7, AI Life Coach, dan 7-Day Move On Journey. Aman, privat, dan terenkripsi.",
      },
      { property: "og:title", content: "Teman Move On — Ruang Aman Pemulihan Emosional & Self-Growth Ecosystem" },
      {
        property: "og:description",
        content:
          "Jurnal emosi terstruktur R.A.S.A Framework, SOS pertolongan pertama panik 24/7, AI Life Coach, dan 7-Day Move On Journey. Aman, privat, dan terenkripsi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5 group">
          <div className="relative overflow-hidden rounded-full border-2 border-amber-400/60 bg-zinc-900 p-0.5 shadow-sm transition group-hover:scale-105">
            <img src="/logo-icon.png" alt="Teman Move On Community" className="h-9 w-9 object-cover rounded-full" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-base font-extrabold tracking-tight text-foreground">Teman Move On</span>
            <span className="font-script text-sm font-bold text-amber-500 tracking-wide">Community</span>
          </div>
        </a>
        <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground lg:flex">
          <a href="#rasa" className="hover:text-amber-600 dark:hover:text-amber-400 transition">R.A.S.A Framework</a>
          <a href="#fitur" className="hover:text-amber-600 dark:hover:text-amber-400 transition">Fitur PRD</a>
          <a href="#demo" className="hover:text-amber-600 dark:hover:text-amber-400 transition">Demo SOS 24/7</a>
          <a href="#komunitas" className="hover:text-amber-600 dark:hover:text-amber-400 transition">Saling Peluk</a>
          <a href="#mentoring" className="hover:text-amber-600 dark:hover:text-amber-400 transition">Private 1-on-1</a>
        </nav>
        <a
          href="/auth"
          className="rounded-full bg-amber-500 hover:bg-amber-600 px-5 py-2 text-xs font-bold text-amber-950 shadow-sm transition hover:brightness-105 active:scale-95"
        >
          Masuk / Daftar
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-hero-gradient">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-12 sm:px-6 md:grid-cols-2 md:items-center md:gap-10 md:pb-24 md:pt-20">
        <div className="animate-[fade-up_0.7s_ease-out_both]">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-bold text-amber-700 dark:text-amber-300 sm:text-sm shadow-xs">
            🌿 <span className="font-script text-base font-bold text-amber-600 dark:text-amber-400">Teman Move On Community</span> — Ruang Aman Pemulihan Emosional
          </span>
          <h1 className="mt-5 font-display text-4xl font-black leading-[1.15] tracking-tight sm:text-5xl md:text-6xl">
            Pulihkan Luka Batin & <span className="text-gradient-brand">Ambil Alih Kendali</span> Emosimu
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Aplikasi jurnal emosi terstruktur berbasis R.A.S.A Framework, pertolongan pertama saat panik 24/7, dan modul pemulihan bertahap dalam satu tempat yang aman & privat.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
            <a
              href="/auth"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 hover:bg-amber-600 px-7 py-3.5 text-sm font-bold text-amber-950 shadow-[var(--shadow-soft)] transition hover:brightness-110 sm:text-base"
            >
              Mulai Pemulihan Gratis <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#demo"
              className="group relative inline-flex items-center justify-center gap-2 rounded-full bg-sos px-6 py-3.5 text-sm font-bold text-sos-foreground animate-[sos-pulse_2s_ease-in-out_infinite] sm:text-base"
            >
              🆘 Butuh Penenangan Cepat? (SOS)
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <div className="flex -space-x-2">
              {["#F59E0B", "#FF8A65", "#2BB49E", "#EF4444"].map((c) => (
                <span
                  key={c}
                  className="grid h-8 w-8 place-items-center rounded-full border-2 border-background text-[10px] font-bold text-white shadow-xs"
                  style={{ backgroundColor: c }}
                >
                  ♥
                </span>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Dipercaya oleh 1,000+ perempuan</span> dalam perjalanan pulih.
            </p>
          </div>
        </div>

        <div className="animate-[fade-up_0.9s_ease-out_both]">
          <BreathingWidget />
        </div>
      </div>
    </section>
  );
}

function ProblemSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">Kamu Tidak Sendiri</p>
        <h2 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl">
          Pernahkah Kamu Merasakan Ini di Tengah Malam?
        </h2>
        <p className="mt-4 text-muted-foreground">
          Perasaan ini nyata — dan ada cara yang lebih lembut untuk melewatinya.
        </p>
      </div>
      <div className="mt-12">
        <PainCards />
      </div>
    </section>
  );
}

function RasaSection() {
  return (
    <section id="rasa" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <RasaFramework />
    </section>
  );
}

const FEATURES = [
  {
    icon: HeartPulse,
    tag: "FA-01 · FA-03",
    title: "Emergency Emotional First-Aid 24/7",
    body: "Visualizer nafas 4-7-8 interaktif + panduan audio grounding saat serangan panik menyerang tanpa perlu bypass PIN.",
    color: "from-sos/20 to-orange-500/10",
  },
  {
    icon: NotebookPen,
    tag: "MJ-01 · MJ-03",
    title: "Smart Mood Journal & R.A.S.A",
    body: "Track intensitas mood 1-10, coaching prompt terpandu R.A.S.A, dan perbandingan skor sebelum-sesudah sesi (Mood Delta).",
    color: "from-amber-500/20 to-rose-500/10",
  },
  {
    icon: BrainCircuit,
    tag: "AI-01",
    title: "AI Life Coach & Counsel 24/7",
    body: "Konsultasi empatis 24/7 bersama AI pendamping yang terlatih berbasis R.A.S.A Framework.",
    color: "from-rose-500/20 to-amber-500/10",
  },
  {
    icon: Sparkles,
    tag: "MEM-01",
    title: "Guided Healing Path 7 Hari",
    body: "Modul materi audio & video pemulihan bertahap (7 Days to Move On & Reclaim Your Power).",
    color: "from-amber-500/15 to-rose-500/10",
  },
  {
    icon: Users,
    tag: "MEM-03",
    title: "Komunitas 'Saling Peluk'",
    body: "Support wall anonim untuk berbagi cerita dan menerima virtual hug dari sesama pejuang.",
    color: "from-rose-500/15 to-amber-500/10",
  },
  {
    icon: Lock,
    tag: "SEC-01",
    title: "Privacy Lock Guarantee",
    body: "PIN 4-digit, reset via Email OTP, dan jurnal terenkripsi end-to-end. Milikmu, 100% rahasia.",
    color: "from-amber-500/15 to-rose-500/10",
  },
];

function Features() {
  return (
    <section id="fitur" className="bg-gradient-to-b from-background via-amber-500/5 to-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">Ekosistem PRD v2.0</p>
          <h2 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl">
            Semua yang kamu butuhkan untuk pulih — di satu tempat aman.
          </h2>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className={`group relative overflow-hidden rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-[var(--shadow-soft)] sm:p-7`}
              >
                <div className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${f.color} opacity-60 blur-3xl transition group-hover:opacity-100`} />
                <div className="relative">
                  <div className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-amber-500 text-amber-950 dark:text-amber-100 shadow-sm">
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className="mt-5 text-[10px] font-extrabold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                    {f.tag}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-foreground">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CommunitySection() {
  return (
    <section id="komunitas" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <CommunityWallPreview />
    </section>
  );
}

function DemoSection() {
  return (
    <section id="demo" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-sos/15 px-3.5 py-1.5 text-xs font-bold text-sos">
            🆘 Pertolongan Pertama · FA-02
          </span>
          <h2 className="mt-4 font-display text-3xl font-black tracking-tight sm:text-4xl">
            Tenangkan dirimu dalam <span className="text-gradient-coral">2 menit</span> — tanpa perlu sign up.
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Teknik 4-7-8 secara klinis membantu menurunkan detak jantung dan mengaktifkan sistem saraf parasimpatik. Cocok saat:
          </p>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              "Panic attack mendadak di tengah malam",
              "Overthinking yang membuat sesak dada sebelum tidur",
              "Serangan cemas sebelum pertemuan penting",
              "Trigger emosional dari kenangan masa lalu",
            ].map((x) => (
              <li key={x} className="flex items-start gap-2.5">
                <Star className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                <span className="text-foreground/90">{x}</span>
              </li>
            ))}
          </ul>
        </div>
        <BreathingWidget />
      </div>
    </section>
  );
}

function MentoringSection() {
  return (
    <section id="mentoring" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-amber-500/30 bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 p-8 text-amber-950 shadow-[var(--shadow-soft)] sm:p-12 md:p-16">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange-400/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-rose-400/30 blur-3xl" />
        <div className="relative grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-950/15 px-3 py-1 text-xs font-bold text-amber-950">
              MEM-02 · Private Mentoring Gateway
            </span>
            <h2 className="mt-4 font-display text-3xl font-black tracking-tight sm:text-4xl text-amber-950">
              Butuh Konsultasi Privat 1-on-1 Lebih Dalam?
            </h2>
            <p className="mt-4 max-w-xl text-amber-950/90 leading-relaxed font-medium">
              Sesi bimbingan privat mendalam bersama Professional Life Coach & Certified Clinical Hypnotherapist untuk kamu yang siap menyembuhkan luka batin sepenuhnya.
            </p>
            <a
              href="https://wa.me/6281234567890?text=Halo%20Teman%20Move%20On%2C%20saya%20ingin%20menjadwalkan%20konsultasi%20privat%201-on-1."
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-zinc-900 px-7 py-4 text-sm font-bold text-white shadow-xl transition hover:scale-[1.02] sm:text-base"
            >
              <MessageCircle className="h-5 w-5 text-amber-400" />
              Jadwalkan Konsultasi Privat via WhatsApp
            </a>
          </div>
          <ul className="space-y-4">
            {[
              { t: "Pre-consultation Screening", d: "Sesi terarah sesuai peta kebutuhan emosimu." },
              { t: "Structured Emotional Release", d: "Protokol hypnotherapy & coaching teruji." },
              { t: "100% High Privacy Guaranteed", d: "Seluruh percakapan terlindungi konfidensial." },
            ].map((x) => (
              <li key={x.t} className="rounded-2xl bg-amber-950/10 p-4.5 backdrop-blur-sm border border-amber-950/10">
                <p className="font-display font-bold text-amber-950">{x.t}</p>
                <p className="mt-1 text-xs text-amber-950/80">{x.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function FreeOfferSection() {
  return (
    <section id="gratis" className="bg-gradient-to-b from-background to-amber-500/5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FreeOffer />
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">Kisah Komunitas</p>
        <h2 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl">
          Perempuan yang Lebih Dulu Memilih untuk Pulih
        </h2>
      </div>
      <div className="mt-12">
        <Testimonials />
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section id="cta" className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 sm:pb-28">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-background to-rose-500/10 p-8 text-center shadow-[var(--shadow-soft)] sm:p-12 md:p-14">
        <Leaf className="mx-auto h-10 w-10 text-amber-500" />
        <h2 className="mt-4 font-display text-3xl font-black tracking-tight sm:text-4xl">
          Kamu Layak Sembuh — Dengan Cara yang Lembut.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground text-sm sm:text-base">
          Mulai perjalanan pemulihan emosionalmu hari ini. Gratis 100%, tanpa kartu kredit.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <a
            href="/auth"
            className="inline-flex items-center gap-2 rounded-full bg-amber-500 hover:bg-amber-600 px-8 py-4 text-sm font-bold text-amber-950 shadow-[var(--shadow-soft)] transition hover:brightness-110 sm:text-base"
          >
            Mulai Pemulihan Gratis <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#demo"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-4 text-sm font-bold text-foreground transition hover:bg-muted sm:text-base"
          >
            Coba Demo SOS Breathing
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="relative overflow-hidden rounded-full border-2 border-amber-400/60 bg-zinc-900 p-0.5 shadow-sm">
                <img src="/logo-icon.png" alt="Teman Move On Community" className="h-10 w-10 object-cover rounded-full" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-extrabold tracking-tight text-foreground">Teman Move On</span>
                <span className="font-script text-base font-bold text-amber-500">Community</span>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm text-muted-foreground leading-relaxed">
              Ruang aman dan teman digital pemulihan emosional, melangkah bersama meraih kembali senyum dan ketenangan jiwa.
            </p>
            <div className="mt-5 inline-flex items-center gap-3 rounded-2xl border border-amber-500/20 bg-amber-500/10 px-4 py-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-amber-500 text-amber-950 font-bold">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-amber-700 dark:text-amber-400">Privacy Lock Guarantee</p>
                <p className="text-xs text-muted-foreground">100% Konfidensial & Terenkripsi</p>
              </div>
              <Fingerprint className="ml-2 h-5 w-5 text-amber-500" />
            </div>
          </div>
          <div>
            <p className="text-sm font-bold text-foreground">Fitur PRD</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><a href="#rasa" className="hover:text-foreground transition">R.A.S.A Journaling</a></li>
              <li><a href="#demo" className="hover:text-foreground transition">SOS First-Aid 24/7</a></li>
              <li><a href="#komunitas" className="hover:text-foreground transition">Saling Peluk</a></li>
              <li><a href="#mentoring" className="hover:text-foreground transition">Mentoring 1-on-1</a></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-bold text-foreground">Bantuan & Legal</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><a href="#gratis" className="hover:text-foreground transition">Akses Gratis</a></li>
              <li><a href="#" className="hover:text-foreground transition">Pusat Bantuan</a></li>
              <li><a href="#" className="hover:text-foreground transition">Kebijakan Privasi</a></li>
              <li><a href="#" className="hover:text-foreground transition">Syarat & Ketentuan</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Teman Move On Community. Dibuat dengan hati untuk perempuan Indonesia.</p>
          <p className="italic">
            *Aplikasi ini bukan pengganti layanan medis darurat. Jika kamu dalam krisis, hubungi 119 ext. 8.
          </p>
        </div>
      </div>
    </footer>
  );
}

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <ProblemSection />
        <RasaSection />
        <Features />
        <CommunitySection />
        <DemoSection />
        <MentoringSection />
        <FreeOfferSection />
        <TestimonialsSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
