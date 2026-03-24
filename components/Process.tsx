"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Search, Pencil, Code2, Rocket } from "lucide-react";

const steps = [
  { icon: Search, num: "01", title: "Discover", desc: "Deep-dive into your goals, audience, and competition to build a solid foundation.", color: "#a855f7" },
  { icon: Pencil, num: "02", title: "Design",   desc: "Wireframes, prototypes, and pixel-perfect UI aligned with your brand vision.",     color: "#9333ea" },
  { icon: Code2,  num: "03", title: "Build",    desc: "Clean, scalable code with modern stacks. Agile sprints with regular updates.",     color: "#7c3aed" },
  { icon: Rocket, num: "04", title: "Launch",   desc: "Deployment, testing, and post-launch support. We don't disappear after go-live.", color: "#6d28d9" },
];

export default function Process() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="process" className="section">
      <div className="divider absolute top-0 inset-x-0" />
      <div className="blob w-[500px] h-[500px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ background: "rgba(109,40,217,0.09)" }} />

      <div className="container relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="label justify-center">How We Work</div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Our <span className="gradient-text">Process</span>
          </h2>
          <p className="mt-4 text-sm max-w-sm mx-auto" style={{ color: "rgba(255,255,255,0.4)" }}>
            A clear, proven workflow from first conversation to successful launch.
          </p>
        </motion.div>

        <div className="relative">
          {/* animated connector line */}
          <div
            className="hidden lg:block absolute h-px w-full"
            style={{
              top: "2.5rem", /* Center of w-20 (80px) circle is 40px = 2.5rem */
              left: "calc(12.5% + 20px)", /* Slight adjustment based on grid gap */
              width: "75%", /* Span exactly between center of col 1 and center of col 4 */
              background: "rgba(124,58,237,0.1)",
            }}
          >
            <motion.div
              className="h-full origin-left"
              style={{ background: "linear-gradient(90deg,#a855f7,#7c3aed,#6d28d9)" }}
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, ease: "easeInOut", delay: 0.4 }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 26 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.14 + 0.2, duration: 0.5 }}
                  className="flex flex-col items-center text-center"
                >
                  {/* icon circle */}
                  <motion.div
                    className="w-20 h-20 rounded-full flex items-center justify-center mb-8 relative z-10 flex-shrink-0"
                    style={{ background: "#0d0b18", border: `2px solid ${s.color}45` }}
                    animate={inView ? {
                      boxShadow: [`0 0 0px ${s.color}00`, `0 0 30px ${s.color}45`, `0 0 0px ${s.color}00`],
                    } : {}}
                    transition={{ delay: i * 0.14 + 0.9, duration: 2.5, repeat: Infinity }}
                  >
                    <Icon size={28} style={{ color: s.color }} />
                  </motion.div>

                  <div className="text-sm font-bold tracking-[0.2em] mb-3" style={{ color: `${s.color}80` }}>
                    STEP {s.num}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{s.title}</h3>
                  <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
                    {s.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
