"use client"

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Wand2, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { recommendOutfit, type OutfitRecommendationOutput } from "@/ai/flows/outfit-recommendation";
import { useToast } from "@/hooks/use-toast";

const FormSchema = z.object({
  preferences: z.string().min(10, {
    message: "Por favor, descreva com pelo menos 10 caracteres.",
  }),
});

export function OutfitRecommender() {
  const [recommendation, setRecommendation] = useState<OutfitRecommendationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      preferences: "",
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    setRecommendation(null);
    try {
      const result = await recommendOutfit({ userPreferences: data.preferences });
      setRecommendation(result);
    } catch (error) {
      console.error("Error fetching recommendation:", error);
      toast({
        variant: "destructive",
        title: "Erro ao gerar recomendação",
        description: "Houve um problema ao se comunicar com a IA. Tente novamente mais tarde.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="preferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-semibold">Suas Preferências</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Ex: 'Preciso de um look para um casamento à tarde, em um campo. Gosto de cores claras e estilo romântico.'"
                        className="min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Gerar Sugestão de Look
              </Button>
            </form>
          </Form>

          {isLoading && (
            <div className="mt-8 text-center">
              <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
              <p className="mt-2 text-muted-foreground">Aguarde, nossa IA está montando o look perfeito...</p>
            </div>
          )}

          {recommendation && (
            <div className="mt-8">
              <h3 className="text-2xl font-bold font-headline mb-4">Seu Look Recomendado</h3>
              <p className="mb-6 text-muted-foreground">{recommendation.outfitDescription}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {recommendation.products.map(product => (
                  <Card key={product.id} className="overflow-hidden">
                    <Link href={`/shop/${product.id}`}>
                      <div className="relative aspect-[3/4] bg-muted">
                        <Image src={product.imageUrl} alt={product.name} fill className="object-cover" />
                      </div>
                      <CardHeader className="p-4">
                        <CardTitle className="text-base truncate">{product.name}</CardTitle>
                      </CardHeader>
                    </Link>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
