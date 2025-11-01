import { ProductForm } from "../product-form";
import { categories } from "@/lib/data";

export default function NewProductPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-headline text-3xl font-bold mb-8">Adicionar Novo Produto</h1>
      <ProductForm categories={categories} />
    </div>
  );
}
