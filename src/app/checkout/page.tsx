"use client";

import { useEffect, useState, useTransition } from "react";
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
import { createPayment } from "./actions";

export default function CheckoutPage() {
  const { cartItems, cartTotal, cartCount, clearCart } = useCart();
  const { user, isAuthenticated, isLoading: isAuthLoading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  // State for form fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");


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

  useEffect(() => {
    if (user) {
      setFullName(user.name);
      setEmail(user.email);
    }
  }, [user])

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    
    startTransition(async () => {
      toast({
        title: "Processando seu pedido...",
        description: "Aguarde enquanto criamos seu link de pagamento.",
      });

      const paymentData = {
        amount: Math.round(cartTotal * 100), // Abacate Pay espera o valor em centavos
        description: `Pedido #${new Date().getTime()}`,
        customerEmail: email,
      };

      const result = await createPayment(paymentData);
      
      if (result.success && result.url) {
        toast({
            title: "Redirecionando para pagamento...",
            description: "Você será redirecionado para o Abacate Pay 🥑."
        });
        clearCart(); // Limpa o carrinho no lado do cliente
        router.push(result.url); // Redireciona para o gateway
      } else {
        toast({
            variant: "destructive",
            title: "Erro no Pagamento",
            description: result.error || "Não foi possível criar o link de pagamento. Tente novamente.",
        });
      }
    });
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
                <Input id="name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Endereço</Label>
                <Input id="address" value={address} onChange={(e) => setAddress(e.target.value)} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">Cidade</Label>
                  <Input id="city" value={city} onChange={(e) => setCity(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zip">CEP</Label>
                  <Input id="zip" value={zip} onChange={(e) => setZip(e.target.value)} required />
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
              <Button type="submit" size="lg" className="w-full" disabled={isPending}>
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Ir para o Pagamento com Abacate Pay 🥑
              </Button>
            </CardFooter>
          </Card>
        </div>
      </form>
    </div>
  );
}