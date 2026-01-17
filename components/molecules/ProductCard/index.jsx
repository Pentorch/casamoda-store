import React from "react";
import Image from "next/image";
import Link from "next/link";
import Typography from "@/components/atoms/Typography";
import { formatRupiah } from "@/utils/currency";

const ProductCard = ({ id, image, name, price }) => {
  return (
    <Link href={`/product/${id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden mb-4 relative aspect-4/3 w-full">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <Typography
        variant="h4"
        className="mb-1 text-base group-hover:text-[#29A867] transition-colors">
        {name}
      </Typography>
      <Typography variant="price">{formatRupiah(price)}</Typography>
    </Link>
  );
};

export default ProductCard;
