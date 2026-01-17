import React from "react";
import Container from "@/components/atoms/Container";
import Typography from "@/components/atoms/Typography";
import CategoryCard from "@/components/molecules/CategoryCard";
import Icon from "@/components/atoms/Icon";

const CategoryGrid = ({ title = "Trend Categories", categories = [] }) => {
  return (
    <Container className="my-14">
      <Typography variant="h3" className="mb-6">
        {title}
      </Typography>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {categories.map((cat) => (
          <CategoryCard
            key={cat.id}
            label={cat.label}
            icon={<Icon name={cat.icon} />}
          />
        ))}
      </div>
    </Container>
  );
};

export default CategoryGrid;
