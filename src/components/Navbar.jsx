import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");
  const location = useLocation();

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Services", to: "/services" },
    { label: "Projects", to: "/projects" },
    { label: "Certifications", to: "/certifications" },
    { label: "Contact", to: "/contact" },
  ];

  const toggleMenu = () => setIsOpen((prev) => !prev);

  // Sync active link with route/hash changes
  useEffect(() => {
    if (location.pathname.startsWith("/projects")) {
      setActiveLink("Projects");
    } else if (location.pathname === "/" && location.hash) {
      const matched = navLinks.find((l) => l.to.endsWith(location.hash));
      if (matched) setActiveLink(matched.label);
    } else if (location.pathname === "/" && !location.hash) {
      setActiveLink("Home");
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#0c0c14]/90 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/40"
          : "bg-[#0c0c14]/60 backdrop-blur-md border-b border-white/5"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          onClick={() => {
            setIsOpen(false);
            setActiveLink("Home");
          }}
          className="group flex items-center gap-2 font-extrabold tracking-tight text-lg"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-purple-500" />
          </span>
          <span className="bg-gradient-to-r from-white via-gray-200 to-purple-300 bg-clip-text text-transparent group-hover:from-purple-400 group-hover:to-cyan-400 transition-all">
            Gerald Portfolio
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = activeLink === link.label;
            return (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => setActiveLink(link.label)}
                className={`relative px-3.5 py-2 rounded-xl text-sm transition-all duration-300 ${
                  active
                    ? "text-purple-300 font-semibold drop-shadow-[0_0_8px_rgba(192,132,252,0.6)]"
                    : "text-gray-400 font-medium hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-purple-500/15 border border-purple-500/40 shadow-[0_0_20px_rgba(168,85,247,0.25)]"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          type="button"
          onClick={toggleMenu}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          whileTap={{ scale: 0.9 }}
          className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-gray-200 hover:bg-white/10 transition"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </motion.button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 top-16 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            />

            <motion.div
              initial={{ opacity: 0, y: -16, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -16, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="md:hidden relative z-50 overflow-hidden border-b border-white/10 bg-[#0c0c14]/95 backdrop-blur-2xl"
            >
              <div className="px-6 py-4 flex flex-col gap-1">
                {navLinks.map((link, index) => {
                  const active = activeLink === link.label;
                  return (
                    <motion.div
                      key={link.label}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        to={link.to}
                        onClick={() => {
                          setActiveLink(link.label);
                          setIsOpen(false);
                        }}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl text-base transition-all ${
                          active
                            ? "bg-purple-600/20 border border-purple-500/40 text-purple-200 font-semibold"
                            : "text-gray-300 font-medium hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        {link.label}
                        <span
                          className={`text-xs ${
                            active ? "text-purple-300" : "text-gray-500"
                          }`}
                        >
                          →
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;