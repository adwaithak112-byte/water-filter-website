import { Star } from "lucide-react";

export default function RatingStars({ rating, reviews, compact = false }) {
  const filledStars = Math.round(rating);

  return (
    <div className="flex items-center gap-2" aria-label={`${rating} out of 5 stars`}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            size={compact ? 14 : 16}
            className={
              index < filledStars
                ? "fill-amber-400 text-amber-400"
                : "text-slate-300 dark:text-slate-600"
            }
          />
        ))}
      </div>
      <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
        {rating.toFixed(1)}
      </span>
      {!compact && (
        <span className="text-xs text-slate-500 dark:text-slate-400">
          ({reviews} reviews)
        </span>
      )}
    </div>
  );
}
