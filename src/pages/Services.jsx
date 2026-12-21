import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaLaptopCode,
  FaMobileAlt,
  FaServer,
  FaDatabase,
  FaTools,
  FaCloud,
  FaPlus,
  FaArrowRight,
} from "react-icons/fa";

/* ================= FAQ ITEM ================= */
const FAQItem = ({ question, answer, isOpen, onToggle }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className={`rounded-2xl border backdrop-blur-md transition-all duration-300 ${
        isOpen
          ? "bg-white/[0.06] border-purple-500/40"
          : "bg-white/[0.03] border-white/10 hover:border-white/20"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex justify-between items-center gap-4 p-5 text-left focus:outline-none"
      >
        <h3 className="text-white text-base md:text-lg font-semibold">
          {question}
        </h3>

        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="shrink-0 w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-purple-400"
        >
          <FaPlus className="text-xs" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-3">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

/* ================= SERVICES ================= */
const Services = ({ embedded = false }) => {
  const prefersReducedMotion = useReducedMotion();
  const [openFaq, setOpenFaq] = useState(0); // first open by default

  const services = [
    {
      id: 1,
      number: "01",
      title: "Frontend Development",
      description:
        "Building responsive, interactive, and visually appealing interfaces using React, Tailwind CSS, and modern JavaScript.",
      icon: <FaLaptopCode className="w-7 h-7 text-cyan-400" />,
    },
    {
      id: 2,
      number: "02",
      title: "Backend Development",
      description:
        "Developing robust, scalable server-side applications using Django, Node.js, and RESTful APIs.",
      icon: <FaServer className="w-7 h-7 text-emerald-400" />,
    },
    {
      id: 3,
      number: "03",
      title: "Database Design",
      description:
        "Designing optimized and secure database architectures using MySQL, PostgreSQL, and MongoDB.",
      icon: <FaDatabase className="w-7 h-7 text-indigo-400" />,
    },
    {
      id: 4,
      number: "04",
      title: "Responsive & Mobile-Friendly UI",
      description:
        "Creating fully responsive layouts that adapt seamlessly across mobile, tablet, and desktop devices.",
      icon: <FaMobileAlt className="w-7 h-7 text-pink-400" />,
    },
    {
      id: 5,
      number: "05",
      title: "Maintenance & Debugging",
      description:
        "Troubleshooting performance issues, fixing bugs, and ensuring smooth and reliable application performance.",
      icon: <FaTools className="w-7 h-7 text-purple-400" />,
    },
    {
      id: 6,
      number: "06",
      title: "Cloud Deployment",
      description:
        "Deploying applications to cloud platforms like Render, Vercel, Netlify, and AWS with secure configurations.",
      icon: <FaCloud className="w-7 h-7 text-orange-400" />,
    },
  ];

  const faqs = [
    {
      q: "How long does it take to build a website?",
      a: "Depending on the complexity, a typical website takes 1–3 weeks. Larger full-stack apps can take 1–2 months.",
    },
    {
      q: "Do you work with both frontend and backend?",
      a: "Yes! I'm a full-stack developer specializing in React, Django, Node.js, and modern APIs.",
    },
    {
      q: "Can you fix or improve an existing project?",
      a: "Absolutely. I troubleshoot bugs, optimize performance, refactor code, and add new features.",
    },
    {
      q: "Do you offer deployment services?",
      a: "Yes. I deploy applications to Render, Vercel, Netlify, and AWS with secure production configurations.",
    },
    {
      q: "How do we start working together?",
      a: "Simply visit the contact page and send your project details. I'll reply within 24 hours.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 110, damping: 18 },
    },
  };

  return (
    <section
      id="services"
      className="relative w-full text-white py-24 overflow-hidden selection:bg-purple-500 selection:text-white"
    >
      {/* Local Ambient Background (standalone mode only) */}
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
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="text-xs uppercase tracking-widest text-purple-400 font-semibold mb-2">
            What I Do
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Services & Solutions
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl leading-relaxed">
            I provide end-to-end development services that bring ideas to life — from
            frontend interfaces to backend systems, databases, cloud deployment, and
            long-term maintenance.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              whileHover={prefersReducedMotion ? {} : { y: -6 }}
              className="group relative rounded-2xl bg-white/[0.03] border border-white/10 p-6 backdrop-blur-md hover:border-purple-500/50 hover:bg-white/[0.06] transition-all duration-300 will-change-transform"
            >
              {/* Corner Index */}
              <span className="absolute top-5 right-5 text-xs font-mono text-gray-600 group-hover:text-purple-400 transition-colors">
                {service.number}
              </span>

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>

              <h3 className="text-lg font-semibold text-white mb-2">
                {service.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 rounded-3xl bg-gradient-to-b from-white/10 to-white/[0.02] p-[1px] shadow-2xl"
        >
          <div className="rounded-3xl bg-[#0c0c14]/90 p-8 md:p-12 text-center backdrop-blur-xl relative overflow-hidden">
            <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-purple-600/20 blur-3xl" />

            <h3 className="relative text-2xl md:text-3xl font-bold text-white mb-3">
              Interested in Working Together?
            </h3>
            <p className="relative text-gray-400 max-w-xl mx-auto text-sm md:text-base mb-8">
              Whether it&apos;s a full-stack project, backend system, or a modern web app,
              I&apos;m ready to help bring your ideas to life with clean, scalable code.
            </p>

            <div className="relative flex flex-wrap items-center justify-center gap-4">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-purple-600/25 transition-all"
                >
                  Hire Me
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 font-medium backdrop-blur-md transition-all"
                >
                  View Projects
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 max-w-3xl mx-auto"
        >
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-widest text-purple-400 font-semibold mb-2">
              FAQ
            </p>
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.q}
                answer={faq.a}
                isOpen={openFaq === index}
                onToggle={() => setOpenFaq(openFaq === index ? -1 : index)}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;