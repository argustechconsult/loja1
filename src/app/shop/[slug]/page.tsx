"use client"

import { notFound, useParams } from "next/navigation";
import Image from "next/image";
import { products } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import { ShoppingCart } from "lucide-react";

type ProductPageProps = {
  params: {
    slug: string;
  };
};

export default function ProductPage({ params }: ProductPageProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const pageParams = useParams();
  
  const product = products.find((p) => p.slug === pageParams.slug);

  if (!product) {
    notFound();
  }

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product);
    toast({
        title: "Produto adicionado!",
        description: `${product.name} foi adicionado ao seu carrinho.`,
    })
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-muted">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className="flex flex-col justify-center">
          <h1 className="font-headline text-3xl font-bold lg:text-4xl">{product.name}</h1>
          <p className="mt-4 text-2xl font-bold text-primary">
            R$ {product.price.toFixed(2).replace('.', ',')}
          </p>
          <p className="mt-6 text-muted-foreground">{product.description}</p>
          <div className="mt-8">
            <Button size="lg" onClick={handleAddToCart}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Adicionar ao Carrinho
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Estoque: {product.stock} unidades
          </p>
        </div>
      </div>
    </div>
  );
}
