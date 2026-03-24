"use client";
import { motion } from "framer-motion";
import { Globe, Smartphone, Brain, Palette, ShoppingCart, Zap } from "lucide-react";

const services = [
  { icon: Globe,        title: "Web Development",   desc: "High-performance websites and web apps built with Next.js, React, and modern stacks.", tags: ["Next.js", "React", "Node.js"],          color: "#a855f7" },
  { icon: Smartphone,   title: "App Development",   desc: "Cross-platform mobile apps with Flutter and React Native. Native feel, beautiful UI.",  tags: ["Flutter", "React Native", "iOS/Android"], color: "#9333ea" },
  { icon: Brain,        title: "AI Solutions",      desc: "Chatbots, recommendation engines, automation, and custom ML models built for scale.",   tags: ["OpenAI", "LangChain", "Python"],         color: "#7c3aed" },
  { icon: Palette,      title: "UI/UX Design",      desc: "Pixel-perfect designs that convert. From wireframes to interactive prototypes.",        tags: ["Figma", "Prototyping", "Design Systems"], color: "#a855f7" },
  { icon: ShoppingCart, title: "E-Commerce",        desc: "Full-featured stores with payment integration, inventory management, and analytics.",   tags: ["Shopify", "WooCommerce", "Stripe"],       color: "#9333ea" },
  { icon: Zap,          title: "Performance & SEO", desc: "Speed optimisation, Core Web Vitals, and SEO strategies that drive organic growth.",    tags: ["Lighthouse", "SEO", "Analytics"],         color: "#7c3aed" },
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="blob w-[500px] h-[500px] -top-32 left-1/2 -translate-x-1/2"
        style={{ background: "rgba(109,40,217,0.1)" }} />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <div className="label justify-center">What We Do</div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="mt-4 text-sm max-w-sm mx-auto" style={{ color: "rgba(255,255,255,0.4)" }}>
            Everything you need to build, launch, and grow a world-class digital product.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                className="card p-10 flex flex-col items-start"
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-lg"
                  style={{ background: `${s.color}15`, border: `1px solid ${s.color}30`, boxShadow: `0 8px 32px ${s.color}20` }}
                >
                  <Icon size={28} style={{ color: s.color }} />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{s.title}</h3>
                <p className="text-base leading-relaxed mb-8 flex-grow" style={{ color: "rgba(255,255,255,0.5)" }}>
                  {s.desc}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {s.tags.map(t => (
                    <span
                      key={t}
                      className="text-[10px] px-2.5 py-1 rounded-full"
                      style={{ background: `${s.color}10`, color: s.color, border: `1px solid ${s.color}20` }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
