import { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FaSearch } from "react-icons/fa";

import ProjectCard from "../components/ProjectCard";
import portfolioImg from "../assets/portfolio.png";
import ecommerceImg from "../assets/ecommerce.png";
import studentResultImg from "../assets/studentresult.png";
import busManagementImg from "../assets/bus-management.png";

const Projects = ({ embedded = false }) => {
  const prefersReducedMotion = useReducedMotion();
  const [search, setSearch] = useState("");
  const [activeTech, setActiveTech] = useState("All");

  const projects = [
    {
      id: 1,
      title: "Bus Management System",
      description:
        "A full-stack bus management application built with Django REST Framework and React. Manages buses, routes, trips, bookings, and tickets with role-based authentication and booking validation to prevent duplicate seat reservations.",
      tech: ["Django", "Django REST Framework", "React", "PostgreSQL", "JavaScript"],
      link: "#",
      source_code: "https://github.com/gerald-nyerere/Bus-Management-system",
      architecture_diagram: busManagementImg,
    },
    {
      id: 2,
      title: "Portfolio Website",
      description:
        "A personal portfolio site built with React and Tailwind CSS to showcase my work and skills. Demonstrates clean, interactive, user-centered interfaces with reusable components and smooth animations.",
      tech: ["React", "Tailwind CSS", "JavaScript", "Django REST Framework"],
      link: "#",
      source_code: "https://github.com/Gerald-Nyerere/gerald-portfolio.git",
      architecture_diagram: portfolioImg,
    },
    {
      id: 3,
      title: "E-commerce App",
      description:
        "Full-featured online store application with product catalog, cart, and secure checkout functionality.",
      tech: ["Django", "React", "Python", "PostgreSQL"],
      link: "#",
      source_code: "https://github.com/geraldnyerere/ecommerce-app",
      architecture_diagram: ecommerceImg,
    },
    {
      id: 4,
      title: "Student Result Management API",
      description:
        "RESTful backend service designed to manage student data, subjects, and exam results efficiently. Enables schools, admins, and teachers to handle result computation, performance tracking, and secure report generation.",
      tech: ["Django", "Django REST Framework", "Python"],
      link: "#",
      source_code: "https://github.com/Gerald-Nyerere/Alx_Capstone_project.git",
      architecture_diagram: studentResultImg,
    },
    {
      id: 5,
      title: "Blog Platform",
      description:
        "A dynamic blogging platform featuring user authentication, post creation, and real-time updates.",
      tech: ["Django", "React", "PostgreSQL"],
      link: "#",
      source_code: "https://github.com/geraldnyerere/blog-platform",
      architecture_diagram: null,
    },
  ];

  const techFilters = useMemo(() => {
    const set = new Set();
    projects.forEach((p) => p.tech.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set)];
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesTech =
        activeTech === "All" || project.tech.includes(activeTech);
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.tech.some((t) => t.toLowerCase().includes(q));
      return matchesTech && matchesSearch;
    });
  }, [activeTech, search]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 110, damping: 18 },
    },
  };

  return (
    <section
      id="projects"
      className="relative min-h-screen w-full text-white py-24 overflow-hidden selection:bg-purple-500 selection:text-white"
    >
      {/* Aurora Background (standalone mode only) */}
      {!embedded && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/25 via-[#07070c] to-black" />

          <motion.div
            animate={
              prefersReducedMotion
                ? {}
                : { x: [0, 70, -30, 0], y: [0, -50, 40, 0], scale: [1, 1.18, 0.95, 1] }
            }
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-48 -left-48 w-[34rem] h-[34rem] rounded-full bg-purple-600/25 blur-[140px] will-change-transform"
          />
          <motion.div
            animate={
              prefersReducedMotion
                ? {}
                : { x: [0, -60, 50, 0], y: [0, 70, -40, 0], scale: [1, 1.15, 1.05, 1] }
            }
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 -right-48 w-[32rem] h-[32rem] rounded-full bg-cyan-500/20 blur-[150px] will-change-transform"
          />
          <motion.div
            animate={
              prefersReducedMotion
                ? {}
                : { x: [0, 40, -50, 0], y: [0, -40, 30, 0], scale: [1, 1.2, 0.92, 1] }
            }
            transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[-10rem] left-1/3 w-[30rem] h-[30rem] rounded-full bg-fuchsia-600/15 blur-[150px] will-change-transform"
          />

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
        </div>
      )}

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="text-xs uppercase tracking-widest text-purple-400 font-semibold mb-2">
            Portfolio
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent mb-4">
            My Projects
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl leading-relaxed">
            A selection of full-stack and backend projects showcasing my skills in
            frontend design, REST APIs, databases, and cloud-ready architecture.
          </p>
        </motion.div>

        {/* Search + Filters */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center mb-10"
        >
          <div className="relative w-full lg:w-72">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm" />
            <input
              type="text"
              placeholder="Search projects or tech..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl bg-white/[0.03] border border-white/10 pl-10 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/20 backdrop-blur-md transition-all"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {techFilters.map((tech) => (
              <button
                key={tech}
                type="button"
                onClick={() => setActiveTech(tech)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  activeTech === tech
                    ? "bg-purple-600 border-purple-500 text-white shadow-md shadow-purple-600/25"
                    : "bg-white/5 border-white/10 text-gray-400 hover:text-white hover:border-white/20"
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6 text-xs text-gray-500">
          <span>
            Showing{" "}
            <strong className="text-gray-300">{filteredProjects.length}</strong>{" "}
            of {projects.length} projects
          </span>
          {(search || activeTech !== "All") && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveTech("All");
              }}
              className="text-purple-400 hover:text-purple-300 transition"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Projects Grid (no outer Link) */}
        <motion.div
          layout
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                variants={itemVariants}
                className="h-full"
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 rounded-3xl bg-white/[0.02] border border-white/10"
          >
            <p className="text-gray-400 mb-3">
              No projects match your current filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveTech("All");
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium transition"
            >
              Show All Projects
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Projects;