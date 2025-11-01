import { notFound } from "next/navigation";
import { ProductForm } from "../../product-form";
import { products, categories } from "@/lib/data";

export default function EditProductPage({ params }: { params: { id: string } }) {
  const product = products.find(p => p.id === params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-headline text-3xl font-bold mb-8">Editar Produto</h1>
      <ProductForm product={product} categories={categories} />
    </div>
  );
}
