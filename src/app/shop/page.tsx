import { ProductGrid } from "@/components/product/product-grid";
import { products } from "@/lib/data";

export default function ShopPage() {
  // In a real app, products would be fetched and filtered based on URL params
  const allProducts = products;

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <ProductGrid products={allProducts} />
    </div>
  );
}
