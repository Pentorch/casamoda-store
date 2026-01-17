import React from "react";
import Typography from "@/components/atoms/Typography";
import Image from "next/image";

const ReviewItem = ({ name, avatar, comment }) => (
  <div className="flex gap-5 mb-8 last:mb-0 -mx-4 p-4 rounded-3xl hover:bg-gray-50 transition-all border border-transparent hover:border-gray-100 group">
    <div className="shrink-0">
      <div className="relative w-14 h-14 rounded-2xl overflow-hidden ring-4 ring-white shadow-sm group-hover:shadow-md transition-all">
        <Image src={avatar} fill className="object-cover" alt={name} />
      </div>
    </div>
    <div className="flex flex-col pt-1">
      <Typography
        variant="h4"
        className="text-base font-bold mb-1 group-hover:text-[#29A867] transition-colors">
        {name}
      </Typography>
      <Typography variant="body" className="text-sm leading-relaxed text-muted">
        {comment}
      </Typography>
    </div>
  </div>
);

const Reviews = ({ reviews = [] }) => {
  return (
    <div className="mt-12">
      <Typography variant="h3" className="mb-8">
        Customer Review ({reviews.length})
      </Typography>
      <div className="max-w-2xl">
        {reviews.map((review, idx) => (
          <ReviewItem key={idx} {...review} />
        ))}
      </div>
    </div>
  );
};

export default Reviews;
