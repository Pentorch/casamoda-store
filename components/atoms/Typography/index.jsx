import React from "react";

const Typography = ({
  variant = "body",
  children,
  className = "",
  as: Component,
  ...props
}) => {
  const styles = {
    h1: "text-4xl md:text-5xl font-bold text-[#0C0D36]",
    h2: "text-2xl md:text-3xl font-semibold text-[#0C0D36]",
    h3: "text-xl md:text-2xl font-semibold text-[#0C0D36]",
    h4: "text-lg font-semibold text-[#0C0D36]",
    body: "text-base text-[#525252] leading-relaxed",
    small: "text-sm text-[#979797]",
    price: "text-lg font-medium text-[#FF7158]",
  };

  const Tag = Component || (variant.startsWith("h") ? variant : "p");

  return (
    <Tag className={`${styles[variant]} ${className}`} {...props}>
      {children}
    </Tag>
  );
};

export default Typography;
