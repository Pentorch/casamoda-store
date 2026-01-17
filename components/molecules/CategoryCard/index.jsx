import React from "react";
import Typography from "@/components/atoms/Typography";

const CategoryCard = ({ icon, label, active = false }) => {
  return (
    <div
      className={`flex flex-col items-center justify-center p-6 rounded-2xl w-full aspect-square transition-all duration-300 cursor-pointer group ${
        active
          ? "bg-[#29A867] shadow-xl shadow-[#29A867]/20 scale-105"
          : "bg-white border border-[#F3F3F3] hover:border-[#29A867] hover:shadow-lg"
      }`}>
      <div
        className={`mb-4 transform group-hover:scale-110 transition-transform ${
          active ? "text-white" : "text-[#0C0D36]"
        }`}>
        {icon}
      </div>
      <Typography
        variant="h4"
        className={`text-sm ${active ? "text-white" : "text-[#0C0D36]"}`}>
        {label}
      </Typography>
    </div>
  );
};

export default CategoryCard;
