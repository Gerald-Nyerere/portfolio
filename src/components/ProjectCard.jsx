import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaArrowRight,
  FaCode,
} from "react-icons/fa";

const ProjectCard = ({ project }) => {
  const prefersReducedMotion = useReducedMotion();

  const hasValidLiveLink = project.link && project.link !== "#";
  const hasSourceCode = Boolean(project.source_code);
  const visibleTech = project.tech?.slice(0, 4) || [];
  const extraTechCount = (project.tech?.length || 0) - visibleTech.length;

  return (
    <motion.div
      whileHover={prefersReducedMotion ? {} : { y: -4 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="group relative flex flex-col justify-between h-full rounded-2xl bg-white/[0.03] border border-white/10 p-4 backdrop-blur-md hover:border-purple-500/50 hover:bg-white/[0.06] transition-all duration-300 will-change-transform"
    >
      <div>
        {/* Image / Architecture Preview */}
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-gradient-to-br from-purple-900/40 via-[#12121a] to-cyan-900/30 border border-white/10 mb-4">
          {project.architecture_diagram ? (
            <img
              src={project.architecture_diagram}
              alt={project.title}
              loading="lazy"
              decoding="async"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-gray-500 gap-2">
              <FaCode className="text-3xl text-purple-400/60" />
              <span className="text-xs font-mono text-gray-500">
                Architecture Preview
              </span>
            </div>
          )}

          {/* Bottom Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#07070c] via-transparent to-transparent opacity-70 pointer-events-none" />
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 mb-4">
          {project.description}
        </p>

        {/* Tech Pills */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {visibleTech.map((tech, idx) => (
            <span
              key={idx}
              className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 group-hover:border-purple-500/20 transition-colors"
            >
              {tech}
            </span>
          ))}

          {extraTechCount > 0 && (
            <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300">
              +{extraTechCount}
            </span>
          )}
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
        {/* Internal Details Link */}
        <Link
          to={`/projects/${project.id}`}
          onClick={(e) => e.stopPropagation()}
          className="flex-1 min-w-[100px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-purple-600/90 hover:bg-purple-500 text-white text-xs font-semibold shadow-md shadow-purple-600/20 transition-colors"
        >
          Details
          <FaArrowRight className="text-[10px]" />
        </Link>

        {/* Live Demo */}
        {hasValidLiveLink && (
          <motion.a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            whileHover={prefersReducedMotion ? {} : { scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            aria-label={`Open live demo for ${project.title}`}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 text-xs font-medium transition-colors"
          >
            <FaExternalLinkAlt className="text-[10px]" />
            Live
          </motion.a>
        )}

        {/* Source Code */}
        {hasSourceCode && (
          <motion.a
            href={project.source_code}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            whileHover={prefersReducedMotion ? {} : { scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            aria-label={`View source code for ${project.title}`}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 text-xs font-medium transition-colors"
          >
            <FaGithub className="text-xs" />
            Code
          </motion.a>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectCard;