"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const words = ["Digital Experiences", "Web Solutions", "Mobile Apps", "AI Products"];

export default function Hero() {
  const [idx, setIdx]   = useState(0);
  const [text, setText] = useState("");
  const [del, setDel]   = useState(false);

  useEffect(() => {
    const word = words[idx];
    let t: ReturnType<typeof setTimeout>;
    if (!del && text.length < word.length)
      t = setTimeout(() => setText(word.slice(0, text.length + 1)), 72);
    else if (!del && text.length === word.length)
      t = setTimeout(() => setDel(true), 2200);
    else if (del && text.length > 0)
      t = setTimeout(() => setText(text.slice(0, -1)), 36);
    else { setDel(false); setIdx(i => (i + 1) % words.length); }
    return () => clearTimeout(t);
  }, [text, del, idx]);

  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg"
      style={{ paddingTop: 80 }}
    >
      {/* blobs */}
      <div className="blob w-[700px] h-[700px] -top-48 left-1/2 -translate-x-1/2"
        style={{ background: "rgba(109,40,217,0.2)" }} />
      <div className="blob w-64 h-64 top-1/2 -left-16 -translate-y-1/2"
        style={{ background: "rgba(124,58,237,0.14)" }} />
      <div className="blob w-64 h-64 top-1/2 -right-16 -translate-y-1/2"
        style={{ background: "rgba(168,85,247,0.1)" }} />

      <div className="container relative z-10 text-center px-6 mx-auto flex flex-col items-center">
        {/* badge */}
        <motion.div
           initial={{ opacity: 0, y: 14 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
           className="flex justify-center mb-10"
        >
          <span
             className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-[0_0_20px_rgba(124,58,237,0.15)]"
             style={{
               background: "rgba(124,58,237,0.15)",
               border: "1px solid rgba(124,58,237,0.3)",
               color: "#c084fc",
             }}
          >
            <Sparkles size={13} className="animate-pulse" />
            Next-Gen Digital Agency
            <ArrowRight size={13} />
          </span>
        </motion.div>

        {/* headline */}
        <motion.h1
           initial={{ opacity: 0, y: 22 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.65, delay: 0.1 }}
           className="text-6xl sm:text-7xl md:text-8xl font-bold leading-[1.1] tracking-tight mb-8"
        >
          We Engineer
          <br />
          <span className="gradient-text">
            {text}
            <span style={{ color: "#a855f7", opacity: 0.6 }}>|</span>
          </span>
        </motion.h1>

        {/* subtext */}
        <motion.p
           initial={{ opacity: 0, y: 16 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6, delay: 0.22 }}
           className="text-lg md:text-xl leading-relaxed mb-12 max-w-2xl mx-auto"
           style={{ color: "rgba(255,255,255,0.6)" }}
        >
          Web, App & AI solutions that push what&apos;s possible.
          We turn bold ideas into powerful, beautiful digital products.
        </motion.p>

        {/* CTAs */}
        <motion.div
           initial={{ opacity: 0, y: 14 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.55, delay: 0.34 }}
           className="flex flex-col sm:flex-row gap-5 justify-center mb-28"
        >
          <button onClick={() => go("portfolio")} className="btn-primary text-base px-8 py-4">
            View Our Work <ArrowRight size={18} />
          </button>
          <button onClick={() => go("contact")} className="btn-ghost text-base px-8 py-4">
            Start a Project
          </button>
        </motion.div>

        {/* stats row */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6, delay: 0.5 }}
           className="grid grid-cols-2 lg:grid-cols-4 shadow-2xl w-full"
           style={{
             background: "rgba(124,58,237,0.2)",
             border: "1px solid rgba(124,58,237,0.3)",
             borderRadius: 24,
             maxWidth: 800,
             margin: "0 auto",
             overflow: "hidden",
             gap: "1px",
           }}
        >
          {[
            { value: "50+",  label: "Projects Delivered" },
            { value: "30+",  label: "Happy Clients"      },
            { value: "99%",  label: "Satisfaction Rate"  },
            { value: "3+",   label: "Years Experience"   },
          ].map((s, i) => (
             <div
               key={i}
               className="flex flex-col items-center justify-center py-8 px-6 hover:bg-[rgba(124,58,237,0.05)] transition-colors duration-300"
               style={{ background: "rgba(8,8,14,0.7)" }}
             >
               <span className="text-3xl md:text-4xl font-bold gradient-text leading-none mb-3">{s.value}</span>
               <span className="text-[11px] md:text-sm font-medium tracking-wide uppercase text-center" style={{ color: "rgba(255,255,255,0.5)" }}>{s.label}</span>
             </div>
          ))}
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[9px] tracking-[0.4em] uppercase" style={{ color: "rgba(255,255,255,0.2)" }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-7"
          style={{ background: "linear-gradient(to bottom, rgba(168,85,247,0.5), transparent)" }}
        />
      </motion.div>
    </section>
  );
}
