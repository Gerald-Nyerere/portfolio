import { FaAward, FaCalendarAlt } from "react-icons/fa";

const CertificationCard = ({ cert }) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="rounded-xl overflow-hidden">
      {/* Image Preview */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-white/5 border border-white/10">
        <img
          src={cert.image}
          alt={cert.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07070c] via-transparent to-transparent opacity-70" />
      </div>

      {/* Meta */}
      <div className="p-4">
        <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-purple-300 font-semibold mb-1.5">
          <FaAward className="text-purple-400" />
          {cert.issuer}
        </div>

        <h3 className="text-white font-semibold text-base leading-snug mb-2">
          {cert.title}
        </h3>

        <div className="flex items-center justify-between text-xs text-gray-400">
          <span className="flex items-center gap-1.5">
            <FaCalendarAlt className="text-gray-500" />
            {formatDate(cert.date)}
          </span>
          <span className="text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity font-medium">
            View →
          </span>
        </div>
      </div>
    </div>
  );
};

export default CertificationCard;