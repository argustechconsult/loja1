import type { ReactNode } from "react";
import { ProductFilters } from "./product-filters";
import { categories } from "@/lib/data";

export default function ShopLayout({ children }: { children: ReactNode }) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
        <aside className="md:col-span-1">
          <div className="sticky top-20">
            <h2 className="mb-4 font-headline text-2xl font-bold">Filtros</h2>
            <ProductFilters categories={categories} />
          </div>
        </aside>
        <main className="md:col-span-3">
          {children}
        </main>
      </div>
    </div>
  );
}
