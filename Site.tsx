"use client";
import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { content, CONTACT_EMAIL } from "@/lib/content";

type Lang = "ja" | "en";
const IDS = ["about", "project", "vision", "activities", "members", "join"];
const TAGS = ["bg-pink", "bg-sky", "bg-lime", "bg-sun", "bg-orange"];
const card = "rounded-3xl border-[3px] border-ink shadow-[6px_6px_0_#2B1A12]";

/** 文字にマウスを乗せるとぴょんと跳ねる見出し。単語はスペースで区切る */
function Wiggle({ text }: { text: string }) {
  return (
    <span className="wig">
      <span className="sr-only">{text}</span>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden className="mr-[0.25em] inline-block whitespace-nowrap">
          {Array.from(w).map((c, j) => <span key={j} className="inline-block">{c}</span>)}
        </span>
      ))}
    </span>
  );
}

/** 星の飾り。speed を変えるとスクロールでの動きの速さが変わる */
function Deco({ cls, speed, color, size = 48 }: { cls: string; speed: number; color: string; size?: number }) {
  return (
    <div aria-hidden data-speed={speed} className={`pointer-events-none absolute ${cls}`}>
      <svg viewBox="0 0 100 100" width={size} height={size} className="spin" fill={color} stroke="#2B1A12" strokeWidth="4" strokeLinejoin="round">
        <path d="M50 4l12 30 32 4-24 22 7 32-27-17-27 17 7-32L6 38l32-4z" />
      </svg>
    </div>
  );
}

function R({ children, className = "", d = 0 }: { children: ReactNode; className?: string; d?: number }) {
  return <div className={`reveal ${className}`} style={{ transitionDelay: `${d}ms` }}>{children}</div>;
}

function Sec({ id, bg, children }: { id: string; bg: string; children: ReactNode }) {
  return (
    <section id={id} className={`relative -mt-10 scroll-mt-16 overflow-hidden rounded-t-[3rem] border-t-[3px] border-ink px-5 pb-24 pt-20 ${bg}`}>
      <div className="relative mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

const H = ({ text }: { text: string }) => (
  <h2 className="mb-8 font-display text-3xl sm:text-5xl"><Wiggle text={text} /></h2>
);

export default function Site() {
  const [lang, setLang] = useState<Lang>("ja");
  const [open, setOpen] = useState(false);
  const t = content[lang];

  useEffect(() => {
    try {
      const s = localStorage.getItem("lang");
      if (s === "ja" || s === "en") setLang(s);
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch {}
  }, [lang]);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.15 });
    els.forEach((e) => io.observe(e));
    const par = document.querySelectorAll<HTMLElement>("[data-speed]");
    let raf = 0;
    const move = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => par.forEach((p) => {
        const r = p.parentElement!.getBoundingClientRect();
        p.style.transform = `translateY(${(r.top + r.height / 2 - innerHeight / 2) * -Number(p.dataset.speed)}px)`;
      }));
    };
    move();
    addEventListener("scroll", move, { passive: true });
    return () => { io.disconnect(); removeEventListener("scroll", move); };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 border-b-[3px] border-ink bg-cream/90 backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
          <a href="#top" className="flex items-center gap-2 font-display">
            <Image src="/images/udhr_logo_2.png" alt="" width={40} height={40} className="rounded-full" />
            <span className="hidden sm:inline">UDHR for KIDS</span>
          </a>
          <ul className="hidden gap-5 font-bold md:flex">
            {IDS.map((id, i) => <li key={id}><a href={`#${id}`} className="hover:text-red">{t.nav[i]}</a></li>)}
          </ul>
          <div className="flex items-center gap-2">
            <button onClick={() => setLang(lang === "ja" ? "en" : "ja")} aria-label={lang === "ja" ? "Switch to English" : "日本語に切り替え"}
              className="rounded-full border-[3px] border-ink bg-sun px-3 py-1 text-sm font-black">
              {lang === "ja" ? "EN" : "日本語"}
            </button>
            <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label="Menu"
              className="rounded-full border-[3px] border-ink bg-pink px-3 py-1 font-black md:hidden">
              {open ? "✕" : "☰"}
            </button>
          </div>
        </nav>
        {open && (
          <ul id="mobile-nav" className="border-t-[3px] border-ink bg-cream px-4 py-3 font-bold md:hidden">
            {IDS.map((id, i) => <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className="block py-2">{t.nav[i]}</a></li>)}
          </ul>
        )}
      </header>

      <main>
        <section id="top" className="sunburst relative overflow-hidden px-5 pb-32 pt-14">
          <Deco cls="left-[5%] top-10" speed={0.15} color="#FFD93D" size={56} />
          <Deco cls="right-[8%] bottom-24" speed={0.3} color="#FF6FB1" size={44} />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.3fr_1fr]">
            <div>
              <Image src="/images/udhr_logo_2.png" alt="UDHR for KIDS" width={96} height={96} priority className="mb-5 rounded-full border-[3px] border-ink" />
              <h1 className="font-display text-5xl leading-tight text-white drop-shadow-[4px_4px_0_#2B1A12] sm:text-6xl lg:text-7xl">
                <Wiggle text={t.hero.title} />
              </h1>
              <p className={`${card} mt-6 max-w-xl bg-cream p-4 font-bold`}>{t.hero.sub}</p>
              <p className="mt-4 max-w-xl font-bold text-ink">{t.hero.lead}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#project" className="rounded-full border-[3px] border-ink bg-pink px-6 py-3 font-black shadow-[4px_4px_0_#2B1A12] transition hover:-translate-y-1">{t.hero.b1}</a>
                <a href="#vision" className="rounded-full border-[3px] border-ink bg-sky px-6 py-3 font-black shadow-[4px_4px_0_#2B1A12] transition hover:-translate-y-1">{t.hero.b2}</a>
              </div>
            </div>
            <div className="bob">
              <div className="relative mx-auto max-w-xs rotate-3">
                <Image src="/images/cover_page.png" alt={t.hero.coverAlt} width={792} height={984} priority sizes="320px" className={`${card} h-auto w-full`} />
                <span className="pop absolute -left-6 top-6 -rotate-6 rounded-3xl border-[3px] border-ink bg-lime px-3 py-2 text-sm font-black shadow-[3px_3px_0_#2B1A12]">{t.hero.tag}</span>
              </div>
            </div>
          </div>
        </section>

        <Sec id="about" bg="bg-sky">
          <Deco cls="right-2 top-0" speed={0.2} color="#FFD93D" />
          <H text={t.about.h} />
          <div className="grid gap-6 md:grid-cols-2">
            <R className={`${card} space-y-3 bg-cream p-6`}>{t.about.p.map((p, i) => <p key={i}>{p}</p>)}</R>
            <R d={150} className={`${card} -rotate-1 bg-sun p-6`}>
              <h3 className="mb-2 font-display text-2xl">{t.about.whyH}</h3>
              <p>{t.about.why}</p>
            </R>
          </div>
        </Sec>

        <Sec id="project" bg="bg-pink">
          <Deco cls="left-0 top-4" speed={0.25} color="#BFFF6B" size={56} />
          <H text={t.project.h} />
          <p className="mb-8 font-display text-xl sm:text-2xl">{t.project.book}</p>
          <div className="grid gap-5 md:grid-cols-3">
            {t.project.cards.map((c, i) => (
              <R key={i} d={i * 120} className={`${card} bg-cream p-5`}>
                <h3 className="mb-2 text-xl font-black">{c.t}</h3><p>{c.d}</p>
              </R>
            ))}
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <R><Image src="/images/cover_page.png" alt={t.hero.coverAlt} width={792} height={984} sizes="(min-width:1024px) 25vw, 50vw" className={`${card} h-auto w-full`} /></R>
            {t.project.ph.map((p, i) => (
              <R key={i} d={(i + 1) * 120} className="flex min-h-48 items-center justify-center rounded-3xl border-[3px] border-dashed border-ink bg-white/60 p-4 text-center font-bold">{p}</R>
            ))}
            <R d={360} className={`${card} bg-sun p-5`}>
              <h3 className="mb-2 text-xl font-black">{t.project.progH}</h3><p>{t.project.prog}</p>
            </R>
          </div>
        </Sec>

        <Sec id="vision" bg="sunburst">
          <Deco cls="right-4 top-2" speed={0.3} color="#FFF6E0" size={60} />
          <h2 className="mb-3 font-display text-3xl text-white drop-shadow-[3px_3px_0_#2B1A12] sm:text-5xl"><Wiggle text={t.vision.h} /></h2>
          <p className="mb-8 font-display text-xl sm:text-2xl">{t.vision.lead}</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.vision.items.map((x, i) => (
              <R key={i} d={i * 90} className={`pop ${card} ${TAGS[i % 5]} flex items-center gap-3 p-5 font-black ${i % 2 ? "rotate-1" : "-rotate-1"}`}>
                <span className="font-display text-3xl">{i + 1}</span>{x}
              </R>
            ))}
          </div>
          <R className={`${card} mt-10 bg-cream p-6 text-center font-display text-2xl text-red sm:text-3xl`}>{t.vision.quote}</R>
        </Sec>

        <Sec id="activities" bg="bg-lime">
          <H text={t.activities.h} />
          <div className="grid gap-5 md:grid-cols-2">
            {t.activities.items.map((a, i) => (
              <R key={i} d={(i % 2) * 120} className={`${card} bg-cream p-5`}>
                <span className={`mb-2 inline-block rounded-full border-[3px] border-ink px-3 text-sm font-black ${TAGS[i % 5]}`}>{a.tag}</span>
                <h3 className="text-xl font-black">{a.t}</h3><p>{a.d}</p>
              </R>
            ))}
          </div>
        </Sec>

        <Sec id="members" bg="bg-cream">
          <Deco cls="right-6 top-4" speed={0.2} color="#5CE1E6" />
          <H text={t.members.h} />
          <div className="grid gap-6 md:grid-cols-2">
            {t.members.people.map((m, i) => (
              <R key={i} d={i * 150} className={`${card} ${i ? "bg-sky" : "bg-pink"} flex gap-4 p-6`}>
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-[3px] border-dashed border-ink bg-white/70 text-sm font-bold">{t.members.photo}</div>
                <div><h3 className="font-display text-2xl">{m.n}</h3><p className="text-sm font-bold">{t.members.role}</p><p className="mt-2">{m.d}</p></div>
              </R>
            ))}
          </div>
        </Sec>

        <Sec id="join" bg="bg-sun">
          <H text={t.join.h} />
          <p className="mb-8 font-bold">{t.join.lead}</p>
          <div className="grid gap-5 md:grid-cols-3">
            {t.join.cards.map((c, i) => (
              <a key={i} href="#contact" className={`pop reveal in ${card} ${TAGS[i]} block p-5`}>
                <h3 className="mb-2 text-xl font-black">{c.t}</h3><p>{c.d}</p>
                <span className="mt-3 inline-block font-black underline">{t.join.go} →</span>
              </a>
            ))}
          </div>
          <R className={`${card} mt-10 scroll-mt-24 bg-cream p-6 text-center`}>
            <div id="contact" className="scroll-mt-24" />
            <h3 className="mb-2 font-display text-2xl">{t.join.ch}</h3>
            {CONTACT_EMAIL
              ? <a className="font-black underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              : <p className="font-bold">{t.join.ph}</p>}
          </R>
        </Sec>
      </main>

      <footer className="-mt-10 rounded-t-[3rem] bg-ink px-5 pb-10 pt-16 text-center text-cream">
        <Image src="/images/udhr_logo_2.png" alt="UDHR for KIDS" width={72} height={72} className="mx-auto mb-3 rounded-full" />
        <p className="font-display text-xl">{t.footer}</p>
        <p className="mt-2 text-sm">© UDHR for KIDS</p>
      </footer>
    </>
  );
}
