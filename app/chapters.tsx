import { useRef, useState } from "react";
import { motion, useReducedMotion, type PanInfo } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, Heart, X } from "lucide-react";
import { favourites, letter, memoryPhoto, moments, photos, recipient, sender } from "./story";

export function Moments() {
  const reduced = useReducedMotion();
  return (
    <section className="moments flex items-center justify-center">
      <div>
        <h1 className="chapter-title">Mujhe yaad hai...</h1>
        <ol className="timeline">
          {moments.map(({ date, text }, i) => (
            <motion.li className="relative" key={date}
              initial={reduced ? false : { opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.14, duration: 0.46 }}>
              <h2 className="font-display">{date}</h2>
              <p>{text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
      <motion.figure className="print"
        initial={reduced ? false : { rotate: -7, scale: 0.82, y: -32 }}
        animate={{ rotate: 6, scale: 1, y: 0 }}
        whileHover={reduced ? undefined : { rotate: 1.5, scale: 1.035 }}
        transition={{ type: "spring", stiffness: 145, damping: 18 }}>
        <Image src={memoryPhoto.src} alt={memoryPhoto.alt} width={640} height={800} sizes="320px" />
        <figcaption className="font-script flex items-center justify-center gap-3">
          {memoryPhoto.caption} <Heart size={20} strokeWidth={1.5} />
        </figcaption>
      </motion.figure>
    </section>
  );
}

export function Album() {
  const [active, setActive] = useState(0);
  const preview = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  const count = photos.length;
  const photo = photos[active];
  const shift = (step: number) => setActive((i) => (i + step + count) % count);
  function endDrag(_: PointerEvent | MouseEvent | TouchEvent, { offset, velocity }: PanInfo) {
    if (Math.abs(offset.x) > 48 || (Math.abs(offset.x) > 12 && Math.abs(velocity.x) > 460)) {
      shift(offset.x < 0 ? 1 : -1);
    }
  }
  const swipe = {
    drag: "x" as const,
    dragConstraints: { left: 0, right: 0 },
    dragElastic: 0.66,
    dragMomentum: false,
    dragTransition: { bounceStiffness: 450, bounceDamping: 32 },
    onDragEnd: endDrag,
  };

  const controls = (
    <>
      <button className="circle glass prev" aria-label="Previous photo" onClick={() => shift(-1)}>
        <ChevronLeft size={23} />
      </button>
      <button className="circle glass next" aria-label="Next photo" onClick={() => shift(1)}>
        <ChevronRight size={23} />
      </button>
    </>
  );

  return (
    <section className="album text-center w-full"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") shift(-1);
        if (event.key === "ArrowRight") shift(1);
      }}>
      <h1 className="chapter-title">Your little album</h1>
      <div className="album-stack relative mx-auto">
        {photos.map(({ src, alt, caption }, i) => {
          const half = Math.floor(count / 2);
          const offset = (i - active + count + half) % count - half;
          const imageSrc = typeof src === "string" ? src : src.src;
          return (
            <div key={caption + i} className="photo-slot absolute inset-0" data-position={offset}>
              <motion.button className="print w-full h-full" {...swipe} drag={offset === 0 ? "x" : false}
                initial={reduced ? false : { opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                whileDrag={reduced ? undefined : { scale: 1.035, rotate: -3 }}
                transition={{ type: "spring", stiffness: 215, damping: 23 }}
                aria-label={offset === 0 ? "Enlarge photo" : "View " + caption}
                tabIndex={offset === 0 ? 0 : -1}
                aria-hidden={offset !== 0}
                onTap={() => offset === 0 ? preview.current?.showModal() : setActive(i)}>
                <span className="photo-mat block relative overflow-hidden">
                  <span aria-hidden="true" className="photo-fill absolute inset-0"
                    style={{ backgroundImage: `url("${imageSrc}")` }} />
                  <Image src={src} alt={alt} width={640} height={800} sizes="(max-width: 600px) 64vw, 340px"
                    draggable={false} className={"photo-full" + (typeof src !== "string" && src.height / src.width > 1.6 ? " strip" : "")} />
                  {!offset && <span className="expand absolute top-2 right-2 p-2 rounded-full"><Expand size={16} /></span>}
                </span>
                <span className="caption block font-script">{caption}</span>
              </motion.button>
            </div>
          );
        })}
        {controls}
      </div>
      <p className="album-counter" aria-live="polite">
        <span className="sr-only">{photo.caption}, photo </span>0{active + 1} <span>/</span> 0{count}
      </p>
      <dialog ref={preview} className="lightbox" aria-label="Photo viewer"
        onClick={(event) => { if (event.target === preview.current) preview.current.close(); }}>
        <button className="circle glass absolute right-5 top-5" aria-label="Close photo"
          onClick={() => preview.current?.close()}><X size={24} /></button>
        <motion.div key={photo.caption} {...swipe}
          initial={reduced ? false : { scale: 0.94, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.28 }}>
          <Image src={photo.src} alt={photo.alt} width={800} height={1000} unoptimized draggable={false} />
        </motion.div>
        <p className="font-script text-3xl mt-4" aria-live="polite">{photo.caption}</p>
        {controls}
      </dialog>
    </section>
  );
}

export function Favourites() {
  const [active, setActive] = useState(2);
  const reduced = useReducedMotion();
  return (
    <section className="favourites text-center">
      <h1 className="chapter-title">Things you love</h1>
      <p className="hint">Har tasveer mein tumhare liye ek wish hai.</p>
      <div className="postcards flex justify-center flex-wrap">
        {favourites.map(({ title }, i) => (
          <motion.button className="postcard" key={title} aria-pressed={i === active}
            initial={reduced ? false : { y: 30, opacity: 0, rotate: -10 }}
            animate={{ opacity: 1, rotate: i === active ? 0 : i % 2 ? 4 : -4,
              y: i === active ? -8 : 0, scale: i === active ? 1.055 : 1 }}
            transition={{ type: "spring", stiffness: 245, damping: 19,
              opacity: { duration: 0.36, delay: 0.065 * i } }}
            whileHover={i === active || reduced ? undefined : { rotate: 0, y: -5 }}
            whileTap={reduced ? undefined : { scale: 0.96 }}
            onClick={() => setActive(i)}>
            <span aria-hidden="true" className="tile block aspect-square"
              style={{ backgroundPosition: (i % 3) * 50 + "% " + (i < 3 ? 0 : 100) + "%" }} />
            <span className="block">{title}</span>
          </motion.button>
        ))}
      </div>
      <div className="postcard-note grid place-items-center mx-auto" aria-live="polite">
        <motion.p key={active} initial={reduced ? false : { y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.34 }}>
          {favourites[active].note}
        </motion.p>
      </div>
    </section>
  );
}

function Envelope() {
  return (
    <motion.div className="envelope" aria-hidden="true"
      initial={{ opacity: 0, scale: 0.7, rotate: -7 }}
      animate={{ opacity: [0, 1, 1, 0], scale: [0.7, 1, 1, 0.92], rotate: [-7, 0, 0, 3], y: [25, 0, 0, 120] }}
      transition={{ times: [0, 0.22, 0.65, 1], duration: 1.34, ease: "easeInOut" }}>
      <motion.div className="envelope-flap"
        animate={{ rotateX: -180, zIndex: [3, 3, 0, 0] }}
        transition={{ delay: 0.33, duration: 0.5, times: [0, 0.48, 0.52, 1] }} />
      <motion.div className="envelope-note" animate={{ y: "-60%" }}
        transition={{ delay: 0.66, duration: 0.45, ease: "easeInOut" }}>
        <span className="font-script">For You</span>
      </motion.div>
      <div className="envelope-pocket" />
      <motion.div className="wax" animate={{ scale: [1, 1.12, 0], opacity: [1, 1, 0] }}
        transition={{ delay: 0.14, duration: 0.3 }}>
        <Heart size={24} fill="currentColor" />
      </motion.div>
    </motion.div>
  );
}

export function Letter() {
  const reduced = useReducedMotion();
  const [opening, setOpening] = useState(!reduced);
  return (
    <>
    {opening && <Envelope />}
    <motion.article className="letter relative mx-auto"
      initial={reduced ? false : { opacity: 0, scale: 0.65, y: -35, rotate: -2 }}
      animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
      transition={{ delay: 1.02, duration: 0.52, ease: [0.18, 0.85, 0.25, 1] }}
      onAnimationComplete={() => setOpening(false)}>
      <div className="stamp absolute" aria-hidden="true"><span className="tile block aspect-square" /></div>
      <h1 className="font-script">{recipient ? "Dear " + recipient + "," : "Dear you,"}</h1>
      {letter.map((paragraph, i) => (
        <motion.p key={paragraph} initial={reduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.18 + i * 0.08, duration: 0.35 }}>
          {paragraph}
        </motion.p>
      ))}
      <motion.div className="font-script inline-flex items-center gap-3"
        initial={reduced ? false : { clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(-8px -8px -8px -8px)" }} transition={{ delay: 1.5, duration: 0.55 }}>
        {sender} <Heart size={22} strokeWidth={1.4} />
      </motion.div>
    </motion.article>
    </>
  );
}
