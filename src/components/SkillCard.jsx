import { motion, useReducedMotion } from "framer-motion";

const SkillCard = ({ skill }) => {
  const prefersReducedMotion = useReducedMotion();

  const levelConfig = {
    Beginner: {
      percent: 40,
      segments: 2,
      color: "from-rose-500 to-orange-400",
    },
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

  const config = levelConfig[skill.level] || levelConfig.Intermediate;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ type: "spring", stiffness: 110, damping: 18 }}
      whileHover={prefersReducedMotion ? {} : { y: -6 }}
      className="group relative rounded-2xl bg-white/[0.03] border border-white/10 p-5 backdrop-blur-md hover:border-purple-500/50 hover:bg-white/[0.06] transition-all duration-300 will-change-transform"
    >
      {/* Top Row: Icon + Category Badge */}
      <div className="flex items-center justify-between mb-4">
        <div className="p-2.5 rounded-xl bg-white/5 text-purple-400 group-hover:scale-110 transition-transform duration-300">
          {skill.icon}
        </div>

        {skill.category && (
          <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/5 text-gray-400 border border-white/10">
            {skill.category}
          </span>
        )}
      </div>

      {/* Skill Name */}
      <h4 className="font-semibold text-white text-base mb-3">
        {skill.name}
      </h4>

      {/* 5-Segment Progress Meter */}
      <div className="flex gap-1 h-1.5 w-full mb-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0.2, scaleX: 0.6 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.4,
              delay: i * 0.06,
              ease: "easeOut",
            }}
            className={`flex-1 rounded-full origin-left transition-all duration-500 ${
              i < config.segments
                ? `bg-gradient-to-r ${config.color}`
                : "bg-white/10"
            }`}
          />
        ))}
      </div>

      {/* Footer: Level + Percent */}
      <div className="flex justify-between items-center text-xs text-gray-400">
        <span>{skill.level}</span>
        <span className="font-mono text-gray-500">{config.percent}%</span>
      </div>
    </motion.div>
  );
};

export default SkillCard;