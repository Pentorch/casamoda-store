import React from "react";
import Link from "next/link";
import Typography from "@/components/atoms/Typography";

const Breadcrumbs = ({ items = [] }) => {
  return (
    <div className="flex items-center gap-2 mb-8">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <React.Fragment key={index}>
            {item.href && !isLast ? (
              <Link href={item.href}>
                <Typography
                  variant="small"
                  className="hover:text-[#29A867] cursor-pointer transition-colors">
                  {item.label}
                </Typography>
              </Link>
            ) : (
              <Typography
                variant="small"
                className={isLast ? "font-semibold text-black" : ""}>
                {item.label}
              </Typography>
            )}

            {!isLast && (
              <Typography variant="small" className="text-[#979797]">
                /
              </Typography>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default Breadcrumbs;
