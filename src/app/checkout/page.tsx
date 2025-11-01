"use client";

import { useEffect } from "react";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { Loader2 } from "lucide-react";

export default function CheckoutPage() {
  const { cartItems, cartTotal, cartCount, clearCart } = useCart();
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (!isAuthLoading) {
      if (!isAuthenticated) {
        toast({
          variant: "destructive",
          title: "Acesso Negado",
          description: "Você precisa estar logado para finalizar a compra.",
        });
        router.push("/auth/login?redirect=/checkout");
      } else if (cartCount === 0) {
        router.push("/shop");
      }
    }
  }, [isAuthenticated, isAuthLoading, cartCount, router, toast]);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
        title: "Redirecionando para pagamento...",
        description: "Você será redirecionado para o Abacate Pay 🥑."
    });

    setTimeout(() => {
        if (Math.random() > 0.1) {
            clearCart();
            router.push('/checkout/success');
        } else {
            router.push('/checkout/error');
        }
    }, 2000);
  }

  if (isAuthLoading || !isAuthenticated || cartCount === 0) {
    return (
        <div className="flex h-[60vh] flex-col items-center justify-center gap-4">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="text-muted-foreground">Carregando informações...</p>
        </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="mb-8 text-center font-headline text-4xl font-bold">Finalizar Compra</h1>
      <form onSubmit={handlePayment} className="grid grid-cols-1 gap-12 md:grid-cols-2">
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Informações de Contato e Entrega</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome Completo</Label>
                <Input id="name" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Endereço</Label>
                <Input id="address" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">Cidade</Label>
                  <Input id="city" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zip">CEP</Label>
                  <Input id="zip" required />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Resumo do Pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Image src={item.image} alt={item.name} width={64} height={64} className="rounded-md" />
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-muted-foreground">Qtd: {item.quantity}</p>
                    </div>
                  </div>
                  <p>R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}</p>
                </div>
              ))}
              <Separator />
              <div className="flex items-center justify-between font-bold text-lg">
                <p>Total</p>
                <p>R$ {cartTotal.toFixed(2).replace('.', ',')}</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" size="lg" className="w-full">
                Ir para o Pagamento com Abacate Pay 🥑
              </Button>
            </CardFooter>
          </Card>
        </div>
      </form>
    </div>
  );
}
