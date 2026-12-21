import { motion, useReducedMotion } from "framer-motion";
import {
  FaJsSquare,
  FaPython,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaGitAlt,
  FaAws,
  FaDocker,
} from "react-icons/fa";
import { SiDjango, SiTailwindcss } from "react-icons/si";

const About = ({ embedded = false }) => {
  const prefersReducedMotion = useReducedMotion();

  const skills = [
    {
      id: 1,
      name: "JavaScript",
      category: "Frontend",
      level: "Advanced",
      icon: <FaJsSquare className="text-yellow-400 w-9 h-9" />,
    },
    {
      id: 2,
      name: "React.js",
      category: "Frontend",
      level: "Advanced",
      icon: <FaReact className="text-cyan-400 w-9 h-9" />,
    },
    {
      id: 3,
      name: "Tailwind CSS",
      category: "Frontend",
      level: "Advanced",
      icon: <SiTailwindcss className="text-teal-400 w-9 h-9" />,
    },
    {
      id: 4,
      name: "Python",
      category: "Backend",
      level: "Intermediate",
      icon: <FaPython className="text-blue-400 w-9 h-9" />,
    },
    {
      id: 5,
      name: "Django & DRF",
      category: "Backend",
      level: "Intermediate",
      icon: <SiDjango className="text-green-500 w-9 h-9" />,
    },
    {
      id: 6,
      name: "Node.js",
      category: "Backend",
      level: "Intermediate",
      icon: <FaNodeJs className="text-green-400 w-9 h-9" />,
    },
    {
      id: 7,
      name: "PostgreSQL & SQL",
      category: "Database",
      level: "Intermediate",
      icon: <FaDatabase className="text-indigo-400 w-9 h-9" />,
    },
    {
      id: 8,
      name: "AWS Cloud",
      category: "Cloud",
      level: "Intermediate",
      icon: <FaAws className="text-orange-400 w-9 h-9" />,
    },
    {
      id: 9,
      name: "Docker",
      category: "DevOps",
      level: "Intermediate",
      icon: <FaDocker className="text-sky-400 w-9 h-9" />,
    },
    {
      id: 10,
      name: "Git & GitHub",
      category: "DevOps",
      level: "Advanced",
      icon: <FaGitAlt className="text-orange-500 w-9 h-9" />,
    },
  ];

  const levelConfig = {
    Beginner: { percent: 40, segments: 2, color: "from-rose-500 to-orange-400" },
    Intermediate: {
      percent: 70,
      segments: 4,
      color: "from-violet-500 to-fuchsia-500",
    },
    Advanced: {
      percent: 100,
      segments: 5,
      color: "from-emerald-400 to-cyan-400",
    },
  };

  const highlights = [
    { label: "Experience", value: "Project-Based Full-Stack" },
    { label: "Focus", value: "Cloud & Scalable APIs" },
    { label: "Certifications", value: "AWS re/Start • ALX" },
    { label: "Location", value: "Nairobi, Kenya (Open to Remote)" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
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

  // Deterministic particles for Home-style background
  const particles = Array.from({ length: 18 }).map((_, i) => ({
    id: i,
    left: `${(i * 41) % 100}%`,
    top: `${(i * 59) % 100}%`,
    size: (i % 3) + 1.5,
    duration: 6 + (i % 5) * 2,
    delay: (i % 4) * 1.2,
  }));

  return (
    <section
      id="about"
      className="relative w-full text-white py-24 overflow-hidden selection:bg-purple-500 selection:text-white"
    >
      {/* ================= HOME-STYLE AMBIENT BACKGROUND ================= */}
      {!embedded && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
          {/* 1. Deep Vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/25 via-[#07070c] to-black" />

          {/* 2. Aurora Mesh Blobs */}
          <motion.div
            animate={
              prefersReducedMotion
                ? {}
                : { x: [0, 70, -30, 0], y: [0, -50, 40, 0], scale: [1, 1.18, 0.95, 1] }
            }
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-48 -left-48 w-[36rem] h-[36rem] rounded-full bg-purple-600/25 blur-[140px] will-change-transform"
          />
          <motion.div
            animate={
              prefersReducedMotion
                ? {}
                : { x: [0, -60, 50, 0], y: [0, 70, -40, 0], scale: [1, 1.15, 1.05, 1] }
            }
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 -right-48 w-[34rem] h-[34rem] rounded-full bg-cyan-500/20 blur-[150px] will-change-transform"
          />
          <motion.div
            animate={
              prefersReducedMotion
                ? {}
                : { x: [0, 40, -50, 0], y: [0, -40, 30, 0], scale: [1, 1.2, 0.92, 1] }
            }
            transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[-10rem] left-1/3 w-[32rem] h-[32rem] rounded-full bg-fuchsia-600/15 blur-[150px] will-change-transform"
          />

          {/* 3. Conic Sweeping Spotlight */}
          <motion.div
            animate={prefersReducedMotion ? {} : { rotate: 360 }}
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
              animate={
                prefersReducedMotion
                  ? {}
                  : { y: [0, -24, 0], opacity: [0.15, 0.6, 0.15] }
              }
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
      )}

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs font-medium text-purple-300 mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          About Me
        </motion.div>

        {/* Bio + Terminal Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          {/* Left Column: Bio */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-7"
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent"
            >
              Building Reliable & Scalable Systems
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-gray-300 text-lg leading-relaxed mb-5"
            >
              I am a dedicated{" "}
              <span className="text-white font-semibold">
                Software & Cloud Developer
              </span>{" "}
              with hands-on experience in JavaScript, Python, Django, and React. I specialize in
              building database-driven web applications, designing{" "}
              <span className="text-purple-300">scalable RESTful APIs</span>, and managing
              relational databases like PostgreSQL and MySQL.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-gray-400 text-base leading-relaxed mb-8"
            >
              My growing DevOps toolkit includes{" "}
              <span className="text-cyan-300 font-medium">
                AWS Cloud, Docker, Linux, and CI/CD fundamentals
              </span>
              . I am passionate about writing clean, secure code, automating deployments, and
              solving real-world problems with modern engineering workflows.
            </motion.p>

            {/* Highlight Cards */}
            <motion.div
              variants={containerVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {highlights.map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md hover:border-purple-500/40 transition-all"
                >
                  <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold text-gray-200">{item.value}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column: Terminal Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl bg-gradient-to-b from-white/10 to-white/[0.02] p-[1px] shadow-2xl">
              <div className="rounded-3xl bg-[#0c0c14]/90 p-6 backdrop-blur-xl">
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="ml-2 text-xs text-gray-500 font-mono">
                    developer.profile
                  </span>
                </div>

                <div className="space-y-3 font-mono text-sm text-gray-300">
                  <p>
                    <span className="text-purple-400">const</span>{" "}
                    <span className="text-cyan-300">developer</span> = {"{"}
                  </p>
                  <p className="pl-4">
                    role: <span className="text-emerald-300">"Full Stack & Cloud Engineer"</span>,
                  </p>
                  <p className="pl-4">
                    stack:{" "}
                    <span className="text-emerald-300">
                      ["React", "Django", "Node", "AWS"]
                    </span>
                    ,
                  </p>
                  <p className="pl-4">
                    containers: <span className="text-emerald-300">"Docker"</span>,
                  </p>
                  <p className="pl-4">
                    mindset: <span className="text-emerald-300">"Automate & Secure"</span>,
                  </p>
                  <p className="pl-4">
                    learning: <span className="text-emerald-300">"Kubernetes & Terraform"</span>,
                  </p>
                  <p>{"};"}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Skills Section */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-purple-400 font-semibold mb-2">
                Technical Stack
              </p>
              <h3 className="text-3xl md:text-4xl font-bold text-white">
                Skills & Technologies
              </h3>
            </div>
            <p className="text-gray-400 text-sm max-w-md">
              Tools and frameworks I use to design, build, test, and deploy modern applications.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {skills.map((skill, index) => {
              const config = levelConfig[skill.level] || levelConfig.Intermediate;
              return (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -6 }}
                  className="group relative rounded-2xl bg-white/[0.03] border border-white/10 p-5 backdrop-blur-md hover:border-purple-500/50 hover:bg-white/[0.06] transition-all duration-300 will-change-transform"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-xl bg-white/5 group-hover:scale-110 transition-transform">
                      {skill.icon}
                    </div>
                    <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/5 text-gray-400 border border-white/10">
                      {skill.category}
                    </span>
                  </div>

                  <h4 className="font-semibold text-white text-base mb-3">
                    {skill.name}
                  </h4>

                  {/* Segmented Progress Bar */}
                  <div className="flex gap-1 h-1.5 w-full mb-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div
                        key={i}
                        className={`flex-1 rounded-full transition-all duration-500 ${
                          i < config.segments
                            ? `bg-gradient-to-r ${config.color}`
                            : "bg-white/10"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex justify-between items-center text-xs text-gray-400">
                    <span>{skill.level}</span>
                    <span className="font-mono text-gray-500">{config.percent}%</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;