import { i as __toESM } from "../_runtime.mjs";
import { o as require_jsx_runtime, s as require_react } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { At as ChevronRight, C as Sparkles, It as BrainCircuit, J as MessageCircleOff, Ot as CircleCheck, P as Quote, Q as Lock, T as ShieldCheck, U as NotebookPen, Ut as ArrowRight, W as Moon, b as Star, ct as Heart, d as Users, g as TrendingDown, j as Rewind, jt as ChevronLeft, lt as HeartPulse, mt as FingerprintPattern, nt as Leaf, o as Waves, q as MessageCircle, t as Zap, w as Shield } from "../_libs/lucide-react.mjs";
import { t as BreathingWidget } from "./BreathingWidget-WCWhJ8bI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-pBYUCV_P.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PAINS = [
	{
		icon: Moon,
		title: "Serangan cemas mendadak",
		body: "Overthinking di jam 2 pagi. Dada sesak, pikiran berputar, dan kamu tidak tahu harus telepon siapa."
	},
	{
		icon: MessageCircleOff,
		title: "Takut di-judge saat cerita",
		body: "Isi kepala penuh, tapi setiap kali mau cerita, muncul rasa takut dianggap 'lebay' atau 'terlalu sensitif'."
	},
	{
		icon: Rewind,
		title: "Terjebak masa lalu",
		body: "Kenangan yang sama datang lagi dan lagi. Kamu ingin move on, tapi rasanya seperti berjalan mundur setiap hari."
	}
];
function PainCards() {
	const [active, setActive] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-5 md:grid-cols-3",
		children: PAINS.map((p, i) => {
			const Icon = p.icon;
			const isActive = active === i;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onMouseEnter: () => setActive(i),
				onFocus: () => setActive(i),
				onMouseLeave: () => setActive(null),
				onClick: () => setActive(isActive ? null : i),
				className: `group relative overflow-hidden rounded-3xl border p-6 text-left transition-all duration-300 sm:p-7 ${isActive ? "border-amber-500/50 bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-teal-500/10 shadow-[var(--shadow-soft)] scale-[1.02]" : "border-border bg-card hover:border-amber-500/30 hover:shadow-xs"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `inline-grid h-12 w-12 place-items-center rounded-2xl transition ${isActive ? "bg-amber-500 text-amber-950 dark:text-amber-100 shadow-sm" : "bg-amber-500/15 text-amber-600 dark:text-amber-400"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-6 w-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-5 font-display text-lg font-bold text-foreground",
						children: p.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed text-muted-foreground",
						children: p.body
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `mt-4 text-xs font-bold text-amber-600 dark:text-amber-400 transition ${isActive ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"}`,
						children: "Ada cara lebih lembut untuk melewati ini →"
					})
				]
			}, p.title);
		})
	});
}
function FreeOffer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative mx-auto max-w-4xl overflow-hidden rounded-[2.5rem] border border-amber-500/30 bg-gradient-to-b from-card via-background to-amber-500/10 p-6 shadow-[var(--shadow-soft)] sm:p-10 md:p-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-sos/10 blur-3xl" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 sm:text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-amber-500" }), " Penawaran Istimewa · Akses Fitur Starter Gratis"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "mt-5 font-display text-3xl font-black tracking-tight text-foreground sm:text-4xl md:text-5xl",
						children: [
							"Mulai Pemulihan Emosionalmu Hari Ini ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", { className: "hidden sm:inline" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient-brand",
								children: "Tanpa Biaya, Tanpa Kartu Kredit"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg",
						children: "Kami percaya setiap perempuan berhak mendapatkan ruang aman dan dukungan pertolongan emosional kapan pun dibutuhkan. Klaim akun gratis kamu sekarang dan nikmati seluruh fasilitas starter:"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mt-10 rounded-3xl border border-border bg-card/80 p-6 backdrop-blur-sm sm:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-bold uppercase tracking-widest text-muted-foreground",
							children: "Paket Pemulihan Starter"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-1 flex items-baseline gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-3xl font-black text-amber-500 sm:text-4xl",
									children: "Rp 0"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-semibold text-muted-foreground line-through",
									children: "Rp 149.000"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400",
									children: "100% GRATIS DICOBA"
								})
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-xs font-medium text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tanpa Komitmen · Registrasi 10 Detik" })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 grid gap-4 sm:grid-cols-2",
						children: [
							{
								title: "5 Sesi AI Life Coach & Counsel / Hari",
								desc: "Teman curhat & pendampingan emosi 24/7 R.A.S.A yang aman.",
								icon: Zap,
								highlight: true
							},
							{
								title: "Pertolongan Pertama Panic Attack (SOS 24/7)",
								desc: "Breathing 4-7-8 interaktif & audio penenang kecemasan instan.",
								icon: HeartPulse
							},
							{
								title: "Smart Mood Journal & Metodologi R.A.S.A",
								desc: "Catat emosi harian, lacak grafik mood delta, dan rilis luka batin.",
								icon: NotebookPen
							},
							{
								title: "Modul Guided Move On Journey 7-Hari",
								desc: "Langkah terstruktur pemulihan trauma & kecemasan bertahap.",
								icon: Sparkles
							},
							{
								title: "Komunitas Anonim 'Saling Peluk'",
								desc: "Berbagi cerita dan dapatkan dukungan hangat tanpa takut di-judge.",
								icon: Users
							},
							{
								title: "Grounding Sound Library & Binaural Beats",
								desc: "Suara alam & gelombang relaksasi penenang sistem saraf.",
								icon: Waves
							}
						].map((item, idx) => {
							const IconComponent = item.icon;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `flex items-start gap-3.5 rounded-2xl p-3.5 transition-all ${item.highlight ? "border border-amber-500/30 bg-amber-500/10" : "hover:bg-muted/50"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-amber-500 text-amber-950 font-bold",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconComponent, { className: "h-4 w-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
									className: "flex items-center gap-2 text-sm font-bold text-foreground",
									children: [item.title, item.highlight && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-extrabold text-amber-950",
										children: "Populer"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 text-xs text-muted-foreground leading-relaxed",
									children: item.desc
								})] })]
							}, idx);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-col items-center justify-center border-t border-border pt-8 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "/auth",
							className: "group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-amber-500 hover:bg-amber-600 px-8 py-4 text-base font-bold text-amber-950 shadow-[var(--shadow-soft)] transition-all hover:scale-[1.02] hover:brightness-110 sm:w-auto sm:text-lg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Klaim Akun Pemulihan Gratis Kamu Sekarang" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-5 w-5 transition-transform group-hover:translate-x-1" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-emerald-500" }), " Akses Langsung dalam 10 Detik"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-4 w-4 text-amber-500" }), " 100% Privat & Terenkripsi"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-amber-500" }), " Tanpa Kartu Kredit"]
								})
							]
						})]
					})
				]
			})
		]
	});
}
var STORIES = [
	{
		quote: "Selama ini aku merasa harus 'kuat' sendirian. Setelah 3 minggu pakai jurnal R.A.S.A, skor cemas aku turun dari 8 ke 3. Aku akhirnya bisa tidur tenang lagi.",
		name: "R., 27",
		tag: "Setelah putus panjang"
	},
	{
		quote: "SOS Breathing menyelamatkan aku di malam-malam panic attack. Aku nggak harus bangunkan siapa-siapa. Ada 'teman' yang selalu siap 24/7.",
		name: "A., 31",
		tag: "Mengelola anxiety"
	},
	{
		quote: "Modul 7-Day Healing Path benar-benar terstruktur. Rasanya seperti dibimbing pelan-pelan, bukan disuruh 'move on cepat'.",
		name: "D., 24",
		tag: "Pemulihan luka batin"
	},
	{
		quote: "Komunitas 'Saling Peluk' bikin aku sadar aku nggak sendiri. Anonim tapi hangat. Ini ruang aman yang aku cari bertahun-tahun.",
		name: "N., 29",
		tag: "Member Premium"
	}
];
function Testimonials() {
	const [i, setI] = (0, import_react.useState)(0);
	const s = STORIES[i];
	const next = () => setI((v) => (v + 1) % STORIES.length);
	const prev = () => setI((v) => (v - 1 + STORIES.length) % STORIES.length);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative rounded-3xl border border-border bg-card p-8 shadow-[var(--shadow-lav)] sm:p-12",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quote, { className: "absolute -top-5 left-8 h-10 w-10 rounded-full bg-primary p-2 text-primary-foreground shadow-lg" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-display text-xl leading-relaxed text-foreground sm:text-2xl",
					children: [
						"\"",
						s.quote,
						"\""
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: s.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: s.tag
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: prev,
							"aria-label": "Sebelumnya",
							className: "grid h-10 w-10 place-items-center rounded-full border border-border bg-background transition hover:bg-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-4 w-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: next,
							"aria-label": "Selanjutnya",
							className: "grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground transition hover:brightness-110",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" })
						})]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 flex justify-center gap-2",
			children: STORIES.map((_, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => setI(idx),
				"aria-label": `Kisah ${idx + 1}`,
				className: `h-2 rounded-full transition-all ${idx === i ? "w-8 bg-primary" : "w-2 bg-border"}`
			}, idx))
		})]
	});
}
var RASA_STEPS = [
	{
		letter: "R",
		name: "Receive",
		title: "Terima & Validasi Emosimu",
		desc: "Beri ruang bagi emosi yang hadir tanpa menghakimi diri sendiri. Emosimu tidak salah — ia hanya sinyal yang butuh didengar.",
		prompt: "\"Apa perasaan paling dominan yang kamu rasakan saat ini?\"",
		color: "from-amber-500/20 to-amber-500/5",
		border: "border-amber-500/40",
		badgeBg: "bg-amber-500 text-amber-950 dark:text-amber-100"
	},
	{
		letter: "A",
		name: "Appreciate",
		title: "Apresiasi Perjuangan Bertahan",
		desc: "Hargai dirimu yang telah kuat bertahan sampai titik ini. Setiap helaan nafas dan keberanianmu adalah langkah pemulihan.",
		prompt: "\"Sebutkan 1 hal kecil tentang dirimu yang patut kamu syukuri hari ini.\"",
		color: "from-orange-500/20 to-orange-500/5",
		border: "border-orange-500/40",
		badgeBg: "bg-orange-500 text-white"
	},
	{
		letter: "S",
		name: "Summarize",
		title: "Rangkum Pelajaran & Pola",
		desc: "Temukan pesan tersembunyi di balik rasa sakit. Hubungkan pola pikirmu untuk melihat masalah dari sudut pandang baru.",
		prompt: "\"Pelajaran apa yang ingin disampaikan oleh emosi ini kepadamu?\"",
		color: "from-teal-500/20 to-teal-500/5",
		border: "border-teal-500/40",
		badgeBg: "bg-teal-500 text-white"
	},
	{
		letter: "A",
		name: "Action",
		title: "Ambil 1 Langkah Pemulihan",
		desc: "Tentukan aksi nyata kecil yang realistis untuk mengembalikan kendali atas harimu dan melangkah maju.",
		prompt: "\"1 hal lembut apa yang bisa kamu lakukan untuk dirimu dalam 10 menit ke depan?\"",
		color: "from-emerald-500/20 to-emerald-500/5",
		border: "border-emerald-500/40",
		badgeBg: "bg-emerald-500 text-white"
	}
];
function RasaFramework() {
	const [activeStep, setActiveStep] = (0, import_react.useState)(0);
	const current = RASA_STEPS[activeStep];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative overflow-hidden rounded-[2.5rem] border border-amber-500/20 bg-gradient-to-b from-card via-background to-amber-500/5 p-6 shadow-[var(--shadow-soft)] sm:p-10 md:p-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 sm:text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrainCircuit, { className: "h-4 w-4 text-amber-500" }), " Metodologi Teruji · MJ-02 & AI-01"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "mt-4 font-display text-3xl font-black tracking-tight text-foreground sm:text-4xl",
						children: ["Pendampingan Terstruktur Berbasis ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient-brand",
							children: "R.A.S.A Framework"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base",
						children: "Metode jurnal & AI coaching terpandu 4 langkah untuk membantu memproses emosi intens menjadi ketenangan dan aksi pemulihan nyata."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4",
				children: RASA_STEPS.map((step, idx) => {
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveStep(idx),
						className: `group flex items-center gap-3 rounded-2xl border p-3.5 transition-all text-left ${activeStep === idx ? `${step.border} bg-card shadow-md scale-[1.02]` : "border-border bg-card/60 hover:bg-card hover:border-amber-500/30"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `grid h-10 w-10 shrink-0 place-items-center rounded-xl font-display text-lg font-black ${step.badgeBg}`,
							children: step.letter
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
								children: ["Langkah 0", idx + 1]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate font-display text-sm font-bold text-foreground",
								children: step.name
							})]
						})]
					}, idx);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `relative mt-6 overflow-hidden rounded-3xl border ${current.border} bg-gradient-to-br ${current.color} p-6 sm:p-8 backdrop-blur-sm transition-all`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-6 md:flex-row md:items-center md:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-2 rounded-full bg-background/80 px-3 py-1 text-xs font-bold text-foreground shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-amber-500" }),
									" R.A.S.A — ",
									current.name,
									" Protocol"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "mt-3 font-display text-2xl font-bold text-foreground",
								children: current.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base",
								children: current.desc
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 rounded-2xl border border-border/80 bg-background/90 p-4 shadow-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400",
									children: "Pemandu Refleksi Jurnal / AI Coach:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 font-script text-lg font-bold text-foreground italic",
									children: current.prompt
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "shrink-0 rounded-2xl border border-teal-500/30 bg-background/90 p-5 text-center shadow-sm md:w-64",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingDown, { className: "h-4 w-4" }), " Mood Delta Impact"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex items-center justify-center gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-muted-foreground",
												children: "Sebelum"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-display text-2xl font-black text-rose-500",
												children: "8.2 / 10"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-muted-foreground",
												children: "Tingkat Cemas"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 text-muted-foreground" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-muted-foreground",
												children: "Sesudah"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-display text-2xl font-black text-teal-500",
												children: "3.4 / 10"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-muted-foreground",
												children: "Ketenangan"
											})
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 inline-block rounded-full bg-teal-500/10 px-3 py-1 text-xs font-bold text-teal-700 dark:text-teal-300",
								children: "⚡ Rata-rata Penurunan: -2.5 Poin"
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "h-4 w-4 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Terenkripsi 100% — Hanya kamu yang dapat membaca jurnalmu." })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "/auth",
					className: "inline-flex items-center gap-1.5 font-bold text-amber-600 dark:text-amber-400 hover:underline",
					children: ["Coba Jurnal R.A.S.A Sekarang ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
				})]
			})
		]
	});
}
var INITIAL_POSTS = [
	{
		id: 1,
		time: "10 menit yang lalu",
		badge: "Anonim #742",
		text: "Malam ini rasanya berat sekali melihat foto lama, tapi aku berhasil menahan diri untuk tidak mengirim pesan. Satu hari lagi berhasil dilewati.",
		hugs: 48,
		userHugged: false
	},
	{
		id: 2,
		time: "25 menit yang lalu",
		badge: "Anonim #319",
		text: "Terima kasih untuk fitur SOS Breathing 4-7-8. Jantungku yang tadinya berdebar kencang saat panic attack jam 1 malam sekarang sudah rileks.",
		hugs: 92,
		userHugged: true
	},
	{
		id: 3,
		time: "1 jam yang lalu",
		badge: "Anonim #805",
		text: "Hari ini memasuki hari ke-5 modul Move On Journey. Akhirnya aku bisa tersenyum dan fokus pada impian karierku lagi tanpa merasa bersalah.",
		hugs: 67,
		userHugged: false
	}
];
function CommunityWallPreview() {
	const [posts, setPosts] = (0, import_react.useState)(INITIAL_POSTS);
	const toggleHug = (id) => {
		setPosts((prev) => prev.map((p) => {
			if (p.id === id) return {
				...p,
				hugs: p.userHugged ? p.hugs - 1 : p.hugs + 1,
				userHugged: !p.userHugged
			};
			return p;
		}));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative overflow-hidden rounded-[2.5rem] border border-teal-500/20 bg-gradient-to-b from-card via-background to-teal-500/5 p-6 shadow-[var(--shadow-soft)] sm:p-10 md:p-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300 sm:text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4 text-teal-500" }), " Komunitas Anonim · MEM-03"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "mt-4 font-display text-3xl font-black tracking-tight text-foreground sm:text-4xl",
						children: [
							"Ruang Aman ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient-teal",
								children: "\"Saling Peluk\""
							}),
							" Tanpa Di-Judge"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base",
						children: "Tempat berbagi rasa dan saling menguatkan secara anonim. Tekan tombol peluk untuk mengirimkan hangatnya dukungan moral."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid gap-4 md:grid-cols-3",
				children: posts.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "group relative flex flex-col justify-between rounded-3xl border border-border bg-card/80 p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-border/60 pb-3 text-xs text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1.5 font-semibold text-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5 text-teal-500" }),
								" ",
								post.badge
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: post.time })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-sm leading-relaxed text-foreground/90 italic",
						children: [
							"\"",
							post.text,
							"\""
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex items-center justify-between border-t border-border/60 pt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-medium text-muted-foreground",
							children: "Dukungan Pelukan"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => toggleHug(post.id),
							className: `group/btn inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all ${post.userHugged ? "bg-rose-500 text-white shadow-xs scale-105" : "bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `h-3.5 w-3.5 transition-transform ${post.userHugged ? "fill-current scale-110" : "group-hover/btn:scale-125"}` }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: post.userHugged ? "Sudah Dipeluk" : "Peluk Ini" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full bg-background/30 px-1.5 py-0.5 text-[10px]",
									children: post.hugs
								})
							]
						})]
					})]
				}, post.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 flex flex-col items-center justify-center text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: "🌸 Semua identitas pengguna dijamin 100% anonim dan terlindungi."
				})
			})
		]
	});
}
function Nav() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "#top",
					className: "flex items-center gap-2.5 group",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative overflow-hidden rounded-full border-2 border-amber-400/60 bg-zinc-900 p-0.5 shadow-sm transition group-hover:scale-105",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/logo-icon.png",
							alt: "Teman Move On Community",
							className: "h-9 w-9 object-cover rounded-full"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col leading-none",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-base font-extrabold tracking-tight text-foreground",
							children: "Teman Move On"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-script text-sm font-bold text-amber-500 tracking-wide",
							children: "Community"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "hidden items-center gap-6 text-sm font-medium text-muted-foreground lg:flex",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#rasa",
							className: "hover:text-amber-600 dark:hover:text-amber-400 transition",
							children: "R.A.S.A Framework"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#fitur",
							className: "hover:text-amber-600 dark:hover:text-amber-400 transition",
							children: "Fitur PRD"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#demo",
							className: "hover:text-amber-600 dark:hover:text-amber-400 transition",
							children: "Demo SOS 24/7"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#komunitas",
							className: "hover:text-amber-600 dark:hover:text-amber-400 transition",
							children: "Saling Peluk"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#mentoring",
							className: "hover:text-amber-600 dark:hover:text-amber-400 transition",
							children: "Private 1-on-1"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "/auth",
					className: "rounded-full bg-amber-500 hover:bg-amber-600 px-5 py-2 text-xs font-bold text-amber-950 shadow-sm transition hover:brightness-105 active:scale-95",
					children: "Masuk / Daftar"
				})
			]
		})
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "top",
		className: "relative overflow-hidden bg-hero-gradient",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-12 sm:px-6 md:grid-cols-2 md:items-center md:gap-10 md:pb-24 md:pt-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "animate-[fade-up_0.7s_ease-out_both]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-bold text-amber-700 dark:text-amber-300 sm:text-sm shadow-xs",
						children: [
							"🌿 ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-script text-base font-bold text-amber-600 dark:text-amber-400",
								children: "Teman Move On Community"
							}),
							" — Ruang Aman Pemulihan Emosional"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "mt-5 font-display text-4xl font-black leading-[1.15] tracking-tight sm:text-5xl md:text-6xl",
						children: [
							"Pulihkan Luka Batin & ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient-brand",
								children: "Ambil Alih Kendali"
							}),
							" Emosimu"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg",
						children: "Aplikasi jurnal emosi terstruktur berbasis R.A.S.A Framework, pertolongan pertama saat panik 24/7, dan modul pemulihan bertahap dalam satu tempat yang aman & privat."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-col gap-3.5 sm:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "/auth",
							className: "inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 hover:bg-amber-600 px-7 py-3.5 text-sm font-bold text-amber-950 shadow-[var(--shadow-soft)] transition hover:brightness-110 sm:text-base",
							children: ["Mulai Pemulihan Gratis ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#demo",
							className: "group relative inline-flex items-center justify-center gap-2 rounded-full bg-sos px-6 py-3.5 text-sm font-bold text-sos-foreground animate-[sos-pulse_2s_ease-in-out_infinite] sm:text-base",
							children: "🆘 Butuh Penenangan Cepat? (SOS)"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex -space-x-2",
							children: [
								"#F59E0B",
								"#FF8A65",
								"#2BB49E",
								"#EF4444"
							].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid h-8 w-8 place-items-center rounded-full border-2 border-background text-[10px] font-bold text-white shadow-xs",
								style: { backgroundColor: c },
								children: "♥"
							}, c))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-foreground",
								children: "Dipercaya oleh 1,000+ perempuan"
							}), " dalam perjalanan pulih."]
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "animate-[fade-up_0.9s_ease-out_both]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BreathingWidget, {})
			})]
		})
	});
}
function ProblemSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-2xl text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400",
					children: "Kamu Tidak Sendiri"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl",
					children: "Pernahkah Kamu Merasakan Ini di Tengah Malam?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-muted-foreground",
					children: "Perasaan ini nyata — dan ada cara yang lebih lembut untuk melewatinya."
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-12",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PainCards, {})
		})]
	});
}
function RasaSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "rasa",
		className: "mx-auto max-w-6xl px-4 py-12 sm:px-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RasaFramework, {})
	});
}
var FEATURES = [
	{
		icon: HeartPulse,
		tag: "FA-01 · FA-03",
		title: "Emergency Emotional First-Aid 24/7",
		body: "Visualizer nafas 4-7-8 interaktif + panduan audio grounding saat serangan panik menyerang tanpa perlu bypass PIN.",
		color: "from-sos/20 to-orange-500/10"
	},
	{
		icon: NotebookPen,
		tag: "MJ-01 · MJ-03",
		title: "Smart Mood Journal & R.A.S.A",
		body: "Track intensitas mood 1-10, coaching prompt terpandu R.A.S.A, dan perbandingan skor sebelum-sesudah sesi (Mood Delta).",
		color: "from-amber-500/20 to-teal-500/10"
	},
	{
		icon: BrainCircuit,
		tag: "AI-01",
		title: "AI Life Coach & Counsel 24/7",
		body: "Konsultasi empatis 24/7 bersama AI pendamping yang terlatih berbasis R.A.S.A Framework.",
		color: "from-teal-500/20 to-amber-500/10"
	},
	{
		icon: Sparkles,
		tag: "MEM-01",
		title: "Guided Healing Path 7 Hari",
		body: "Modul materi audio & video pemulihan bertahap (7 Days to Move On & Reclaim Your Power).",
		color: "from-amber-500/15 to-rose-500/10"
	},
	{
		icon: Users,
		tag: "MEM-03",
		title: "Komunitas 'Saling Peluk'",
		body: "Support wall anonim untuk berbagi cerita dan menerima virtual hug dari sesama pejuang.",
		color: "from-rose-500/15 to-teal-500/10"
	},
	{
		icon: Lock,
		tag: "SEC-01",
		title: "Privacy Lock Guarantee",
		body: "PIN 4-digit, reset via Email OTP, dan jurnal terenkripsi end-to-end. Milikmu, 100% rahasia.",
		color: "from-teal-500/15 to-amber-500/10"
	}
];
function Features() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "fitur",
		className: "bg-gradient-to-b from-background via-amber-500/5 to-background py-20 sm:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-2xl text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400",
					children: "Ekosistem PRD v2.0"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl",
					children: "Semua yang kamu butuhkan untuk pulih — di satu tempat aman."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3",
				children: FEATURES.map((f) => {
					const Icon = f.icon;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `group relative overflow-hidden rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-[var(--shadow-soft)] sm:p-7`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${f.color} opacity-60 blur-3xl transition group-hover:opacity-100` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "inline-grid h-12 w-12 place-items-center rounded-2xl bg-amber-500 text-amber-950 dark:text-amber-100 shadow-sm",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-6 w-6" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-5 text-[10px] font-extrabold uppercase tracking-widest text-amber-600 dark:text-amber-400",
									children: f.tag
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-1 font-display text-lg font-bold text-foreground",
									children: f.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm leading-relaxed text-muted-foreground",
									children: f.body
								})
							]
						})]
					}, f.title);
				})
			})]
		})
	});
}
function CommunitySection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "komunitas",
		className: "mx-auto max-w-6xl px-4 py-12 sm:px-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommunityWallPreview, {})
	});
}
function DemoSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "demo",
		className: "mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-10 md:grid-cols-2 md:items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "inline-flex items-center gap-2 rounded-full bg-sos/15 px-3.5 py-1.5 text-xs font-bold text-sos",
					children: "🆘 Pertolongan Pertama · FA-02"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "mt-4 font-display text-3xl font-black tracking-tight sm:text-4xl",
					children: [
						"Tenangkan dirimu dalam ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient-coral",
							children: "2 menit"
						}),
						" — tanpa perlu sign up."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-muted-foreground leading-relaxed",
					children: "Teknik 4-7-8 secara klinis membantu menurunkan detak jantung dan mengaktifkan sistem saraf parasimpatik. Cocok saat:"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-5 space-y-3 text-sm",
					children: [
						"Panic attack mendadak di tengah malam",
						"Overthinking yang membuat sesak dada sebelum tidur",
						"Serangan cemas sebelum pertemuan penting",
						"Trigger emosional dari kenangan masa lalu"
					].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-start gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "mt-0.5 h-4 w-4 shrink-0 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-foreground/90",
							children: x
						})]
					}, x))
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BreathingWidget, {})]
		})
	});
}
function MentoringSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "mentoring",
		className: "mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative overflow-hidden rounded-[2.5rem] border border-amber-500/30 bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 p-8 text-amber-950 shadow-[var(--shadow-soft)] sm:p-12 md:p-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange-400/40 blur-3xl" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-teal-400/30 blur-3xl" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-flex items-center gap-2 rounded-full bg-amber-950/15 px-3 py-1 text-xs font-bold text-amber-950",
							children: "MEM-02 · Private Mentoring Gateway"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-4 font-display text-3xl font-black tracking-tight sm:text-4xl text-amber-950",
							children: "Butuh Konsultasi Privat 1-on-1 Lebih Dalam?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-xl text-amber-950/90 leading-relaxed font-medium",
							children: "Sesi bimbingan privat mendalam bersama Professional Life Coach & Certified Clinical Hypnotherapist untuk kamu yang siap menyembuhkan luka batin sepenuhnya."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "https://wa.me/6281234567890?text=Halo%20Teman%20Move%20On%2C%20saya%20ingin%20menjadwalkan%20konsultasi%20privat%201-on-1.",
							target: "_blank",
							rel: "noreferrer",
							className: "mt-8 inline-flex items-center gap-2.5 rounded-full bg-zinc-900 px-7 py-4 text-sm font-bold text-white shadow-xl transition hover:scale-[1.02] sm:text-base",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5 text-amber-400" }), "Jadwalkan Konsultasi Privat via WhatsApp"]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-4",
						children: [
							{
								t: "Pre-consultation Screening",
								d: "Sesi terarah sesuai peta kebutuhan emosimu."
							},
							{
								t: "Structured Emotional Release",
								d: "Protokol hypnotherapy & coaching teruji."
							},
							{
								t: "100% High Privacy Guaranteed",
								d: "Seluruh percakapan terlindungi konfidensial."
							}
						].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-2xl bg-amber-950/10 p-4.5 backdrop-blur-sm border border-amber-950/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display font-bold text-amber-950",
								children: x.t
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-amber-950/80",
								children: x.d
							})]
						}, x.t))
					})]
				})
			]
		})
	});
}
function FreeOfferSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "gratis",
		className: "bg-gradient-to-b from-background to-amber-500/5 py-20 sm:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-6xl px-4 sm:px-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FreeOffer, {})
		})
	});
}
function TestimonialsSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-2xl text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400",
				children: "Kisah Komunitas"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl",
				children: "Perempuan yang Lebih Dulu Memilih untuk Pulih"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-12",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Testimonials, {})
		})]
	});
}
function FinalCTA() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "cta",
		className: "mx-auto max-w-4xl px-4 pb-20 sm:px-6 sm:pb-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative overflow-hidden rounded-[2.5rem] border border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-background to-teal-500/10 p-8 text-center shadow-[var(--shadow-soft)] sm:p-12 md:p-14",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, { className: "mx-auto h-10 w-10 text-amber-500" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 font-display text-3xl font-black tracking-tight sm:text-4xl",
					children: "Kamu Layak Sembuh — Dengan Cara yang Lembut."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mx-auto mt-4 max-w-xl text-muted-foreground text-sm sm:text-base",
					children: "Mulai perjalanan pemulihan emosionalmu hari ini. Gratis 100%, tanpa kartu kredit."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "/auth",
						className: "inline-flex items-center gap-2 rounded-full bg-amber-500 hover:bg-amber-600 px-8 py-4 text-sm font-bold text-amber-950 shadow-[var(--shadow-soft)] transition hover:brightness-110 sm:text-base",
						children: ["Mulai Pemulihan Gratis ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#demo",
						className: "inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-4 text-sm font-bold text-foreground transition hover:bg-muted sm:text-base",
						children: "Coba Demo SOS Breathing"
					})]
				})
			]
		})
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-border bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-14 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-10 md:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "md:col-span-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "relative overflow-hidden rounded-full border-2 border-amber-400/60 bg-zinc-900 p-0.5 shadow-sm",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: "/logo-icon.png",
										alt: "Teman Move On Community",
										className: "h-10 w-10 object-cover rounded-full"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col leading-none",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display text-lg font-extrabold tracking-tight text-foreground",
										children: "Teman Move On"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-script text-base font-bold text-amber-500",
										children: "Community"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 max-w-md text-sm text-muted-foreground leading-relaxed",
								children: "Ruang aman dan teman digital pemulihan emosional, melangkah bersama meraih kembali senyum dan ketenangan jiwa."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 inline-flex items-center gap-3 rounded-2xl border border-amber-500/20 bg-amber-500/10 px-4 py-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid h-10 w-10 place-items-center rounded-full bg-amber-500 text-amber-950 font-bold",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-amber-700 dark:text-amber-400",
										children: "Privacy Lock Guarantee"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "100% Konfidensial & Terenkripsi"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FingerprintPattern, { className: "ml-2 h-5 w-5 text-amber-500" })
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-bold text-foreground",
						children: "Fitur PRD"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-4 space-y-2 text-sm text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#rasa",
								className: "hover:text-foreground transition",
								children: "R.A.S.A Journaling"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#demo",
								className: "hover:text-foreground transition",
								children: "SOS First-Aid 24/7"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#komunitas",
								className: "hover:text-foreground transition",
								children: "Saling Peluk"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#mentoring",
								className: "hover:text-foreground transition",
								children: "Mentoring 1-on-1"
							}) })
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-bold text-foreground",
						children: "Bantuan & Legal"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-4 space-y-2 text-sm text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#gratis",
								className: "hover:text-foreground transition",
								children: "Akses Gratis"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#",
								className: "hover:text-foreground transition",
								children: "Pusat Bantuan"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#",
								className: "hover:text-foreground transition",
								children: "Kebijakan Privasi"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#",
								className: "hover:text-foreground transition",
								children: "Syarat & Ketentuan"
							}) })
						]
					})] })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" Teman Move On Community. Dibuat dengan hati untuk perempuan Indonesia."
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "italic",
					children: "*Aplikasi ini bukan pengganti layanan medis darurat. Jika kamu dalam krisis, hubungi 119 ext. 8."
				})]
			})]
		})
	});
}
function Landing() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProblemSection, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RasaSection, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Features, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommunitySection, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoSection, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MentoringSection, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FreeOfferSection, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TestimonialsSection, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinalCTA, {})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { Landing as component };
