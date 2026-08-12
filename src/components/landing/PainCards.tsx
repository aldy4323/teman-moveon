import { useState } from "react";
import { Moon, MessageCircleOff, Rewind } from "lucide-react";

const PAINS = [
  {
    icon: Moon,
    title: "Serangan cemas mendadak",
    body: "Overthinking di jam 2 pagi. Dada sesak, pikiran berputar, dan kamu tidak tahu harus telepon siapa.",
  },
  {
    icon: MessageCircleOff,
    title: "Takut di-judge saat cerita",
    body: "Isi kepala penuh, tapi setiap kali mau cerita, muncul rasa takut dianggap 'lebay' atau 'terlalu sensitif'.",
  },
  {
    icon: Rewind,
    title: "Terjebak masa lalu",
    body: "Kenangan yang sama datang lagi dan lagi. Kamu ingin move on, tapi rasanya seperti berjalan mundur setiap hari.",
  },
];

export function PainCards() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {PAINS.map((p, i) => {
        const Icon = p.icon;
        const isActive = active === i;
        return (
          <button
            key={p.title}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            onClick={() => setActive(isActive ? null : i)}
            className={`group relative overflow-hidden rounded-3xl border p-6 text-left transition-all duration-300 sm:p-7 ${
              isActive
                ? "border-amber-500/50 bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-teal-500/10 shadow-[var(--shadow-soft)] scale-[1.02]"
                : "border-border bg-card hover:border-amber-500/30 hover:shadow-xs"
            }`}
          >
            <div
              className={`inline-grid h-12 w-12 place-items-center rounded-2xl transition ${
                isActive ? "bg-amber-500 text-amber-950 dark:text-amber-100 shadow-sm" : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
              }`}
            >
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold text-foreground">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            <p
              className={`mt-4 text-xs font-bold text-amber-600 dark:text-amber-400 transition ${isActive ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"}`}
            >
              Ada cara lebih lembut untuk melewati ini →
            </p>
          </button>
        );
      })}
    </div>
  );
}
