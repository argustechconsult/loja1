import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/product/product-grid";
import { featuredProducts } from "@/lib/data";
import { OutfitRecommender } from "@/components/ai/outfit-recommender";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === "hero-1");

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="relative mb-16 h-[50vh] w-full overflow-hidden rounded-lg bg-accent">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-primary-foreground">
          <h1 className="font-headline text-4xl font-bold md:text-6xl">Moda Lovale</h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl">
            Descubra seu estilo. Elegância e sofisticação em cada peça.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/shop">Ver Coleção</Link>
          </Button>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="mb-8 text-center font-headline text-3xl font-bold">Em Destaque</h2>
        <ProductGrid products={featuredProducts} />
        <div className="mt-8 text-center">
          <Button asChild variant="outline">
            <Link href="/shop">Ver todos os produtos</Link>
          </Button>
        </div>
      </section>

      <section className="rounded-lg bg-card p-8 shadow-sm">
        <h2 className="mb-6 text-center font-headline text-3xl font-bold">Personal Stylist com IA</h2>
        <p className="mb-8 max-w-3xl text-center text-muted-foreground mx-auto">Não sabe o que vestir? Descreva a ocasião e suas preferências, e nossa inteligência artificial montará o look perfeito para você com peças da nossa coleção.</p>
        <OutfitRecommender />
      </section>
    </div>
  );
}
