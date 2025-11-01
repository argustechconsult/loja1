"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import type { Category } from "@/lib/types";
import { Button } from "@/components/ui/button";

interface ProductFiltersProps {
  categories: Category[];
}

export function ProductFilters({ categories }: ProductFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const selectedCategory = searchParams.get('category');

  const handleFilter = (slug: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (slug) {
      params.set('category', slug);
    } else {
      params.delete('category');
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-semibold">Categorias</h3>
      <Button 
        variant={!selectedCategory ? 'secondary' : 'ghost'} 
        onClick={() => handleFilter(null)}
        className="justify-start"
      >
        Todas
      </Button>
      {categories.map((category) => (
        <Button
          key={category.id}
          variant={selectedCategory === category.slug ? 'secondary' : 'ghost'}
          onClick={() => handleFilter(category.slug)}
          className="justify-start"
        >
          {category.name}
        </Button>
      ))}
    </div>
  );
}
