"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, MotionConfig, useReducedMotion, useSpring } from "framer-motion";
import { ArrowLeft, ArrowRight, Heart, Mail } from "lucide-react";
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

function LoginFireworks({ burstRef }: { burstRef: React.MutableRefObject<((x: number, y: number) => void) | null> }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let width = 0;
    let height = 0;
    const resize = () => {
      const scale = Math.min(2, devicePixelRatio || 1);
      width = innerWidth;
      height = innerHeight;
      canvas.width = width * scale;
      canvas.height = height * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.globalCompositeOperation = "lighter";
    };
    resize();
    window.addEventListener("resize", resize);

    type Spark = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      born: number;
      duration: number;
      color: string;
    };

    const palette = ["#ffdd8d", "#ffe7b8", "#ffb0b0", "#ff9eb3", "#edd5ff"];
    const sparks: Spark[] = [];
    const zones = [
      [0.17, 0.28],
      [0.5, 0.68],
      [0.83, 0.25],
      [0.44, 0.58],
      [0.24, 0.36],
      [0.56, 0.74],
      [0.76, 0.34],
      [0.5, 0.34],
    ];
    let zoneIndex = 0;

    const addBurst = (now: number, cx: number, cy: number, count: number, maxSpeed: number, durationBase: number) => {
      const primary = palette[Math.floor(Math.random() * palette.length)];
      const secondary = palette[(palette.indexOf(primary) + 2) % palette.length];
      for (let n = 0; n < count; n++) {
        const angle = (n / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.08;
        const speed = maxSpeed * (0.42 + Math.random() * 0.72);
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          born: now,
          duration: durationBase + Math.random() * 0.9,
          color: n % 4 === 0 ? secondary : primary,
        });
      }
    };

    const spawnBurst = (now: number, xRatio?: number, yRatio?: number) => {
      const [zx, zy] = zones[zoneIndex++ % zones.length];
      const cx = ((xRatio ?? zx) + (Math.random() - 0.5) * 0.1) * width;
      const cy = ((yRatio ?? zy) + (Math.random() - 0.5) * 0.1) * height;
      const onCard = (yRatio ?? zy) > 0.48 && (xRatio ?? zx) > 0.32 && (xRatio ?? zx) < 0.68;
      const maxSpeed = onCard ? Math.min(width * 0.22, height * 0.2) : Math.min(width * 0.32, height * 0.3);
      addBurst(now, cx, cy, onCard ? 54 : 78, maxSpeed, onCard ? 1.15 : 1.4);
    };

    burstRef.current = (x: number, y: number) => {
      addBurst(performance.now(), x, y, 36, 105, 0.9);
    };

    const start = performance.now();
    spawnBurst(start, 0.18, 0.26);
    spawnBurst(start - 350, 0.83, 0.24);
    spawnBurst(start - 150, 0.5, 0.68);
    let lastSpawn = start;
    let frame = 0;

    const paint = (now: number) => {
      frame = requestAnimationFrame(paint);
      if (document.hidden) {
        lastSpawn = now;
        return;
      }
      if (now - lastSpawn > 760) {
        spawnBurst(now);
        lastSpawn = now;
      }

      ctx.clearRect(0, 0, width, height);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        const t = (now - s.born) / 1000;
        if (t < 0) continue;
        if (t > s.duration) {
          sparks.splice(i, 1);
          continue;
        }
        const tail = Math.max(0, t - 0.12);
        const from = (1 - Math.exp(-1.75 * tail)) / 1.75;
        const to = (1 - Math.exp(-1.75 * t)) / 1.75;
        const x = s.x + s.vx * to;
        const y = s.y + s.vy * to + 38 * t * t;

        ctx.strokeStyle = s.color;
        ctx.globalAlpha = (1 - t / s.duration) * 0.82;
        ctx.lineWidth = 1.35;
        ctx.beginPath();
        ctx.moveTo(s.x + s.vx * from, s.y + s.vy * from + 38 * tail * tail);
        ctx.lineTo(x, y);
        ctx.stroke();

        ctx.fillStyle = "#fff4c9";
        ctx.fillRect(x - 1, y - 1, 2, 2);
      }
    };

    frame = requestAnimationFrame(paint);
    return () => {
      burstRef.current = null;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [burstRef]);

  return <canvas className="fixed inset-0 w-full h-full pointer-events-none z-10" ref={ref} aria-hidden="true" />;
}

function PinGate({ onUnlock }: { onUnlock: () => void }) {
  const [digits, setDigits] = useState("");
  const [error, setError] = useState(false);
  const [errorCount, setErrorCount] = useState(0);
  const burstRef = useRef<((x: number, y: number) => void) | null>(null);

  const addDigit = useCallback((digit: string) => {
    if (digits.length >= 4) return;
    setError(false);
    const next = digits + digit;
    if (next.length === 4) {
      if (next === "1519") onUnlock();
      else {
        setError(true);
        setErrorCount((count) => count + 1);
      }
      setDigits("");
      return;
    }
    setDigits(next);
  }, [digits, onUnlock]);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (/^\d$/.test(event.key)) {
        burstRef.current?.(innerWidth * (0.44 + Math.random() * 0.12), innerHeight * (0.58 + Math.random() * 0.18));
        addDigit(event.key);
      }
      if (event.key === "Backspace") {
        setDigits((value) => value.slice(0, -1));
        setError(false);
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [addDigit]);

  return (
    <main className="pin-gate">
      <LoginFireworks burstRef={burstRef} />
      <section className="pin-card" aria-labelledby="pin-title">
        <span className="pin-badge">✦ Happy New Year 2027 ✦</span>
        <p className="pin-kicker">A LITTLE SURPRISE AWAITS</p>
        <span className="pin-for font-display">For</span>
        <h1 id="pin-title" className="pin-name font-script">{fullRecipient}</h1>
        <p className="pin-prompt">Enter the secret code to open it</p>
        <div className="pin-dots" aria-label={`${digits.length} of 4 digits entered`}>
          {Array.from({ length: 4 }, (_, i) => (
            <span key={i} className={i < digits.length ? "filled" : ""} />
          ))}
        </div>
        <div className="pin-keypad" aria-label="Secret code keypad">
          {[
            "1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "back",
          ].map((key, i) => key ? (
            <button key={key} type="button" aria-label={key === "back" ? "Delete last digit" : key}
              onClick={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                burstRef.current?.(rect.left + rect.width / 2, rect.top + rect.height / 2);
                if (key === "back") {
                  setDigits((value) => value.slice(0, -1));
                  setError(false);
                } else {
                  addDigit(key);
                }
              }}>
              {key === "back" ? "⌫" : key}
            </button>
          ) : <span key={`empty-${i}`} aria-hidden="true" />)}
        </div>
        <div className="pin-error" role="status" aria-live="polite">
          {error && (
            <span key={errorCount} className="pin-error-pill">
              Wrong password! Phir se try karo.
            </span>
          )}
        </div>
      </section>
    </main>
  );
}

function Header({ index, playing, failed, onToggleMusic }: {
  index: number;
  playing: boolean;
  failed: boolean;
  onToggleMusic: () => void;
}) {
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
      </div>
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
  const audio = useRef<HTMLAudioElement | null>(null);
  const unlockedRef = useRef(false);
  const [unlocked, setUnlocked] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  const destroyAudio = useCallback(() => {
    const player = audio.current;
    if (!player) return;
    player.pause();
    player.removeAttribute("src");
    player.src = "";
    player.load();
    audio.current = null;
    setPlaying(false);
    if ("mediaSession" in navigator) {
      navigator.mediaSession.playbackState = "none";
    }
  }, []);

  const createAudio = useCallback(() => {
    if (audio.current) return audio.current;
    const player = new Audio("/song.mp3");
    player.loop = true;
    player.preload = "auto";
    player.volume = 0.45;
    player.addEventListener("playing", () => setPlaying(true));
    player.addEventListener("pause", () => setPlaying(false));
    player.addEventListener("ended", () => setPlaying(false));
    audio.current = player;
    return player;
  }, []);

  useEffect(() => {
    if (!unlocked) {
      unlockedRef.current = false;
      destroyAudio();
      return;
    }

    unlockedRef.current = true;
    const stopPlayback = () => {
      audio.current?.pause();
      if ("mediaSession" in navigator) {
        navigator.mediaSession.playbackState = "paused";
      }
    };
    const stopWhenHidden = () => {
      if (document.hidden || document.visibilityState === "hidden") {
        stopPlayback();
      }
    };

    window.addEventListener("pagehide", destroyAudio);
    window.addEventListener("beforeunload", destroyAudio);
    window.addEventListener("unload", destroyAudio);
    document.addEventListener("visibilitychange", stopWhenHidden);
    document.addEventListener("freeze", stopPlayback);
    return () => {
      window.removeEventListener("pagehide", destroyAudio);
      window.removeEventListener("beforeunload", destroyAudio);
      window.removeEventListener("unload", destroyAudio);
      document.removeEventListener("visibilitychange", stopWhenHidden);
      document.removeEventListener("freeze", stopPlayback);
      destroyAudio();
    };
  }, [unlocked, destroyAudio]);

  function startMusic() {
    if (!unlockedRef.current || document.hidden) return;
    const player = createAudio();
    if (!player.paused) return;
    setFailed(false);
    player.volume = 0.45;
    player.play()
      .then(() => setFailed(false))
      .catch(() => setFailed(true));
  }

  function toggleMusic() {
    if (!unlockedRef.current) return;
    const player = audio.current;
    if (player && !player.paused) {
      player.pause();
      return;
    }
    startMusic();
  }

  function unlockSite() {
    unlockedRef.current = true;
    setUnlocked(true);
    startMusic();
  }

  return (
    <MotionConfig reducedMotion="user">
      {!unlocked ? <PinGate onUnlock={unlockSite} /> : (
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
      )}
    </MotionConfig>
  );
}
