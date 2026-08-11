import { FcGoogle } from "react-icons/fc";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

export interface TestimonialCardProps {
  name: string;
  role?: string;
  text: string;
  score?: string; // e.g., "IELTS 8.0"
  rating?: number; // 1 to 5
  avatarUrl?: string;
  date?: string;
}

export default function TestimonialCard({
  name,
  role = "Google Reviewer",
  text,
  score,
  rating = 5,
  avatarUrl,
  date,
}: TestimonialCardProps) {
  // Helper to render star ratings
  const renderStars = (numStars: number) => {
    return Array.from({ length: 5 }, (_, i) => {
      const starValue = i + 1;
      if (rating >= starValue) {
        return <FaStar key={i} className="text-amber-400 text-sm" />;
      } else if (rating >= starValue - 0.5) {
        return <FaStarHalfAlt key={i} className="text-amber-400 text-sm" />;
      } else {
        return <FaRegStar key={i} className="text-gray-300 text-sm" />;
      }
    });
  };

  return (
    <div className="bg-white dark:bg-[#003347]/40 border border-gray-100 dark:border-white/10 rounded-2xl p-6 shadow-sm flex flex-col justify-between transition-colors duration-300">
      <div>
        {/* Header: Score badge + Google Icon */}
        <div className="flex items-center justify-between mb-4">
          {score ? (
            <span className="inline-block bg-[#E97304] text-white text-xs font-bold px-3 py-1 rounded-full">
              {score}
            </span>
          ) : (
            <span />
          )}
          <div className="flex items-center gap-1.5 bg-gray-50 dark:bg-white/5 px-2.5 py-1 rounded-full border border-gray-100 dark:border-white/10">
            <FcGoogle size={16} />
            <span className="text-xs font-medium text-gray-600 dark:text-gray-300">Google</span>
          </div>
        </div>

        {/* Star Rating */}
        <div className="flex items-center gap-1 mb-3">
          {renderStars(rating)}
        </div>

        {/* Review Text */}
        <p className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed mb-6 italic">
          &ldquo;{text}&rdquo;
        </p>
      </div>

      {/* User Info */}
      <div className="flex items-center gap-3 border-t border-gray-100 dark:border-white/10 pt-4">
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={name}
            className="w-10 h-10 rounded-full object-cover border border-gray-200 dark:border-white/20"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-[#52658C] text-white flex items-center justify-center font-bold text-sm">
            {name.charAt(0)}
          </div>
        )}

        <div>
          <div className="text-sm font-semibold text-[#52658C] dark:text-white leading-tight">
            {name}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            {role} {date && `• ${date}`}
          </div>
        </div>
      </div>
    </div>
  );
}