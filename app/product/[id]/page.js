"use client";

import React from "react";
import MainLayout from "@/components/templates/MainLayout";
import Container from "@/components/atoms/Container";
import Typography from "@/components/atoms/Typography";
import Button from "@/components/atoms/Button";
import ProductGallery from "@/components/organisms/ProductGallery";
import Reviews from "@/components/organisms/Reviews";
import Breadcrumbs from "@/components/molecules/Breadcrumbs";
import { formatRupiah } from "@/utils/currency";
import { PRODUCT_DATA, DUMMY_USER } from "@/constants";

const ProductPage = () => {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Product Details" },
  ];

  return (
    <MainLayout isLoggedIn={true} user={DUMMY_USER}>
      <Container className="py-8">
        <Breadcrumbs items={breadcrumbItems} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Gallery - Left */}
          <div className="lg:col-span-12">
            <ProductGallery images={PRODUCT_DATA.images} />
          </div>

          {/* Info - Right/Below */}
          <div className="lg:col-span-8 flex flex-col items-start gap-4">
            <div>
              <Typography variant="h2">{PRODUCT_DATA.name}</Typography>
              <Typography variant="small" className="mt-1">
                {PRODUCT_DATA.author}
              </Typography>
            </div>
            <Typography variant="price" className="text-2xl">
              {formatRupiah(PRODUCT_DATA.price)}
            </Typography>

            <div className="w-full lg:hidden">
              <Button className="w-full py-4 text-lg">Add to Cart</Button>
            </div>

            <Typography
              variant="body"
              className="mt-4 whitespace-pre-line text-muted">
              {PRODUCT_DATA.description}
            </Typography>

            <Reviews reviews={PRODUCT_DATA.reviews} />
          </div>

          <div className="hidden lg:block lg:col-span-4 sticky top-32 h-fit">
            <Button className="w-full py-4 text-lg shadow-[#29A867]/30">
              Add to Cart
            </Button>
          </div>
        </div>
      </Container>
    </MainLayout>
  );
};

export default ProductPage;
