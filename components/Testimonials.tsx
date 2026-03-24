"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const list = [
  {
    name: "James Carter", role: "CEO, TechVenture", color: "#a855f7",
    text: "Neo Synaptix transformed our vision into a stunning product. The attention to detail is unmatched. Our conversion rate jumped 40% after launch.",
  },
  {
    name: "Priya Sharma", role: "Founder, HealthSync", color: "#7c3aed",
    text: "They delivered our app 2 weeks ahead of schedule with zero compromises on quality. Genuinely one of the best teams we've worked with.",
  },
  {
    name: "Marcus Lee", role: "CTO, FinDash", color: "#c084fc",
    text: "Rare expertise in both design and development. They built our complex financial dashboard with clean code and a beautiful UI.",
  },
  {
    name: "Sofia Reyes", role: "Marketing Director, Nexa", color: "#a855f7",
    text: "Our e-commerce platform saw a 3× increase in sales after Neo Synaptix rebuilt it. The performance improvements made all the difference.",
  },
];

export default function Testimonials() {
  const [cur, setCur] = useState(0);
  const t = list[cur];

  return (
    <section id="testimonials" className="section">
      <div className="divider" />
      <div className="blob w-96 h-96 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ background: "rgba(109,40,217,0.1)" }} />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <div className="label justify-center">Client Love</div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            What They <span className="gradient-text">Say</span>
          </h2>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={cur}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3 }}
              className="relative rounded-3xl p-8 md:p-10 overflow-hidden"
              style={{ background: "rgba(124,58,237,0.06)", border: `1px solid ${t.color}22` }}
            >
              <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full blur-3xl pointer-events-none"
                style={{ background: t.color, opacity: 0.08 }} />

              <div className="flex gap-2 mb-8">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>

              <p className="text-xl md:text-2xl leading-relaxed mb-10 relative z-10 font-light"
                style={{ color: "rgba(255,255,255,0.85)" }}>
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center gap-4 mt-auto">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold flex-shrink-0"
                  style={{ background: `${t.color}20`, color: t.color, border: `2px solid ${t.color}35` }}
                >
                  {t.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <div className="text-lg font-semibold text-white">{t.name}</div>
                  <div className="text-sm font-medium uppercase tracking-wider mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>{t.role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-5 mt-8">
            <motion.button
              whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
              onClick={() => setCur(c => (c - 1 + list.length) % list.length)}
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <ChevronLeft size={17} className="text-white/50" />
            </motion.button>

            <div className="flex gap-2 items-center">
              {list.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCur(i)}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === cur ? 20 : 6, height: 6,
                    background: i === cur ? "#a855f7" : "rgba(255,255,255,0.15)",
                  }}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
              onClick={() => setCur(c => (c + 1) % list.length)}
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <ChevronRight size={17} className="text-white/50" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
