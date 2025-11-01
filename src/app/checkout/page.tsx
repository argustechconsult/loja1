"use client";

import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

export default function CheckoutPage() {
  const { cartItems, cartTotal, cartCount } = useCart();
  const router = useRouter();
  const { toast } = useToast();

  if (cartCount === 0) {
    // router.push is a client side hook, so we should check for window object
    if (typeof window !== "undefined") {
      router.push("/shop");
    }
    return null;
  }
  
  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call to Abacate Pay and redirect
    toast({
        title: "Redirecionando para pagamento...",
        description: "Você será redirecionado para o Abacate Pay 🥑."
    });

    // Simulate success/failure
    setTimeout(() => {
        if (Math.random() > 0.1) { // 90% success rate
            router.push('/checkout/success');
        } else {
            router.push('/checkout/error');
        }
    }, 2000);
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
