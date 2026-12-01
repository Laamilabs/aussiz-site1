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
    <article className="flex h-full flex-col justify-between rounded-sm border border-[#003347]/15 border-t-4 border-t-[#003347] bg-white p-5 sm:p-6">
      <div>
        {/* Header: Score badge + Google Icon */}
        <div className="flex items-center justify-between mb-4">
          {score ? (
            <span className="inline-block rounded-sm bg-[#E97304] px-2.5 py-1 text-xs font-bold text-[#003347]">
              {score}
            </span>
          ) : (
            <span />
          )}
          <div className="flex items-center gap-1.5 rounded-sm border border-[#003347]/15 bg-[#F3F6F9] px-2.5 py-1">
            <FcGoogle size={16} />
            <span className="text-xs font-medium text-slate-600">Google</span>
          </div>
        </div>

        {/* Star Rating */}
      <div className="mb-3 flex items-center gap-1">
          {renderStars(rating)}
        </div>

        {/* Review Text */}
        <p className="mb-6 text-sm leading-relaxed text-slate-700">
          &ldquo;{text}&rdquo;
        </p>
      </div>

      {/* User Info */}
      <div className="flex items-center gap-3 border-t border-[#003347]/15 pt-4">
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={name}
            className="h-10 w-10 rounded-sm border border-[#003347]/15 object-cover"
          />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#003347] text-sm font-bold text-white">
            {name.charAt(0)}
          </div>
        )}

        <div>
          <div className="text-sm font-semibold leading-tight text-[#003347]">
            {name}
          </div>
          <div className="mt-0.5 text-xs text-slate-500">
            {role} {date && `• ${date}`}
          </div>
        </div>
      </div>
    </article>
  );
}
