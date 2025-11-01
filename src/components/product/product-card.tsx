"use client";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "../ui/button";
import { useToast } from "@/hooks/use-toast";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      <Link href={`/shop/${product.slug}`}>
        <div className="relative aspect-[3/4] w-full bg-muted">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </Link>
      <CardContent className="p-4">
        <Link href={`/shop/${product.slug}`}>
          <h3 className="truncate font-headline font-semibold">{product.name}</h3>
        </Link>
        <p className="mt-2 text-lg font-bold text-primary">
          R$ {product.price.toFixed(2).replace('.', ',')}
        </p>
      </CardContent>
    </Card>
  );
}
