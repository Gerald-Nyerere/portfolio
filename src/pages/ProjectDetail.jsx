import { useParams, Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaArrowLeft,
  FaArrowRight,
  FaCode,
  FaLayerGroup,
} from "react-icons/fa";

import portfolioImg from "../assets/portfolio.png";
import ecommerceImg from "../assets/ecommerce.png";
import busManagementImg from "../assets/bus-management.png";
import studentResultImg from "../assets/studentresult.png";

const ProjectDetail = () => {
  const { id } = useParams();
  const prefersReducedMotion = useReducedMotion();

  const projects = [
    {
      id: 1,
      title: "Bus Management System",
      category: "Full-Stack Web App",
      description:
        "Developed backend functionality for a bus management application using Django REST Framework and a React frontend. Built REST API endpoints for managing buses, routes, trips, bookings, and tickets. Implemented authentication and role-based access control, designed relational database relationships for trips, passengers, and seat reservations, and added booking validation to prevent duplicate seat reservations for the same trip and seat. Tested API endpoints using Postman to validate responses and troubleshoot backend functionality.",
      tech: [
        "Python",
        "Django",
        "Django REST Framework",
        "React.js",
        "PostgreSQL",
        "JavaScript",
        "Git",
      ],
      link: "#",
      source_code: "https://github.com/gerald-nyerere/Bus-Management-system",
      architecture_diagram: busManagementImg,
    },
    {
      id: 2,
      title: "Portfolio Website",
      category: "Frontend / Full-Stack",
      description:
        "A personal portfolio site built with React and Tailwind CSS to showcase my work, skills, and experience with smooth animations and responsive design. Demonstrates clean, interactive, user-centered interfaces with reusable components and modern motion.",
      tech: ["React", "Tailwind CSS", "JavaScript", "Framer Motion"],
      link: "#",
      source_code: "https://github.com/Gerald-Nyerere/gerald-portfolio.git",
      architecture_diagram: portfolioImg,
    },
    {
      id: 3,
      title: "E-commerce App",
      category: "Full-Stack Web App",
      description:
        "An online store application built using Django and React. Includes user authentication, cart management, secure checkout, and order tracking backed by REST APIs.",
      tech: ["Django", "React", "Python", "PostgreSQL"],
      link: "#",
      source_code: "https://github.com/geraldnyerere/ecommerce-app",
      architecture_diagram: ecommerceImg,
    },
    {
      id: 4,
      title: "Student Result Management API",
      category: "Backend REST API",
      description:
        "A RESTful backend service designed to manage student data, subjects, and exam results efficiently. Enables schools, admins, and teachers to handle result computation, performance tracking, and secure report generation.",
      tech: ["Django", "Django REST Framework", "Python"],
      link: "#",
      source_code: "https://github.com/Gerald-Nyerere/Alx_Capstone_project.git",
      architecture_diagram: studentResultImg,
    },
    {
      id: 5,
      title: "Blog Platform",
      category: "Full-Stack Web App",
      description:
        "A full-stack blogging platform with Django and React, supporting CRUD posts, authentication, and a responsive interface for an engaging writing experience.",
      tech: ["Django", "React", "PostgreSQL"],
      link: "#",
      source_code: "https://github.com/geraldnyerere/blog-platform",
      architecture_diagram: null,
    },
  ];

  const project = projects.find((p) => p.id === parseInt(id, 10));

  /* ================= NOT FOUND STATE ================= */
  if (!project) {
    return (
      <div className="min-h-screen w-full bg-[#07070c] text-white flex items-center justify-center px-6 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/25 via-[#07070c] to-black" />

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 140, damping: 18 }}
          className="text-center p-10 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl max-w-md w-full"
        >
          <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
            <FaCode className="text-xl" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Project Not Found</h2>
          <p className="text-gray-400 text-sm mb-6">
            The project you&apos;re looking for doesn&apos;t exist or may have been moved.
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition"
          >
            <FaArrowLeft className="text-xs" />
            Back to Projects
          </Link>
        </motion.div>
      </div>
    );
  }

  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const hasValidLiveLink = project.link && project.link !== "#";

  return (
    <div className="min-h-screen w-full bg-[#07070c] text-white relative overflow-hidden selection:bg-purple-500 selection:text-white py-16">
      {/* ================= AURORA BACKGROUND ================= */}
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

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-purple-300 transition-colors"
          >
            <FaArrowLeft className="text-xs" />
            Back to Projects
          </Link>
        </motion.div>

        {/* Main Detail Card */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 18 }}
          className="rounded-3xl bg-gradient-to-b from-white/10 to-white/[0.02] p-[1px] shadow-2xl"
        >
          <div className="rounded-3xl bg-[#0c0c14]/90 backdrop-blur-2xl p-6 md:p-10">
            {/* Category Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-medium text-purple-300 mb-6">
              <FaLayerGroup className="text-[10px]" />
              {project.category}
            </div>

            {/* Architecture Preview */}
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/40 via-[#12121a] to-cyan-900/30 border border-white/10 mb-8">
              {project.architecture_diagram ? (
                <img
                  src={project.architecture_diagram}
                  alt={`${project.title} architecture`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-gray-500 gap-2">
                  <FaCode className="text-4xl text-purple-400/60" />
                  <span className="text-xs font-mono">
                    Architecture Diagram Preview
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#07070c] via-transparent to-transparent opacity-70 pointer-events-none" />
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-5 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              {project.title}
            </h1>

            {/* Description */}
            <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-10">
              {project.description}
            </p>

            {/* Technologies */}
            <div className="mb-10">
              <h2 className="text-xs uppercase tracking-widest text-purple-400 font-semibold mb-4">
                Technologies Used
              </h2>

              <div className="flex flex-wrap gap-2.5">
                {project.tech.map((tech, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.06 }}
                    className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-200 hover:border-purple-500/40 transition-colors"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-6 border-t border-white/10">
              {hasValidLiveLink && (
                <motion.a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-sm font-semibold shadow-lg shadow-purple-600/25 transition-all"
                >
                  <FaExternalLinkAlt className="text-xs" />
                  View Live Project
                </motion.a>
              )}

              {project.source_code && (
                <motion.a
                  href={project.source_code}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 text-sm font-medium backdrop-blur-md transition-all"
                >
                  <FaGithub className="text-sm" />
                  View Source Code
                </motion.a>
              )}
            </div>
          </div>
        </motion.article>

        {/* Next Project Navigation */}
        {nextProject && nextProject.id !== project.id && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-10"
          >
            <Link
              to={`/projects/${nextProject.id}`}
              className="group flex items-center justify-between p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-500/50 hover:bg-white/[0.06] backdrop-blur-md transition-all"
            >
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">
                  Next Project
                </p>
                <h3 className="text-base md:text-lg font-semibold text-white group-hover:text-purple-300 transition-colors">
                  {nextProject.title}
                </h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-purple-400 group-hover:translate-x-1 transition-transform">
                <FaArrowRight className="text-sm" />
              </div>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetail;