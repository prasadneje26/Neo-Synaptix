"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MessageCircle, Mail, MapPin, Phone } from "lucide-react";

const types   = ["Web Development","Mobile App","AI Solution","UI/UX Design","E-Commerce","Other"];
const budgets = ["< $1K","$1K – $5K","$5K – $15K","$15K+"];

const info = [
  { icon: Mail,   label: "Email",    value: "hello@neosynaptix.com", color: "#a855f7" },
  { icon: Phone,  label: "Phone",    value: "+1 (555) 000-0000",     color: "#7c3aed" },
  { icon: MapPin, label: "Location", value: "Remote — Worldwide",    color: "#c084fc" },
];

// Replace YOUR_ACCESS_KEY with your key from https://web3forms.com (free)
const WEB3FORMS_KEY = "44c17195-e94d-407d-992d-2dc4084e83e0";

export default function Contact() {
  const [form, setForm]     = useState({ name:"", email:"", type:"", budget:"", message:"" });
  const [sent, setSent]     = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]   = useState("");
  const [focus, setFocus]   = useState<string|null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New project inquiry from ${form.name}`,
          from_name: "Neo Synaptix Website",
          ...form,
          project_type: form.type,
          budget_range: form.budget,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSent(true);
        setForm({ name:"", email:"", type:"", budget:"", message:"" });
        setTimeout(() => setSent(false), 5000);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const field = (name: string): React.CSSProperties => ({
    width: "100%", padding: "14px 18px", borderRadius: 14, fontSize: "1rem",
    background: focus === name ? "rgba(124,58,237,0.08)" : "rgba(255,255,255,0.03)",
    border: `1px solid ${focus === name ? "rgba(124,58,237,0.45)" : "rgba(255,255,255,0.07)"}`,
    boxShadow: focus === name ? "0 0 14px rgba(124,58,237,0.12)" : "none",
    color: "#fff", outline: "none", transition: "all 0.3s ease",
  });

  return (
    <section id="contact" className="section">
      <div className="divider" />
      <div className="blob w-[500px] h-[500px] bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3"
        style={{ background: "rgba(109,40,217,0.14)" }} />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <div className="label justify-center">Get In Touch</div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">
            Start Your <span className="gradient-text">Project</span>
          </h2>
          <p className="text-sm max-w-xs mx-auto" style={{ color: "rgba(255,255,255,0.38)" }}>
            Tell us about your project and we&apos;ll get back within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            {info.map((it, i) => {
              const Icon = it.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-5 p-6 rounded-2xl"
                  style={{ background: "rgba(255,255,255,0.025)", border: `1px solid ${it.color}18` }}
                >
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${it.color}15` }}>
                    <Icon size={17} style={{ color: it.color }} />
                  </div>
                  <div>
                    <div className="text-xs tracking-wider uppercase mb-1"
                      style={{ color: "rgba(255,255,255,0.4)" }}>{it.label}</div>
                    <div className="text-base font-medium text-white">{it.value}</div>
                  </div>
                </motion.div>
              );
            })}

            <motion.a
              href="https://wa.me/15550000000" target="_blank" rel="noopener noreferrer"
              whileHover={{ scale: 1.02, boxShadow: "0 8px 28px rgba(37,211,102,0.25)" }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2.5 p-4 rounded-2xl font-semibold text-sm text-white mt-2"
              style={{ background: "linear-gradient(135deg,#25D366,#128C7E)" }}
            >
              <MessageCircle size={17} /> Chat on WhatsApp
            </motion.a>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={submit}
              className="p-7 rounded-3xl space-y-5"
              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(124,58,237,0.14)" }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] tracking-widest uppercase mb-2"
                    style={{ color: "rgba(255,255,255,0.3)" }}>Name</label>
                  <input type="text" required placeholder="John Doe" value={form.name}
                    onChange={e => setForm({...form, name: e.target.value})}
                    onFocus={() => setFocus("name")} onBlur={() => setFocus(null)}
                    style={field("name")} />
                </div>
                <div>
                  <label className="block text-[10px] tracking-widest uppercase mb-2"
                    style={{ color: "rgba(255,255,255,0.3)" }}>Email</label>
                  <input type="email" required placeholder="john@company.com" value={form.email}
                    onChange={e => setForm({...form, email: e.target.value})}
                    onFocus={() => setFocus("email")} onBlur={() => setFocus(null)}
                    style={field("email")} />
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-widest uppercase mb-3"
                  style={{ color: "rgba(255,255,255,0.3)" }}>Project Type</label>
                <div className="flex flex-wrap gap-2">
                  {types.map(tp => (
                    <button key={tp} type="button" onClick={() => setForm({...form, type: tp})}
                      className="px-3.5 py-1.5 rounded-full text-xs transition-all duration-200"
                      style={{
                        background: form.type === tp ? "linear-gradient(135deg,#a855f7,#7c3aed)" : "rgba(255,255,255,0.04)",
                        color: form.type === tp ? "#fff" : "rgba(255,255,255,0.42)",
                        border: form.type === tp ? "none" : "1px solid rgba(255,255,255,0.07)",
                        fontWeight: form.type === tp ? 600 : 400,
                      }}>
                      {tp}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-widest uppercase mb-3"
                  style={{ color: "rgba(255,255,255,0.3)" }}>Budget</label>
                <div className="flex flex-wrap gap-2">
                  {budgets.map(b => (
                    <button key={b} type="button" onClick={() => setForm({...form, budget: b})}
                      className="px-3.5 py-1.5 rounded-full text-xs transition-all duration-200"
                      style={{
                        background: form.budget === b ? "rgba(124,58,237,0.25)" : "rgba(255,255,255,0.04)",
                        color: form.budget === b ? "#c084fc" : "rgba(255,255,255,0.42)",
                        border: form.budget === b ? "1px solid rgba(124,58,237,0.45)" : "1px solid rgba(255,255,255,0.07)",
                      }}>
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-widest uppercase mb-2"
                  style={{ color: "rgba(255,255,255,0.3)" }}>Message</label>
                <textarea required rows={4} placeholder="Tell us about your project..."
                  value={form.message}
                  onChange={e => setForm({...form, message: e.target.value})}
                  onFocus={() => setFocus("message")} onBlur={() => setFocus(null)}
                  style={{ ...field("message"), resize: "none" }} />
              </div>

              {error && (
                <p className="text-xs text-red-400 text-center">{error}</p>
              )}

              <motion.button
                type="submit"
                disabled={loading || sent}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.97 }}
                className="w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2"
                style={{
                  background: sent
                    ? "linear-gradient(135deg,#25D366,#128C7E)"
                    : "linear-gradient(135deg,#a855f7,#7c3aed)",
                  color: "#fff", transition: "background 0.4s ease",
                  boxShadow: sent || loading ? "none" : "0 0 24px rgba(168,85,247,0.3)",
                  opacity: loading ? 0.7 : 1,
                  cursor: loading ? "not-allowed" : "pointer",
                }}
              >
                {sent ? "✓ Message Sent!" : loading ? "Sending…" : <><Send size={15} /> Send Message</>}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
