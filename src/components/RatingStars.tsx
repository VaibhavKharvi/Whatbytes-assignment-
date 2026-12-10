import React from "react";
import { Star } from "lucide-react";

interface RatingStarsProps {
  rating: number;
  reviewCount?: number;
  showValue?: boolean;
}

export function RatingStars({
  rating,
  reviewCount,
  showValue = false,
}: RatingStarsProps) {
  const rounded = Math.round(rating);

  return (
    <div
      className="flex items-center gap-1"
      aria-label={`Rated ${rating} out of 5 stars`}
    >
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= rounded;
          return (
            <Star
              key={star}
              className={`w-3.5 h-3.5 ${
                filled
                  ? "fill-[#0B5AA8] text-[#0B5AA8]"
                  : "fill-slate-200 text-slate-200"
              }`}
              aria-hidden="true"
            />
          );
        })}
      </div>
      {showValue && (
        <span className="text-xs font-medium text-slate-600 ml-1">
          {rating.toFixed(1)}
        </span>
      )}
      {typeof reviewCount === "number" && (
        <span className="text-xs text-slate-400">({reviewCount})</span>
      )}
    </div>
  );
}
