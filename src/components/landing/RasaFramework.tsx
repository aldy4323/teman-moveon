import { useState } from "react";
import { Sparkles, TrendingDown, ArrowRight, Shield, BrainCircuit } from "lucide-react";

const RASA_STEPS = [
  {
    letter: "R",
    name: "Receive",
    title: "Terima & Validasi Emosimu",
    desc: "Beri ruang bagi emosi yang hadir tanpa menghakimi diri sendiri. Emosimu tidak salah — ia hanya sinyal yang butuh didengar.",
    prompt: "\"Apa perasaan paling dominan yang kamu rasakan saat ini?\"",
    color: "from-amber-500/20 to-amber-500/5",
    border: "border-amber-500/40",
    badgeBg: "bg-amber-500 text-amber-950 dark:text-amber-100",
  },
  {
    letter: "A",
    name: "Appreciate",
    title: "Apresiasi Perjuangan Bertahan",
    desc: "Hargai dirimu yang telah kuat bertahan sampai titik ini. Setiap helaan nafas dan keberanianmu adalah langkah pemulihan.",
    prompt: "\"Sebutkan 1 hal kecil tentang dirimu yang patut kamu syukuri hari ini.\"",
    color: "from-orange-500/20 to-orange-500/5",
    border: "border-orange-500/40",
    badgeBg: "bg-orange-500 text-white",
  },
  {
    letter: "S",
    name: "Summarize",
    title: "Rangkum Pelajaran & Pola",
    desc: "Temukan pesan tersembunyi di balik rasa sakit. Hubungkan pola pikirmu untuk melihat masalah dari sudut pandang baru.",
    prompt: "\"Pelajaran apa yang ingin disampaikan oleh emosi ini kepadamu?\"",
    color: "from-rose-500/20 to-rose-500/5",
    border: "border-rose-500/40",
    badgeBg: "bg-rose-500 text-white",
  },
  {
    letter: "A",
    name: "Action",
    title: "Ambil 1 Langkah Pemulihan",
    desc: "Tentukan aksi nyata kecil yang realistis untuk mengembalikan kendali atas harimu dan melangkah maju.",
    prompt: "\"1 hal lembut apa yang bisa kamu lakukan untuk dirimu dalam 10 menit ke depan?\"",
    color: "from-amber-500/20 to-amber-500/5",
    border: "border-amber-500/40",
    badgeBg: "bg-amber-500 text-amber-950 dark:text-amber-100",
  },
];

export function RasaFramework() {
  const [activeStep, setActiveStep] = useState(0);
  const current = RASA_STEPS[activeStep];

  return (
    <div className="relative overflow-hidden rounded-[2.5rem] border border-amber-500/20 bg-gradient-to-b from-card via-background to-amber-500/5 p-6 shadow-[var(--shadow-soft)] sm:p-10 md:p-12">
      {/* Background Ambient Lights */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-rose-500/10 blur-3xl" />

      <div className="relative text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 sm:text-sm">
          <BrainCircuit className="h-4 w-4 text-amber-500" /> Metodologi Teruji · MJ-02 & AI-01
        </span>
        <h3 className="mt-4 font-display text-3xl font-black tracking-tight text-foreground sm:text-4xl">
          Pendampingan Terstruktur Berbasis <span className="text-gradient-brand">R.A.S.A Framework</span>
        </h3>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Metode jurnal & AI coaching terpandu 4 langkah untuk membantu memproses emosi intens menjadi ketenangan dan aksi pemulihan nyata.
        </p>
      </div>

      {/* R.A.S.A Selector Buttons */}
      <div className="relative mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {RASA_STEPS.map((step, idx) => {
          const isActive = activeStep === idx;
          return (
            <button
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`group flex items-center gap-3 rounded-2xl border p-3.5 transition-all text-left ${
                isActive
                  ? `${step.border} bg-card shadow-md scale-[1.02]`
                  : "border-border bg-card/60 hover:bg-card hover:border-amber-500/30"
              }`}
            >
              <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl font-display text-lg font-black ${step.badgeBg}`}>
                {step.letter}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Langkah 0{idx + 1}</p>
                <p className="truncate font-display text-sm font-bold text-foreground">{step.name}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Step Content Showcase Box */}
      <div className={`relative mt-6 overflow-hidden rounded-3xl border ${current.border} bg-gradient-to-br ${current.color} p-6 sm:p-8 backdrop-blur-sm transition-all`}>
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-background/80 px-3 py-1 text-xs font-bold text-foreground shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" /> R.A.S.A — {current.name} Protocol
            </div>
            <h4 className="mt-3 font-display text-2xl font-bold text-foreground">{current.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">{current.desc}</p>

            <div className="mt-5 rounded-2xl border border-border/80 bg-background/90 p-4 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">Pemandu Refleksi Jurnal / AI Coach:</p>
              <p className="mt-1 font-script text-lg font-bold text-foreground italic">{current.prompt}</p>
            </div>
          </div>

          {/* Post-Session Mood Delta Widget */}
          <div className="shrink-0 rounded-2xl border border-amber-500/30 bg-background/90 p-5 text-center shadow-sm md:w-64">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              <TrendingDown className="h-4 w-4" /> Mood Delta Impact
            </div>
            <div className="mt-3 flex items-center justify-center gap-3">
              <div className="text-center">
                <span className="text-xs font-semibold text-muted-foreground">Sebelum</span>
                <p className="font-display text-2xl font-black text-rose-500">8.2 / 10</p>
                <span className="text-[10px] text-muted-foreground">Tingkat Cemas</span>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
              <div className="text-center">
                <span className="text-xs font-semibold text-muted-foreground">Sesudah</span>
                <p className="font-display text-2xl font-black text-amber-500">3.4 / 10</p>
                <span className="text-[10px] text-muted-foreground">Ketenangan</span>
              </div>
            </div>
            <div className="mt-3 inline-block rounded-full bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-700 dark:text-amber-300">
              ⚡ Rata-rata Penurunan: -2.5 Poin
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-amber-500" />
          <span>Terenkripsi 100% — Hanya kamu yang dapat membaca jurnalmu.</span>
        </div>
        <a
          href="/auth"
          className="inline-flex items-center gap-1.5 font-bold text-amber-600 dark:text-amber-400 hover:underline"
        >
          Coba Jurnal R.A.S.A Sekarang <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
