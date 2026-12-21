import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValue,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  FaArrowRight,
  FaCloud,
  FaCode,
  FaCertificate,
  FaAws,
  FaDocker,
  FaReact,
  FaPython,
  FaGitAlt,
  FaDatabase,
} from "react-icons/fa";
import { SiDjango, SiTailwindcss, SiPostgresql } from "react-icons/si";

import ProjectCard from "../components/ProjectCard";
import Certifications from "./Certifications";
import About from "./About";
import Contact from "./Contact";
import Services from "./Services";

import myImage from "../assets/gerald.png";
import portfolioImg from "../assets/portfolio.png";
import ecommerceImg from "../assets/ecommerce.png";
import busManagementImg from "../assets/bus-management.png";

const Home = () => {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef(null);

  // Scroll progress bar (spring-smoothed)
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  // Mouse-reactive hero spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlightX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const spotlightY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  const handleHeroMouseMove = (e) => {
    if (prefersReducedMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  // Projects data
  const projects = [
     {
      id: 1,
      title: "Bus Management System",
      description:
        "Full-stack bus management app built with Django REST Framework and React. Handles buses, routes, trips, bookings, tickets, role-based access, and duplicate seat validation.",
      tech: ["Django", "DRF", "React", "PostgreSQL"],
      link: "#",
      source_code: "https://github.com/gerald-nyerere/Bus-Management-system",
      architecture_diagram: busManagementImg,
    },
    {
      id: 2,
      title: "Portfolio Website",
      description:
        "A personal portfolio site built with React and Tailwind CSS. Designed clean, interactive, user-centered interfaces with reusable components and smooth animations.",
      tech: ["React", "Tailwind CSS", "JavaScript", "Framer Motion"],
      link: "#",
      architecture_diagram: portfolioImg,
    },
    {
      id: 3,
      title: "E-commerce App",
      description:
        "Full-stack online store application with cart, order management, and checkout functionality backed by Django REST APIs and PostgreSQL.",
      tech: ["Django", "React", "Python", "PostgreSQL"],
      link: "#",
      architecture_diagram: ecommerceImg,
    },
  ];

  const stats = [
    { icon: <FaCode className="text-purple-400" />, value: "10+", label: "Projects Built" },
    { icon: <FaCloud className="text-cyan-400" />, value: "AWS", label: "re/Start Graduate" },
    { icon: <FaCertificate className="text-emerald-400" />, value: "5+", label: "Certifications" },
  ];

  const techTicker = [
    { icon: <FaReact />, name: "React" },
    { icon: <SiDjango />, name: "Django" },
    { icon: <FaPython />, name: "Python" },
    { icon: <FaAws />, name: "AWS" },
    { icon: <FaDocker />, name: "Docker" },
    { icon: <SiPostgresql />, name: "PostgreSQL" },
    { icon: <SiTailwindcss />, name: "Tailwind" },
    { icon: <FaGitAlt />, name: "Git" },
    { icon: <FaDatabase />, name: "SQL" },
  ];

  // Deterministic particles
  const particles = Array.from({ length: 24 }).map((_, i) => ({
    id: i,
    left: `${(i * 37) % 100}%`,
    top: `${(i * 53) % 100}%`,
    size: (i % 3) + 1.5,
    duration: 6 + (i % 5) * 2,
    delay: (i % 4) * 1.2,
  }));

  // Motion variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 110,
        damping: 18,
        mass: 0.8,
      },
    },
  };

  return (
    <div className="min-h-screen w-full bg-[#07070c] text-white relative selection:bg-purple-500 selection:text-white antialiased">
      {/* ================= SCROLL PROGRESS BAR ================= */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 origin-left z-50 will-change-transform"
      />

      {/* ================= MODERN ANIMATED BACKGROUND ================= */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        {/* 1. Deep Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/25 via-[#07070c] to-black" />

        {/* 2. Aurora Mesh Blobs */}
        <motion.div
          animate={{
            x: [0, 80, -40, 0],
            y: [0, -60, 50, 0],
            scale: [1, 1.18, 0.95, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-48 -left-48 w-[36rem] h-[36rem] rounded-full bg-purple-600/25 blur-[140px] will-change-transform"
        />
        <motion.div
          animate={{
            x: [0, -70, 60, 0],
            y: [0, 80, -40, 0],
            scale: [1, 1.15, 1.05, 1],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -right-48 w-[34rem] h-[34rem] rounded-full bg-cyan-500/20 blur-[150px] will-change-transform"
        />
        <motion.div
          animate={{
            x: [0, 50, -60, 0],
            y: [0, -50, 40, 0],
            scale: [1, 1.22, 0.92, 1],
          }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10rem] left-1/3 w-[32rem] h-[32rem] rounded-full bg-fuchsia-600/15 blur-[150px] will-change-transform"
        />

        {/* 3. Conic Sweeping Spotlight */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[40%] left-1/2 -translate-x-1/2 w-[70rem] h-[70rem] rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(168,85,247,0.08)_60deg,transparent_120deg,rgba(34,211,238,0.06)_240deg,transparent_360deg)] blur-2xl will-change-transform"
        />

        {/* 4. Radial-Masked Grid */}
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px)
            `,
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse 75% 65% at 50% 45%, black 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 65% at 50% 45%, black 40%, transparent 100%)",
          }}
        />

        {/* 5. Floating Particles */}
        {particles.map((p) => (
          <motion.span
            key={p.id}
            animate={{ y: [0, -30, 0], opacity: [0.15, 0.65, 0.15] }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            className="absolute rounded-full bg-purple-300 shadow-[0_0_10px_rgba(192,132,252,0.9)]"
          />
        ))}

        {/* 6. Noise Texture */}
        <div
          className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div className="max-w-6xl mx-auto px-6 py-16 relative z-10 space-y-28">
        {/* ================= HERO SECTION ================= */}
        <section
          ref={heroRef}
          onMouseMove={handleHeroMouseMove}
          className="relative min-h-[85vh] flex flex-col justify-center"
        >
          {/* Mouse-reactive spotlight */}
          <motion.div
            style={{ x: spotlightX, y: spotlightY }}
            className="pointer-events-none absolute -inset-24 -translate-x-1/2 -translate-y-1/2 hidden md:block"
          >
            <div className="w-[32rem] h-[32rem] rounded-full bg-purple-500/10 blur-[100px]" />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative flex flex-col-reverse md:flex-row items-center gap-12 lg:gap-16"
          >
            {/* Left Content */}
            <motion.div
              variants={itemVariants}
              className="w-full md:w-7/12 text-center md:text-left"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs font-medium text-purple-300 mb-6 ring-1 ring-white/5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Full-Stack Developer • AWS Cloud Enthusiast
              </div>

              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6">
                Hi, I&apos;m{" "}
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                  Gerald Nyerere
                </span>
              </h1>

              <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl">
                A passionate Software & Cloud Developer focused on building{" "}
                <span className="text-white font-medium">
                  scalable, secure web applications
                </span>{" "}
                and automated cloud workflows. I turn complex ideas into reliable, user-centered
                digital experiences.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    to="/projects"
                    aria-label="View Projects"
                    className="group inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-purple-600/25 ring-1 ring-white/10 transition-all"
                  >
                    View Projects
                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>

                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                  
                  <Link
                    to="/contact"
                    aria-label="Get In Touch"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 font-medium backdrop-blur-md ring-1 ring-white/5 transition-all"
                  >
                    Get In Touch
                  </Link>
                </motion.div>
              </div>

              {/* Bento Stats */}
              <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-white/10 max-w-md mx-auto md:mx-0">
                {stats.map((stat, i) => (
                  <div
                    key={i}
                    className="text-center md:text-left p-3 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm"
                  >
                    <div className="flex items-center justify-center md:justify-start gap-2 text-xl font-bold text-white mb-1">
                      {stat.icon}
                      <span>{stat.value}</span>
                    </div>
                    <p className="text-xs text-gray-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Profile */}
            <motion.div
              variants={itemVariants}
              className="w-full md:w-5/12 flex justify-center"
            >
              <div className="relative group">
                {/* Rotating Gradient Ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-3 rounded-full bg-[conic-gradient(from_0deg,#a855f7,#ec4899,#22d3ee,#a855f7)] opacity-70 blur-md group-hover:opacity-100 transition will-change-transform"
                />

                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full p-1.5 bg-[#07070c] overflow-hidden ring-1 ring-white/10"
                >
                  <img
                    src={myImage}
                    alt="Gerald Nyerere"
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover rounded-full"
                  />
                </motion.div>

                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-2 -right-2 bg-[#12121a]/90 border border-white/10 backdrop-blur-xl px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-semibold text-gray-200">Open to Work</span>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* ================= TECH TICKER ================= */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md py-4"
        >
          <div className="flex gap-8 animate-[marquee_25s_linear_infinite] whitespace-nowrap">
            {[...techTicker, ...techTicker].map((tech, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-sm text-gray-300 font-medium px-2"
              >
                <span className="text-purple-400 text-lg">{tech.icon}</span>
                {tech.name}
              </div>
            ))}
          </div>

          {/* Inline keyframes for marquee */}
          <style>{`
            @keyframes marquee {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
          `}</style>
        </motion.section>

        {/* ================= FEATURED PROJECTS ================= */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: "-80px" }}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-purple-400 font-semibold mb-2">
                Portfolio
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Featured Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-purple-400 transition-colors"
            >
              View All Projects <FaArrowRight className="text-xs" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.slice(0, 3).map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 18,
                  delay: index * 0.12,
                }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="relative group will-change-transform"
              >
                <Link to={`/projects/${project.id}`} aria-label={project.title}>
                  <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-2 hover:border-purple-500/50 transition-all duration-300 backdrop-blur-xl ring-1 ring-white/5">
                    <ProjectCard project={project} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ================= SERVICES ================= */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: "-80px" }}
        >
          <Services embedded />
        </motion.section>

        {/* ================= CERTIFICATIONS / ABOUT / CONTACT ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="space-y-28"
        >
          <Certifications />
          <About embedded />
          <Contact embedded/>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;