import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaTwitter,
  FaArrowUp,
  FaPaperPlane,
} from "react-icons/fa";

const Footer = () => {
  const prefersReducedMotion = useReducedMotion();
  const year = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Services", to: "/services" },
    { label: "Projects", to: "/projects" },
    { label: "Certifications", to: "/certifications" },
    { label: "Contact", to: "/contact" },
  ];

  const socials = [
    {
      label: "GitHub",
      href: "https://github.com/gerald-nyerere",
      icon: <FaGithub />,
      hover: "hover:text-white hover:border-white/40 hover:shadow-white/10",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/gerald-nyerere-20b54b22a",
      icon: <FaLinkedin />,
      hover: "hover:text-cyan-400 hover:border-cyan-400/40 hover:shadow-cyan-500/20",
    },
    {
      label: "Twitter / X",
      href: "https://twitter.com/GERALDNYER16384",
      icon: <FaTwitter />,
      hover: "hover:text-sky-400 hover:border-sky-400/40 hover:shadow-sky-500/20",
    },
    {
      label: "Email",
      href: "mailto:geraldnyerere100@gmail.com",
      icon: <FaEnvelope />,
      hover: "hover:text-purple-400 hover:border-purple-400/40 hover:shadow-purple-500/20",
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="relative w-full bg-[#0c0c14]/90 backdrop-blur-xl border-t border-white/10 text-white overflow-hidden">
      {/* Top gradient hairline */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/60 to-transparent" />

      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[36rem] h-48 bg-purple-600/10 blur-[100px]" />

      <div className="max-w-6xl mx-auto px-6 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-extrabold text-lg tracking-tight mb-3"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-purple-500" />
              </span>
              <span className="bg-gradient-to-r from-white via-gray-200 to-purple-300 bg-clip-text text-transparent">
                Gerald Nyerere
              </span>
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-5">
              Full-Stack & Cloud Developer building scalable, secure web
              applications and automated cloud workflows.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {/* Get In Touch CTA */}
              <motion.div
                whileHover={prefersReducedMotion ? {} : { scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-sm font-semibold shadow-lg shadow-purple-600/25 transition-all"
                >
                  <FaPaperPlane className="text-xs" />
                  Get In Touch
                </Link>
              </motion.div>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Open to opportunities
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs uppercase tracking-widest text-purple-400 font-semibold mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-gray-400 hover:text-purple-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect / Socials */}
          <div className="md:col-span-4">
            <h4 className="text-xs uppercase tracking-widest text-purple-400 font-semibold mb-4">
              Connect
            </h4>

            <div className="flex flex-wrap gap-3 mb-6">
              {socials.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={prefersReducedMotion ? {} : { y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 text-lg shadow-sm transition-all duration-300 ${social.hover}`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>

            <p className="text-xs text-gray-500 font-mono">
              Nairobi, Kenya • Available Remote
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs md:text-sm text-gray-500">
            © {year}{" "}
            <span className="text-gray-300 font-medium">Gerald Nyerere</span>. All
            rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <motion.button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              whileHover={prefersReducedMotion ? {} : { y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-purple-600/20 border border-white/10 hover:border-purple-500/40 text-xs font-medium text-gray-300 hover:text-purple-300 transition-all"
            >
              <FaArrowUp className="text-[10px]" />
              Top
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;