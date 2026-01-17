import React from "react";
import Link from "next/link";

const NavLink = ({ href, children, active = false }) => {
  return (
    <Link
      href={href}
      className={`text-sm font-medium transition-colors duration-200 ${
        active ? "text-[#29A867]" : "text-[#0C0D36] hover:text-[#29A867]"
      }`}>
      {children}
    </Link>
  );
};

export default NavLink;
