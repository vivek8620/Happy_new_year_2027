import { useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  Coffee,
  Gift,
  Heart,
  Mountain,
  Music,
  RotateCw,
  Sparkles,
  Star,
  Ticket,
} from "lucide-react";
import { recipient, reasons, vouchers } from "./story";

const STORAGE_KEY = "new-year-2027-vouchers";
const CARD_ICONS = [Heart, Sparkles, Star, Music, Mountain, Coffee];

function subscribeVouchers(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

function getVoucherSnapshot() {
  try {
    return localStorage.getItem(STORAGE_KEY) || "{}";
  } catch {
    return "{}";
  }
}

export function Surprises() {
  const reduced = useReducedMotion();
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const claimedJson = useSyncExternalStore(subscribeVouchers, getVoucherSnapshot, () => "{}");
  const claimed: Record<string, boolean> = JSON.parse(claimedJson);

  function toggleFlip(id: string) {
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function claimVoucher(id: string) {
    const next = { ...claimed, [id]: true };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event("storage"));
    } catch {
      // Ignore storage errors
    }
  }

  return (
    <section className="surprises text-center w-full">
      <h1 className="chapter-title">2027 Surprises</h1>
      <p className="hint">
        Tap any card to read a quiet truth, {recipient} — aur neeche apne 2027 vouchers claim karo.
      </p>

      {/* 3D Flip Cards */}
      <div className="flip-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mx-auto">
        {reasons.map((item, i) => {
          const isFlipped = !!flipped[item.id];
          const Icon = CARD_ICONS[i % CARD_ICONS.length];
          return (
            <motion.button
              type="button"
              key={item.id}
              className="flip-card text-left"
              aria-pressed={isFlipped}
              onClick={() => toggleFlip(item.id)}
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <span className={"flip-inner block relative w-full h-full" + (isFlipped ? " is-flipped" : "")}>
                <span className="flip-face flip-front glass flex flex-col justify-between">
                  <span className="flex items-center justify-between gap-2">
                    <span className="flip-tag">{item.tag}</span>
                    <span className="flip-icon">
                      <Icon size={16} />
                    </span>
                  </span>
                  <span className="block my-auto py-3">
                    <span className="flip-title font-display block">{item.title}</span>
                    <span className="flip-teaser block">{item.teaser}</span>
                  </span>
                  <span className="flip-foot flex items-center justify-between">
                    <span>Tap to reveal</span>
                    <RotateCw size={14} />
                  </span>
                </span>

                <span className="flip-face flip-back flex flex-col justify-between">
                  <span className="flex items-center justify-between gap-2">
                    <span className="flip-tag">For {recipient}</span>
                    <Heart size={16} fill="currentColor" />
                  </span>
                  <span className="flip-secret block my-auto py-2">{item.secret}</span>
                  <span className="flip-foot flex items-center justify-between">
                    <span>Tap to flip back</span>
                    <Sparkles size={14} />
                  </span>
                </span>
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* 2027 Treat Vouchers */}
      <div className="vouchers-wrap mx-auto">
        <div className="vouchers-head inline-flex items-center gap-2">
          <Gift size={16} />
          <span>2027 Treat Vouchers</span>
        </div>
        <div className="voucher-grid grid grid-cols-1 md:grid-cols-2">
          {vouchers.map((v, i) => {
            const isClaimed = !!claimed[v.id];
            return (
              <motion.div
                key={v.id}
                className={"voucher glass text-left flex flex-col justify-between" + (isClaimed ? " is-claimed" : "")}
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.18 + i * 0.06 }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="voucher-badge">{v.badge}</span>
                    <Ticket size={17} className="voucher-ticket" />
                  </div>
                  <h2 className="font-display voucher-title">{v.title}</h2>
                  <p className="voucher-note">{v.note}</p>
                </div>
                <div className="voucher-action">
                  {isClaimed ? (
                    <span className="claimed-pill inline-flex items-center gap-1.5">
                      <CheckCircle2 size={15} /> Claimed for 2027 ✨
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="claim-btn inline-flex items-center gap-1.5"
                      onClick={() => claimVoucher(v.id)}
                    >
                      <Sparkles size={14} /> Claim this wish
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
