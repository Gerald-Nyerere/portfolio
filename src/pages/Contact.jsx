import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Send,
  Phone,
  MapPin,
  CheckCircle2,
  Loader2,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [copied, setCopied] = useState("");

  const contactDetails = [
    {
      icon: <Mail className="w-5 h-5 text-purple-400" />,
      label: "Email",
      value: "geraldnyerere100@gmail.com",
      href: "mailto:geraldnyerere100@gmail.com",
      copyable: true,
    },
    {
      icon: <Phone className="w-5 h-5 text-cyan-400" />,
      label: "Phone",
      value: "+254 799 859 642",
      href: "tel:+254799859642",
      copyable: true,
    },
    {
      icon: <MapPin className="w-5 h-5 text-emerald-400" />,
      label: "Location",
      value: "Nairobi, Kenya",
      href: null,
      copyable: false,
    },
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCopy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      // Clipboard fallback silently ignored
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    // Simulate async request / replace with EmailJS or backend fetch
    // Example EmailJS:
    // await emailjs.send("service_id", "template_id", form, "public_key");

    setTimeout(() => {
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 3500);
    }, 1000);

    // Optional: Also open mailto fallback if desired
    // window.location.href = `mailto:geraldnyerere100@gmail.com?subject=Portfolio Contact from ${form.name}&body=${form.message}`;
  };

  const inputClasses =
    "w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3.5 pl-11 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/20 transition-all backdrop-blur-md";

  return (
    <section
      id="contact"
      className="relative w-full py-24 overflow-hidden selection:bg-purple-500 selection:text-white"
    >
      {/* Ambient Glows consistent with Home */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.12, 0.25, 0.12] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[130px]"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-[130px]"
        />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center md:text-left mb-12"
        >
          <p className="text-xs uppercase tracking-widest text-purple-400 font-semibold mb-2">
            Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Let&apos;s Build Something Great
          </h2>
        </motion.div>

        {/* Main Glass Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl bg-gradient-to-b from-white/10 to-white/[0.02] p-[1px] shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl bg-[#0c0c14]/90 backdrop-blur-2xl overflow-hidden">
            {/* LEFT PANEL: Direct Channels */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 p-8 md:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 relative overflow-hidden"
            >
              {/* Decorative inner glow */}
              <div className="absolute -top-20 -left-20 w-56 h-56 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-300 mb-6">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Available for Opportunities
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">
                  Contact Information
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-8">
                  Have a project in mind, a role to fill, or just want to connect? Reach out
                  directly through any channel below.
                </p>

                {/* Contact Items */}
                <div className="space-y-4">
                  {contactDetails.map((item, idx) => (
                    <div
                      key={idx}
                      className="group flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-500/40 transition-all"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2.5 rounded-xl bg-white/5 shrink-0">
                          {item.icon}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] uppercase tracking-wider text-gray-500">
                            {item.label}
                          </p>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="text-sm font-medium text-gray-200 hover:text-purple-300 transition-colors truncate block"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="text-sm font-medium text-gray-200 truncate">
                              {item.value}
                            </p>
                          )}
                        </div>
                      </div>

                      {item.copyable && (
                        <button
                          type="button"
                          onClick={() => handleCopy(item.value, item.label)}
                          aria-label={`Copy ${item.label}`}
                          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition"
                        >
                          {copied === item.label ? (
                            <Check className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Mini Terminal */}
              <div className="relative z-10 mt-10 pt-6 border-t border-white/10 font-mono text-xs text-gray-400">
                <span className="text-purple-400">response_time</span>:{" "}
                <span className="text-emerald-300">&lt; 24 hours</span>
              </div>
            </motion.div>

            {/* RIGHT PANEL: Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-7 p-8 md:p-10"
            >
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name + Email grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className={inputClasses}
                    />
                  </div>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className={inputClasses}
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="relative">
                  <textarea
                    name="message"
                    placeholder="Tell me about your project or opportunity..."
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/20 transition-all backdrop-blur-md resize-none"
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={status !== "idle"}
                  whileHover={{ scale: status === "idle" ? 1.02 : 1 }}
                  whileTap={{ scale: status === "idle" ? 0.98 : 1 }}
                  className={`w-full flex items-center justify-center gap-2 font-semibold py-3.5 rounded-xl shadow-lg transition-all ${
                    status === "sent"
                      ? "bg-emerald-500 text-white shadow-emerald-500/25"
                      : "bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-purple-600/25"
                  }`}
                >
                  <AnimatePresence mode="wait">
                    {status === "sending" && (
                      <motion.span
                        key="sending"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </motion.span>
                    )}

                    {status === "sent" && (
                      <motion.span
                        key="sent"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Message Sent Successfully!
                      </motion.span>
                    )}

                    {status === "idle" && (
                      <motion.span
                        key="idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        <Send className="w-4 h-4" />
                        Send Message
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;