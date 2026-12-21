import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { FaTimes, FaExternalLinkAlt, FaAward, FaCloud } from "react-icons/fa";
import CertificationCard from "../components/CertificationCard";

const Certifications = ({ embedded = false }) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedCert, setSelectedCert] = useState(null);

  const certs = [
    {
      id: 1,
      title: "AWS re/Start Graduate",
      issuer: "Amazon Web Services",
      date: "2026-01-15",
      image: "/images/aws-restart-certificate.jpg",
      credentialUrl: "#",
      featured: true,
    },
    {
      id: 2,
      title: "Back-end Web Development",
      issuer: "ALX Africa",
      date: "2025-09-18",
      image: "/images/back-end-web-development-certificate.png",
      credentialUrl: "#",
    },
    {
      id: 3,
      title: "Professional Foundations",
      issuer: "ALX Africa",
      date: "2025-04-15",
      image: "/images/professional-foundations-certificate.png",
      credentialUrl: "#",
    },
    {
      id: 4,
      title: "The Ultimate Flask Course",
      issuer: "Udemy",
      date: "2024-07-01",
      image: "/images/flask-course.png",
      credentialUrl: "#",
    },
    {
      id: 5,
      title: "REST APIs with Flask and Python",
      issuer: "Udemy",
      date: "2024-08-01",
      image: "/images/rest-apis.png",
      credentialUrl: "#",
    },
  ];

  const issuers = ["All", ...new Set(certs.map((c) => c.issuer))];

  const filteredCerts =
    activeFilter === "All"
      ? certs
      : certs.filter((c) => c.issuer === activeFilter);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  };

  // Close modal on Escape
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 110, damping: 18 },
    },
  };

  return (
    <section
      id="certifications"
      className="relative w-full text-white py-24 overflow-hidden selection:bg-purple-500 selection:text-white"
    >
      {/* Local Background (standalone mode only) */}
      {!embedded && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/25 via-[#07070c] to-black" />
          <motion.div
            animate={
              prefersReducedMotion
                ? {}
                : { x: [0, 60, -30, 0], y: [0, -40, 30, 0], scale: [1, 1.15, 0.95, 1] }
            }
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-48 -left-48 w-[32rem] h-[32rem] rounded-full bg-purple-600/20 blur-[140px]"
          />
          <motion.div
            animate={
              prefersReducedMotion
                ? {}
                : { x: [0, -50, 40, 0], y: [0, 60, -30, 0], scale: [1, 1.15, 1.05, 1] }
            }
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[-10rem] -right-48 w-[32rem] h-[32rem] rounded-full bg-cyan-500/15 blur-[150px]"
          />
        </div>
      )}

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <p className="text-xs uppercase tracking-widest text-purple-400 font-semibold mb-2">
              Credentials
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Certifications & Training
            </h2>
            <p className="text-gray-400 text-sm md:text-base mt-2 max-w-xl">
              Continuous learning through cloud, backend, and software engineering programs.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {issuers.map((issuer) => (
              <button
                key={issuer}
                type="button"
                onClick={() => setActiveFilter(issuer)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  activeFilter === issuer
                    ? "bg-purple-600 border-purple-500 text-white shadow-md shadow-purple-600/25"
                    : "bg-white/5 border-white/10 text-gray-400 hover:text-white hover:border-white/20"
                }`}
              >
                {issuer}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Certifications Grid */}
        <motion.div
          key={activeFilter}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert) => (
              <motion.div
                key={cert.id}
                layout
                variants={itemVariants}
                whileHover={prefersReducedMotion ? {} : { y: -6 }}
                onClick={() => setSelectedCert(cert)}
                className="group cursor-pointer rounded-2xl bg-white/[0.03] border border-white/10 p-2 backdrop-blur-md hover:border-purple-500/50 hover:bg-white/[0.06] transition-all duration-300 will-change-transform"
              >
                {/* Optional Featured Badge */}
                {cert.featured && (
                  <div className="flex items-center gap-1.5 px-3 pt-2 pb-1">
                    <FaCloud className="text-orange-400 text-xs" />
                    <span className="text-[10px] uppercase tracking-wider text-orange-300 font-semibold">
                      Cloud Credential
                    </span>
                  </div>
                )}

                <CertificationCard cert={cert} embedded />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state fallback */}
        {filteredCerts.length === 0 && (
          <p className="text-center text-gray-500 py-12">
            No certifications found for this issuer.
          </p>
        )}
      </div>

      {/* ================= CERTIFICATE LIGHTBOX MODAL ================= */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 200, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-[#0c0c14] border border-white/10 p-5 shadow-2xl overflow-hidden"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition"
              >
                <FaTimes />
              </button>

              {/* Certificate Image */}
              <div className="rounded-2xl overflow-hidden bg-black/40 border border-white/10 mb-5">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="w-full max-h-[60vh] object-contain"
                />
              </div>

              {/* Meta */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
                <div>
                  <div className="flex items-center gap-2 text-xs text-purple-400 font-semibold uppercase tracking-wider mb-1">
                    <FaAward /> {selectedCert.issuer}
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    {selectedCert.title}
                  </h3>
                  <p className="text-sm text-gray-400 mt-1">
                    Issued {formatDate(selectedCert.date)}
                  </p>
                </div>

                {selectedCert.credentialUrl && (
                  <a
                    href={selectedCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium transition self-start sm:self-auto"
                  >
                    Verify Credential
                    <FaExternalLinkAlt className="text-xs" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;