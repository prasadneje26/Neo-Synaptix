"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

const filters = ["All", "Web", "App", "AI", "E-Commerce"];

const projects = [
  { title: "NexaStore",   category: "E-Commerce", desc: "Full-stack e-commerce with AI-powered recommendations and real-time inventory.",    tech: ["Next.js", "Stripe", "MongoDB"],    color: "#a855f7" },
  { title: "MindFlow AI", category: "AI",         desc: "AI productivity assistant with natural language task management and scheduling.",    tech: ["Python", "OpenAI", "React"],       color: "#9333ea" },
  { title: "UrbanRide",   category: "App",        desc: "Cross-platform ride-sharing app with real-time GPS tracking and driver matching.",  tech: ["Flutter", "Firebase", "Maps API"], color: "#7c3aed" },
  { title: "FinDash",     category: "Web",        desc: "Financial analytics dashboard with live market data and portfolio tracking.",       tech: ["React", "D3.js", "Node.js"],       color: "#a855f7" },
  { title: "HealthSync",  category: "App",        desc: "Health monitoring app with wearable integration and AI-powered insights.",         tech: ["React Native", "HealthKit", "ML"], color: "#9333ea" },
  { title: "ChatGenius",  category: "AI",         desc: "Enterprise AI chatbot platform with custom training and multi-language support.",   tech: ["LangChain", "FastAPI", "Vue.js"],  color: "#7c3aed" },
];

export default function Portfolio() {
  const [active, setActive] = useState("All");
  const filtered = projects.filter(p => active === "All" || p.category === active);

  return (
    <section id="portfolio" className="section">
      <div className="divider absolute top-0 inset-x-0" />
      <div className="blob w-[400px] h-[400px] bottom-0 right-0 translate-x-1/3 translate-y-1/3"
        style={{ background: "rgba(109,40,217,0.12)" }} />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="label justify-center">Our Work</div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">
            Featured <span className="gradient-text">Projects</span>
          </h2>

          {/* filter pills */}
          <div className="flex flex-wrap justify-center gap-2">
            {filters.map(f => (
              <motion.button
                key={f}
                whileTap={{ scale: 0.93 }}
                onClick={() => setActive(f)}
                className="px-5 py-2 rounded-full text-xs font-medium transition-all duration-200"
                style={{
                  background: active === f ? "linear-gradient(135deg,#a855f7,#7c3aed)" : "rgba(255,255,255,0.04)",
                  color: active === f ? "#fff" : "rgba(255,255,255,0.5)",
                  border: active === f ? "none" : "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {f}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="card group p-8 flex flex-col"
              >
                <div className="flex items-center justify-between mb-6">
                  <span
                    className="text-[10px] px-2.5 py-1 rounded-full font-medium tracking-wider uppercase"
                    style={{ background: `${p.color}15`, color: p.color, border: `1px solid ${p.color}25` }}
                  >
                    {p.category}
                  </span>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button className="w-7 h-7 rounded-lg glass flex items-center justify-center text-white/40 hover:text-white transition-colors">
                      <Github size={12} />
                    </button>
                    <button className="w-7 h-7 rounded-lg glass flex items-center justify-center text-white/40 hover:text-white transition-colors">
                      <ArrowUpRight size={12} />
                    </button>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-3">{p.title}</h3>
                <p className="text-base leading-relaxed flex-1" style={{ color: "rgba(255,255,255,0.5)" }}>
                  {p.desc}
                </p>

                <div
                  className="flex items-center justify-between mt-6 pt-5"
                  style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
                >
                  <div className="flex flex-wrap gap-1.5">
                    {p.tech.map(t => (
                      <span
                        key={t}
                        className="text-[10px] px-2 py-0.5 rounded"
                        style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.35)" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span
                    className="text-[11px] font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: p.color }}
                  >
                    View <ArrowUpRight size={11} />
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
