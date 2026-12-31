import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Download, RotateCcw, Sparkles, Star } from "lucide-react";
import { recipient, sender } from "./story";

function Fireworks() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const scale = Math.min(2, devicePixelRatio);
    const width = innerWidth;
    const height = innerHeight;
    canvas.width = width * scale;
    canvas.height = height * scale;
    ctx.scale(scale, scale);
    ctx.globalCompositeOperation = "lighter";

    const bursts = [
      [0.19, 0.32, 0], [0.82, 0.24, 0.4], [0.5, 0.18, 0.9], [0.65, 0.38, 1.5],
      [0.27, 0.26, 2.1], [0.87, 0.4, 2.9], [0.12, 0.46, 3.1], [0.5, 0.18, 3.8],
    ];
    const particles = bursts.flatMap(([x, y, delay], i) =>
      Array.from({ length: 90 }, (_, n) => {
        const angle = (n / 90) * Math.PI * 2;
        const speed = Math.min(width * 0.44, height * 0.36) * (0.45 + Math.random() * 0.8);
        // Trace a heart with the last burst. All other launches use a radial spray.
        const heart = i === bursts.length - 1;
        const radius = Math.min(width * 0.32, height * 0.19);
        const heartY = 13 * Math.cos(angle) - 5 * Math.cos(2 * angle)
          - 2 * Math.cos(3 * angle) - Math.cos(4 * angle);
        return {
          x: x * width, y: y * height,
          vx: heart ? radius * Math.sin(angle) ** 3 : Math.cos(angle) * speed,
          vy: heart ? -radius * heartY / 16 : Math.sin(angle) * speed,
          delay, duration: 1.2 + Math.random() * 1.25,
          color: heart ? "#ff9eb3" : ["#ffb0b0", "#ffdd8d", "#edd5ff"][(i + (n % 5 === 0 ? 1 : 0)) % 3],
        };
      })
    );
    const start = performance.now();
    let frame: number;
    function paint(now: number) {
      if (!ctx) return;
      const elapsed = (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);
      for (const particle of particles) {
        const t = elapsed - particle.delay;
        if (t < 0 || t > particle.duration) continue;
        ctx.strokeStyle = particle.color;
        ctx.globalAlpha = (1 - t / particle.duration) * 0.94;
        ctx.lineWidth = 1.35;
        ctx.beginPath();
        const tail = Math.max(0, t - 0.11);
        const from = (1 - Math.exp(-1.7 * tail)) / 1.7;
        const to = (1 - Math.exp(-1.7 * t)) / 1.7;
        const x = particle.x + particle.vx * to;
        const y = particle.y + particle.vy * to + 32 * t * t;
        ctx.moveTo(particle.x + particle.vx * from, particle.y + particle.vy * from + 32 * tail * tail);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.fillStyle = "#fff2bc";
        ctx.fillRect(x - 1, y - 1, 2, 2);
      }
      if (elapsed < 6.4) frame = requestAnimationFrame(paint);
    }
    frame = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(frame);
  }, []);

  return <canvas className="fixed inset-0 w-full h-full pointer-events-none" ref={ref} aria-hidden="true" />;
}

async function downloadCard() {
  const sky = new Image();
  sky.src = "/midnight-portrait-optimized.webp";
  await Promise.all([sky.decode(), document.fonts.ready]);
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  canvas.width = 1080;
  canvas.height = 1920;
  ctx.drawImage(sky, 0, 0, 1080, 1920);
  const style = getComputedStyle(document.documentElement);
  ctx.textAlign = "center";
  ctx.fillStyle = "#fff3dd";
  ctx.font = "124px " + style.getPropertyValue("--vibes");
  ctx.fillText("Happy New Year", 540, 585, 900);
  ctx.fillStyle = "#ffd09f";
  ctx.font = "500 280px " + style.getPropertyValue("--bodoni");
  ctx.fillText("2027", 540, 847);
  ctx.fillStyle = "#ffe4e1";
  ctx.font = "42px " + style.getPropertyValue("--dm");
  ctx.fillText("Iss saal tumhare sapnon ko", 540, 1000, 920);
  ctx.fillText("pahadon se bhi oonchi udaan mile.", 540, 1065, 920);
  ctx.font = "80px " + style.getPropertyValue("--vibes");
  ctx.fillText("From " + sender, 540, 1240);
  const link = document.createElement("a");
  link.href = canvas.toDataURL("image/jpeg", 0.95);
  link.download = "A-wish-for-you-2027.jpg";
  link.click();
}

export function Wish() {
  const reduced = useReducedMotion();
  const [celebration, setCelebration] = useState(0);
  const [error, setError] = useState(false);
  return (
    <section className="wish text-center">
      {celebration > 0 && <Fireworks key={celebration} />}
      <AnimatePresence mode="wait">
        {!celebration ? (
          <motion.div className="relative flex flex-col items-center" key="wish"
            exit={{ opacity: 0, transition: { duration: reduced ? 0 : 0.4 } }}>
            <motion.div className="star-orbit mb-6" aria-hidden="true"
              initial={reduced ? false : { scale: 0.5, rotate: -40 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 130, damping: 13 }}
              exit={reduced ? {} : { y: "-25vh", scale: 0.12, rotate: 85, transition: { duration: 0.4 } }}>
              <Star className="wish-star" fill="currentColor" size={62} strokeWidth={0.7} />
            </motion.div>
            <h1 className="chapter-title">Make a wish</h1>
            <p>Aankhein band karo aur dil se ek wish maango.</p>
            <div className="flex gap-3 items-center">
              <a className="circle glass" href="#letter" aria-label="Back to letter"><ArrowLeft size={18} /></a>
              <button className="primary" onClick={() => setCelebration(1)}>
                <Sparkles size={19} /> Wish kar li!
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div key="celebrate" className="relative flex flex-col items-center"
            initial={reduced ? false : { opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.48, ease: "easeOut" }}>
            <h1 className="chapter-title" aria-live="polite">Happy New Year{recipient && ", " + recipient}!</h1>
            <p>Iss saal tumhare sapnon ko pahadon se bhi oonchi udaan mile.</p>
            <button className="primary" onClick={() => downloadCard().catch(() => setError(true))}>
              <Download size={18} /> Save your card
            </button>
            {error && <span role="alert">Card save nahi hua. Please try again.</span>}
            <div className="flex gap-7 text-sm mt-6">
              <button className="flex items-center gap-2 py-3" onClick={() => setCelebration((n) => n + 1)}>
                <Sparkles size={16} /> More fireworks
              </button>
              <a href="#home" className="flex items-center gap-2 py-3">
                <RotateCcw size={16} /> Start again
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
