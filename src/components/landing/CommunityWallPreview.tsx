import { useState } from "react";
import { Heart, Users, Sparkles, MessageCircle, ShieldCheck } from "lucide-react";

interface Post {
  id: number;
  time: string;
  badge: string;
  text: string;
  hugs: number;
  userHugged: boolean;
}

const INITIAL_POSTS: Post[] = [
  {
    id: 1,
    time: "10 menit yang lalu",
    badge: "Anonim #742",
    text: "Malam ini rasanya berat sekali melihat foto lama, tapi aku berhasil menahan diri untuk tidak mengirim pesan. Satu hari lagi berhasil dilewati.",
    hugs: 48,
    userHugged: false,
  },
  {
    id: 2,
    time: "25 menit yang lalu",
    badge: "Anonim #319",
    text: "Terima kasih untuk fitur SOS Breathing 4-7-8. Jantungku yang tadinya berdebar kencang saat panic attack jam 1 malam sekarang sudah rileks.",
    hugs: 92,
    userHugged: true,
  },
  {
    id: 3,
    time: "1 jam yang lalu",
    badge: "Anonim #805",
    text: "Hari ini memasuki hari ke-5 modul Move On Journey. Akhirnya aku bisa tersenyum dan fokus pada impian karierku lagi tanpa merasa bersalah.",
    hugs: 67,
    userHugged: false,
  },
];

export function CommunityWallPreview() {
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);

  const toggleHug = (id: number) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          return {
            ...p,
            hugs: p.userHugged ? p.hugs - 1 : p.hugs + 1,
            userHugged: !p.userHugged,
          };
        }
        return p;
      })
    );
  };

  return (
    <div className="relative overflow-hidden rounded-[2.5rem] border border-amber-500/20 bg-gradient-to-b from-card via-background to-amber-500/5 p-6 shadow-[var(--shadow-soft)] sm:p-10 md:p-12">
      {/* Glow Effects */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-rose-500/10 blur-3xl" />

      <div className="relative text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 sm:text-sm">
          <Users className="h-4 w-4 text-amber-500" /> Komunitas Anonim · MEM-03
        </span>
        <h3 className="mt-4 font-display text-3xl font-black tracking-tight text-foreground sm:text-4xl">
          Ruang Aman <span className="text-gradient-brand">"Saling Peluk"</span> Tanpa Di-Judge
        </h3>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Tempat berbagi rasa dan saling menguatkan secara anonim. Tekan tombol peluk untuk mengirimkan hangatnya dukungan moral.
        </p>
      </div>

      {/* Posts Cards Stream */}
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {posts.map((post) => (
          <div
            key={post.id}
            className="group relative flex flex-col justify-between rounded-3xl border border-border bg-card/80 p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between border-b border-border/60 pb-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5 font-semibold text-foreground">
                  <ShieldCheck className="h-3.5 w-3.5 text-amber-500" /> {post.badge}
                </span>
                <span>{post.time}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-foreground/90 italic">
                "{post.text}"
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-4">
              <span className="text-xs font-medium text-muted-foreground">
                Dukungan Pelukan
              </span>
              <button
                onClick={() => toggleHug(post.id)}
                className={`group/btn inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all ${
                  post.userHugged
                    ? "bg-rose-500 text-white shadow-xs scale-105"
                    : "bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20"
                }`}
              >
                <Heart className={`h-3.5 w-3.5 transition-transform ${post.userHugged ? "fill-current scale-110" : "group-hover/btn:scale-125"}`} />
                <span>{post.userHugged ? "Sudah Dipeluk" : "Peluk Ini"}</span>
                <span className="rounded-full bg-background/30 px-1.5 py-0.5 text-[10px]">
                  {post.hugs}
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center justify-center text-center">
        <p className="text-xs text-muted-foreground">
          🌸 Semua identitas pengguna dijamin 100% anonim dan terlindungi.
        </p>
      </div>
    </div>
  );
}
