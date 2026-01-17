import React from "react";
import Container from "@/components/atoms/Container";
import Typography from "@/components/atoms/Typography";
import ProductCard from "@/components/molecules/ProductCard";

const ProductGrid = ({ title = "New Products", products = [] }) => {
  return (
    <Container className="my-14">
      <Typography variant="h3" className="mb-6">
        {title}
      </Typography>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </Container>
  );
};

export default ProductGrid;
