import React, { useState } from "react";
import Image from "next/image";

const ProductGallery = ({ images = [] }) => {
  const [activeImage, setActiveImage] = useState(images[0] || "");

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {/* Main image */}
      <div className="md:col-span-3 aspect-4/3 relative rounded-3xl overflow-hidden bg-gray-50 border border-gray-100">
        <Image
          src={activeImage}
          alt="Main product"
          fill
          className="object-cover transition-all duration-500"
        />
      </div>

      {/* Thumbnails */}
      <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-x-visible">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setActiveImage(img)}
            className={`relative w-24 md:w-full aspect-4/3 rounded-2xl overflow-hidden cursor-pointer transition-all ${
              activeImage === img
                ? "ring-2 ring-[#FF7158] ring-offset-2"
                : "opacity-60 hover:opacity-100"
            }`}>
            <Image
              src={img}
              alt={`Thumbnail ${idx}`}
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductGallery;
