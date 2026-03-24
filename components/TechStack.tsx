"use client";
import { motion } from "framer-motion";

const techs = [
  { name: "React",      color: "#61DAFB", emoji: "⚛️" },
  { name: "Next.js",    color: "#ffffff", emoji: "▲"  },
  { name: "Node.js",    color: "#68A063", emoji: "🟢" },
  { name: "Flutter",    color: "#54C5F8", emoji: "💙" },
  { name: "Python",     color: "#FFD43B", emoji: "🐍" },
  { name: "MongoDB",    color: "#4DB33D", emoji: "🍃" },
  { name: "TypeScript", color: "#3178C6", emoji: "📘" },
  { name: "Tailwind",   color: "#38BDF8", emoji: "🎨" },
  { name: "Firebase",   color: "#FFCA28", emoji: "🔥" },
  { name: "OpenAI",     color: "#10A37F", emoji: "🤖" },
  { name: "Docker",     color: "#2496ED", emoji: "🐳" },
  { name: "AWS",        color: "#FF9900", emoji: "☁️" },
];

export default function TechStack() {
  return (
    <section id="tech" className="section">
      <div className="divider" />
      <div className="blob w-96 h-96 top-1/2 right-0 translate-x-1/3 -translate-y-1/2"
        style={{ background: "rgba(109,40,217,0.12)" }} />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <div className="label justify-center">Tools We Use</div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <p className="mt-3 text-sm max-w-xs mx-auto" style={{ color: "rgba(255,255,255,0.38)" }}>
            Modern, battle-tested technologies to build fast, scalable products.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 mb-16">
          {techs.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, scale: 0.85, y: 10 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.4 }}
              whileHover={{ y: -5, boxShadow: `0 10px 28px ${t.color}30`, borderColor: `${t.color}60` }}
              className="flex flex-col items-center gap-4 py-8 px-4 rounded-3xl cursor-pointer"
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
                transition: "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
              }}
            >
              <span className="text-4xl leading-none drop-shadow-lg">{t.emoji}</span>
              <span className="text-sm font-semibold tracking-wider uppercase text-center" style={{ color: "rgba(255,255,255,0.6)" }}>
                {t.name}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Marquee */}
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to right,#08080e,transparent)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to left,#08080e,transparent)" }} />
          <div className="flex gap-3 w-max animate-marquee">
            {[...techs, ...techs].map((t, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-4 py-2 rounded-full flex-shrink-0"
                style={{ background: `${t.color}10`, border: `1px solid ${t.color}20` }}
              >
                <span className="text-sm">{t.emoji}</span>
                <span className="text-xs font-medium" style={{ color: t.color }}>{t.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
