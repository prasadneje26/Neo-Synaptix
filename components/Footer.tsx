"use client";
import { motion } from "framer-motion";
import { Github, Twitter, Linkedin, Instagram } from "lucide-react";

// Map label → section id to scroll to (null = no scroll target)
const nav: Record<string, { label: string; id: string | null }[]> = {
  Services: [
    { label: "Web Development", id: "services" },
    { label: "App Development", id: "services" },
    { label: "AI Solutions",    id: "services" },
    { label: "UI/UX Design",    id: "services" },
  ],
  Company: [
    { label: "About Us",  id: "about"     },
    { label: "Portfolio", id: "portfolio" },
    { label: "Process",   id: "process"   },
    { label: "Contact",   id: "contact"   },
  ],
  Legal: [
    { label: "Privacy Policy",   id: null },
    { label: "Terms of Service", id: null },
  ],
};

const socials = [
  { Icon: Github,    href: "#", label: "GitHub"    },
  { Icon: Twitter,   href: "#", label: "Twitter"   },
  { Icon: Linkedin,  href: "#", label: "LinkedIn"  },
  { Icon: Instagram, href: "#", label: "Instagram" },
];

export default function Footer() {
  return (
    <footer
      className="relative pt-24 pb-12 overflow-hidden"
      style={{ borderTop: "1px solid rgba(124,58,237,0.12)" }}
    >
      <div className="blob w-96 h-72 top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ background: "rgba(109,40,217,0.1)" }} />

      <div className="container relative z-10 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="text-xl font-bold gradient-text mb-3 tracking-tight">Neo Synaptix</div>
            <p className="text-sm leading-relaxed mb-6 max-w-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
              We engineer digital experiences that push boundaries.
              Web, App & AI solutions for the future.
            </p>
            <div className="flex gap-2.5">
              {socials.map(({ Icon, href, label }) => (
                <motion.a
                  key={label} href={href} aria-label={label}
                  whileHover={{ scale: 1.1, boxShadow: "0 0 14px rgba(168,85,247,0.3)" }}
                  whileTap={{ scale: 0.92 }}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    color: "rgba(255,255,255,0.4)",
                  }}
                >
                  <Icon size={14} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(nav).map(([cat, items]) => (
            <div key={cat}>
              <h4 className="text-xs font-semibold tracking-widest uppercase mb-4"
                style={{ color: "rgba(255,255,255,0.45)" }}>{cat}</h4>
              <ul className="space-y-2.5">
                {items.map(({ label, id }) => (
                  <li key={label}>
                    {id ? (
                      <button
                        onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}
                        className="text-sm transition-colors duration-200 text-left"
                        style={{ color: "rgba(255,255,255,0.32)" }}
                        onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                        onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.32)")}
                      >
                        {label}
                      </button>
                    ) : (
                      <span className="text-sm" style={{ color: "rgba(255,255,255,0.18)", cursor: "default" }}>
                        {label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="flex flex-col sm:flex-row items-center justify-between pt-6 gap-2"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.22)" }}>
            © 2025 Neo Synaptix. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.15)" }}>
            Built with ❤️ using Next.js & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
