"use client";

import React from "react";
import Image from "next/image";
import Container from "@/components/atoms/Container";
import Typography from "@/components/atoms/Typography";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

const BANNERS = [
  {
    id: 1,
    title: (
      <>
        Diskon 50% Off <br />
        <span className="text-[#29A867]">Untuk Semua Member</span>
      </>
    ),
    description: "Nikmati harga spesial termasuk pajak untuk seluruh koleksi.",
    image: "/hero_banner.png",
  },
  {
    id: 2,
    title: (
      <>
        Koleksi Jam Tangan <br />
        <span className="text-[#29A867]">Premium Terbaru</span>
      </>
    ),
    description: "Tampil elegan dengan koleksi jam tangan eksklusif kami.",
    image: "/product_watch.png",
  },
];

const HeroBanner = () => {
  return (
    <Container className="mt-8">
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{ delay: 5000 }}
        pagination={{ clickable: true }}
        className="rounded-3xl overflow-hidden shadow-sm">
        {BANNERS.map((banner) => (
          <SwiperSlide key={banner.id}>
            <div className="relative h-[400px] md:h-[500px] bg-[#F3F3F3]">
              {/* Background Image */}
              <Image
                src={banner.image}
                alt="Campaign Banner"
                fill
                className="object-cover"
                priority
              />

              {/* Overlay Content */}
              <div className="absolute inset-0 bg-linear-to-r from-white/80 via-white/40 to-transparent flex items-center text-left">
                <div className="px-10 md:px-20 max-w-lg">
                  <Typography variant="h1" className="mb-4 leading-tight">
                    {banner.title}
                  </Typography>
                  <Typography variant="body" className="max-w-xs mb-8">
                    {banner.description}
                  </Typography>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style jsx global>{`
        .swiper-pagination-bullet-active {
          background: #29a867 !important;
        }
      `}</style>
    </Container>
  );
};

export default HeroBanner;
