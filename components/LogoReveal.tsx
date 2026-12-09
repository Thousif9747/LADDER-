"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SEEN_KEY = "db-ladders-logo-reveal";

export function LogoReveal() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem(SEEN_KEY) === "seen";
    if (reduced || seen) { setShow(false); return; }
    sessionStorage.setItem(SEEN_KEY, "seen");
    const timer = window.setTimeout(() => setShow(false), 2350);
    return () => window.clearTimeout(timer);
  }, []);

  return <AnimatePresence>
    {show && <motion.div className="logo-reveal" aria-hidden="true"
      initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .45 }}>
      <div className="reveal-stage">
        <motion.div className="reveal-glow" initial={{ scale: .35, opacity: 0 }} animate={{ scale: 1.75, opacity: [0, .9, 0] }}
          transition={{ duration: 1.75, ease: "easeOut" }} />
        <motion.div className="reveal-ring" initial={{ scale: .5, opacity: 0 }} animate={{ scale: 1.35, opacity: [0, .8, 0] }}
          transition={{ duration: 1.5, delay: .1, ease: "easeOut" }} />
        <motion.div className="reveal-ring two" initial={{ scale: .5, opacity: 0 }} animate={{ scale: 1.5, opacity: [0, .55, 0] }}
          transition={{ duration: 1.8, delay: .28, ease: "easeOut" }} />
        <motion.img className="reveal-logo" src="/dbd-logo.png" alt="" width="300" height="310"
          initial={{ scale: .68, opacity: 0, rotate: -5, y: 14 }}
          animate={{ scale: 1, opacity: 1, rotate: 0, y: 0 }}
          transition={{ type: "spring", stiffness: 130, damping: 15, mass: .8, delay: .1 }} />
      </div>
      <div className="reveal-track"><motion.div className="reveal-bar"
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 2, ease: "easeInOut" }} /></div>
    </motion.div>}
  </AnimatePresence>;
}
