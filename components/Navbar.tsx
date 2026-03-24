"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = ["Services", "Portfolio", "Process", "About", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(8,8,14,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(124,58,237,0.12)" : "none",
      }}
    >
      <div className="container px-6 h-16 flex items-center justify-between mx-auto">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-lg font-bold gradient-text tracking-tight"
        >
          Neo Synaptix
        </button>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <button key={l} onClick={() => go(l)}
              className="text-sm font-medium text-white/50 hover:text-white transition-colors duration-200 uppercase tracking-widest text-[11px]"
            >
              {l}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button onClick={() => go("Contact")} className="btn-primary text-sm px-6 py-2.5">
            Start a Project
          </button>
        </div>

        {/* Mobile */}
        <button className="md:hidden text-white/60 hover:text-white" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{ background: "rgba(8,8,14,0.97)", borderTop: "1px solid rgba(124,58,237,0.1)" }}
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {links.map(l => (
                <button key={l} onClick={() => go(l)}
                  className="text-left py-3 text-sm text-white/60 hover:text-white border-b border-white/5 last:border-0 transition-colors">
                  {l}
                </button>
              ))}
              <button onClick={() => go("Contact")} className="btn-primary mt-3 w-full">
                Start a Project
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
