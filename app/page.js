import MainLayout from "@/components/templates/MainLayout";
import HeroBanner from "@/components/organisms/HeroBanner";
import CategoryGrid from "@/components/organisms/CategoryGrid";
import ProductGrid from "@/components/organisms/ProductGrid";
import { PRODUCTS, CATEGORIES } from "@/constants";

export default function Home() {
  return (
    <MainLayout>
      <HeroBanner />
      <CategoryGrid categories={CATEGORIES} />
      <ProductGrid title="New Products" products={PRODUCTS} />
    </MainLayout>
  );
}
