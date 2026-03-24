"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [pct, setPct]       = useState(0);
  const [show, setShow]     = useState(true);

  useEffect(() => {
    const iv = setInterval(() => {
      setPct(p => {
        if (p >= 100) { clearInterval(iv); setTimeout(() => setShow(false), 400); return 100; }
        return p + 1;
      });
    }, 18);
    return () => clearInterval(iv);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center grid-bg"
          style={{ background: "#08080e" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* purple glow */}
          <div className="blob w-96 h-96 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-60"
            style={{ background: "rgba(124,58,237,0.25)" }} />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10 text-center"
          >
            <div className="text-3xl md:text-5xl font-bold mb-1 gradient-text tracking-tight">
              Neo Synaptix
            </div>
            <p className="text-xs tracking-[0.35em] text-white/30 uppercase mb-10">
              Engineering the Future
            </p>

            {/* bar */}
            <div className="w-52 h-[2px] rounded-full mx-auto overflow-hidden"
              style={{ background: "rgba(255,255,255,0.07)" }}>
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg,#a855f7,#7c3aed)" }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.05 }}
              />
            </div>
            <p className="text-[10px] text-white/20 mt-2 tracking-widest">{pct}%</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
