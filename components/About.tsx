"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 50, label: "Projects Completed", suffix: "+" },
  { value: 30, label: "Happy Clients",       suffix: "+" },
  { value: 3,  label: "Years Experience",    suffix: "+" },
  { value: 99, label: "Client Satisfaction", suffix: "%" },
];

const team = [
  { name: "Alex Chen",  role: "CEO & Full-Stack Dev",  initials: "AC", color: "#a855f7" },
  { name: "Sara Malik", role: "Lead UI/UX Designer",   initials: "SM", color: "#7c3aed" },
  { name: "Dev Patel",  role: "AI Engineer",           initials: "DP", color: "#c084fc" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = 16;
    const increment = value / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) { setCount(value); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, step);
    return () => clearInterval(timer);
  }, [inView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="blob w-96 h-96 top-1/2 left-0 -translate-x-1/2 -translate-y-1/2"
        style={{ background: "rgba(124,58,237,0.12)" }} />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="label">Who We Are</div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Building the <span className="gradient-text">Future</span>
              <br />of Digital
            </h2>
            <p className="text-sm leading-7 mb-4" style={{ color: "rgba(255,255,255,0.48)" }}>
              Neo Synaptix is a forward-thinking digital agency specializing in web, mobile,
              and AI solutions. We partner with startups and businesses to build products
              that stand out in a crowded digital world.
            </p>
            <p className="text-sm leading-7 mb-10" style={{ color: "rgba(255,255,255,0.38)" }}>
              Our team combines technical excellence with creative vision — delivering not
              just code, but experiences that users love and businesses rely on.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="glass p-5 rounded-2xl"
                >
                  <div className="text-3xl font-bold gradient-text mb-1">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs" style={{ color: "rgba(255,255,255,0.38)" }}>{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Team */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-4"
          >
            <p className="text-xs tracking-widest uppercase mb-2" style={{ color: "rgba(255,255,255,0.3)" }}>
              Meet the Team
            </p>
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                whileHover={{ x: 6 }}
                className="glass p-5 rounded-2xl flex items-center gap-4 cursor-pointer"
                style={{ border: `1px solid ${member.color}20` }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{ background: `${member.color}18`, color: member.color, border: `1.5px solid ${member.color}35` }}
                >
                  {member.initials}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-white text-sm">{member.name}</div>
                  <div className="text-xs mt-0.5" style={{ color: member.color }}>{member.role}</div>
                </div>
                <div className="w-2 h-2 rounded-full animate-pulse flex-shrink-0"
                  style={{ background: member.color }} />
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
