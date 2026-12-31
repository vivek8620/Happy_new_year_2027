"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, MotionConfig, useReducedMotion, useSpring } from "framer-motion";
import { ArrowLeft, ArrowRight, Heart, Mail, X } from "lucide-react";
import { chapters, fullRecipient, recipient, sender } from "./story";
import { Album, Favourites, Letter, Moments } from "./chapters";
import { Surprises } from "./surprises";
import { Wish } from "./wish";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function currentChapter() {
  return Math.max(0, chapters.findIndex(({ slug }) => location.hash === "#" + slug));
}

function Sky({ open }: { open: boolean }) {
  const reduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 38, damping: 14 });
  const y = useSpring(0, { stiffness: 38, damping: 14 });

  useEffect(() => {
    if (reduced || !open || !matchMedia("(pointer: fine)").matches) return;
    function drift(event: PointerEvent) {
      x.set((event.clientX / innerWidth - 0.5) * 30);
      y.set((event.clientY / innerHeight - 0.5) * 18);
    }
    window.addEventListener("pointermove", drift);
    return () => window.removeEventListener("pointermove", drift);
  }, [open, reduced, x, y]);

  return (
    <div className="sky fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <motion.div className="stars absolute inset-0" style={{ x, y }}>
        {Array.from({ length: 24 }, (_, i) => (
          <i key={i} className="star" style={{
            left: ((i * 31.7 + 32) % 98) + "%",
            top: ((i * 19.7 + 4) % 83) + "%",
            animationDelay: -(i * 0.82) + "s",
            animationDuration: 3 + (i % 4) + "s",
            width: i % 5 === 0 ? 10 : 4,
          }} />
        ))}
      </motion.div>
      <div className="shooting-star" />
      {open && (
        <div className="snow">
          {Array.from({ length: 16 }, (_, i) => (
            <i key={i} style={{
              left: ((i * 43.7) % 101) + "%",
              width: (i % 4) + 2,
              animationDuration: 12 + (i % 9) + "s",
              animationDelay: -((i * 4.3) % 19) + "s",
            }} />
          ))}
        </div>
      )}
    </div>
  );
}

function Music({ playing, failed, onToggle }: { playing: boolean; failed: boolean; onToggle: () => void }) {
  return (
    <button className="music glass flex items-center justify-center gap-2.5"
      onClick={onToggle} aria-label="Background music" aria-pressed={playing}>
      <span className="equalizer" aria-hidden="true">
        <i /><i /><i /><i /><i />
      </span>
      {failed ? "Tap for music" : playing ? "Music on" : "Music off"}
    </button>
  );
}

function Header({ index, playing, failed, onToggleMusic }: {
  index: number;
  playing: boolean;
  failed: boolean;
  onToggleMusic: () => void;
}) {
  const menu = useRef<HTMLDialogElement>(null);
  return (
    <header className="relative z-10 flex items-center justify-between">
      <a className="brand inline-flex items-center font-script" href="#home" aria-label="For You, home">
        For You
        <svg width="36" height="32" viewBox="0 0 40 36" fill="none" aria-hidden="true">
          <motion.path initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, delay: 0.28 }}
            d="M2 28C12 27 32 17 33 8C34-1 21 6 17 16C13 6 4 11 10 20C13 24 19 28 27 30"
            stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
      {index > 0 && (
        <nav className="constellation" aria-label="Story progress">
          {chapters.slice(1).map(({ name, slug }, i) => (
            <a key={slug} aria-current={index === i + 1 ? "step" : undefined}
              title={name} aria-label={name} href={"#" + slug}>
              <span className={index > i ? "lit" : ""} />
              {index === i + 1 && (
                <motion.span className="marker" layoutId="chapter-star"
                  transition={{ type: "spring", stiffness: 270, damping: 26 }} />
              )}
            </a>
          ))}
        </nav>
      )}
      <div className="flex items-center gap-3">
        <Music playing={playing} failed={failed} onToggle={onToggleMusic} />
        <button className="circle glass" aria-label="Open chapters" aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 8.5h18M3 15.5h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <dialog className="menu" ref={menu} aria-label="Chapters"
        onClick={(event) => { if (event.target === menu.current) menu.current.close(); }}>
        <div className="px-7 pt-5 pb-7 sm:px-9">
          <div className="flex items-center justify-between pb-4">
            <h2 className="font-script text-4xl pt-2">Chapters</h2>
            <button aria-label="Close chapters" className="circle" onClick={() => menu.current?.close()}>
              <X size={22} />
            </button>
          </div>
          <nav>
            {chapters.map(({ name, slug }, i) => (
              <a key={slug} aria-current={i === index ? "page" : undefined} href={"#" + slug}
                onClick={() => menu.current?.close()} className="flex items-center gap-4 py-4">
                <span className="text-xs opacity-65">0{i + 1}</span>
                {name}
                {i === index && <Heart className="ml-auto" size={15} fill="currentColor" />}
              </a>
            ))}
          </nav>
        </div>
      </dialog>
    </header>
  );
}

function Cover({ onOpen }: { onOpen: () => void }) {
  const reveal = (delay: number) => ({
    initial: { opacity: 1, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.64, delay, ease: [0.2, 0.72, 0.25, 1] as const },
  });
  return (
    <section className="greeting text-center">
      <motion.div
        className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-xs tracking-widest uppercase mb-4 text-[#ffe3ca]"
        {...reveal(0)}
      >
        <Heart size={12} fill="currentColor" className="text-[#ffb0b0]" />
        <span>For {fullRecipient}</span>
      </motion.div>
      <h1>
        <motion.span className="salutation font-script block" {...reveal(0)}>Happy New Year</motion.span>
        <span className="year-wrap relative inline-block" aria-label="2027">
          <span className="year font-display block" aria-hidden="true">
            {Array.from("2027", (digit, i) => (
              <motion.span className="digit" key={i}
                initial={{ opacity: 1, rotateX: 0, y: 0 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                transition={{ type: "spring", damping: 19, stiffness: 125, delay: 0.1 + i * 0.07 }}>
                {digit}
              </motion.span>
            ))}
          </span>
          <i className="glint one" aria-hidden="true" />
          <i className="glint two" aria-hidden="true" />
          <i className="glint three" aria-hidden="true" />
          <i className="glint four" aria-hidden="true" />
        </span>
      </h1>
      <svg className="divider mx-auto" viewBox="0 0 310 36" fill="none" aria-hidden="true">
        <motion.path d="M2 22C64 23 81 1 107 12C120 18 107 27 100 20C90 9 136 4 154 30C138 10 140 1 149 6Q153 8 155 13C162 -5 182 9 154 30C174 4 220 9 210 20C203 27 190 18 203 12C229 1 246 23 308 22"
          stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ delay: 0.36, duration: 1.05, ease: "easeInOut" }} />
      </svg>
      <motion.p className="greeting-line" {...reveal(0.38)}>
        {recipient ? recipient + ", ek" : "Ek"} chhoti si wish, sirf tumhare liye.
      </motion.p>
      <motion.div {...reveal(0.5)}>
        <a href="#moments" className="primary" onClick={onOpen}>
          <Mail size={20} strokeWidth={1.65} />
          Open your surprise
          <ArrowRight size={19} />
        </a>
      </motion.div>
    </section>
  );
}

function Pager({ index }: { index: number }) {
  const actions = ["", "See your album", "Things you love", "2027 surprises", "Read my letter", "Make a wish"];
  return (
    <nav aria-label="Continue the story" className="pager flex justify-center items-center gap-3.5">
      <a href={"#" + chapters[index - 1].slug} className="circle glass" aria-label="Previous chapter">
        <ArrowLeft size={20} />
      </a>
      <a className="primary" href={"#" + chapters[index + 1].slug}>
        {actions[index]} <ArrowRight size={18} />
      </a>
    </nav>
  );
}

function Chapter({ index, onOpen }: { index: number; onOpen: () => void }) {
  const main = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    main.current?.focus({ preventScroll: true });
  }, []);

  return (
    <motion.main tabIndex={-1} ref={main}
        aria-label={chapters[index].name}
        initial={index && !reduced ? { opacity: 0, y: 18 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.4, ease: "easeOut" }}
        exit={{ opacity: 0, y: reduced ? 0 : -12, transition: { duration: reduced ? 0 : 0.2 } }}
        className={"relative flex flex-1 flex-col items-center justify-center outline-none " + (index ? "chapter" : "opening")}>
        {index === 0 && <Cover onOpen={onOpen} />}
        {index === 1 && <Moments />}
        {index === 2 && <Album />}
        {index === 3 && <Favourites />}
        {index === 4 && <Surprises />}
        {index === 5 && <Letter />}
        {index === 6 && <Wish />}
        {index > 0 && index < 6 && <Pager index={index} />}
    </motion.main>
  );
}

export default function Page() {
  const index = useSyncExternalStore(subscribe, currentChapter, () => 0);
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const player = audio.current;
    if (!player) return;

    player.volume = 0.45;
    player.play()
      .then(() => setFailed(false))
      .catch(() => setFailed(true));

    const stopWhenHidden = () => {
      if (document.visibilityState === "hidden") player.pause();
    };
    const stopWhenClosed = () => player.pause();
    window.addEventListener("pagehide", stopWhenClosed);
    document.addEventListener("visibilitychange", stopWhenHidden);
    return () => {
      window.removeEventListener("pagehide", stopWhenClosed);
      document.removeEventListener("visibilitychange", stopWhenHidden);
      player.pause();
    };
  }, []);

  function startMusic() {
    const player = audio.current;
    if (!player || !player.paused) return;
    setFailed(false);
    player.volume = 0.45;
    player.play().catch(() => setFailed(true));
  }

  function toggleMusic() {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    startMusic();
  }

  return (
    <MotionConfig reducedMotion="user">
      <audio ref={audio} src="/first-light.mp3" preload="none" loop
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <div className={"story relative isolate flex flex-col " + (index === 0 ? "cover" : "inside")}>
        <Sky open={index === 0 || index === 6} />
        <Header index={index} playing={playing} failed={failed} onToggleMusic={toggleMusic} />
        <AnimatePresence mode="wait">
          <Chapter key={index} index={index} onOpen={startMusic} />
        </AnimatePresence>
        {index === 0 && (
          <footer className="signature absolute inset-x-0 text-center">
            <span>From</span> <span className="font-script">{sender}</span>
          </footer>
        )}
      </div>
    </MotionConfig>
  );
}
