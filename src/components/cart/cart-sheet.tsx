"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShoppingCart } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { CartItem } from "./cart-item";
import { Separator } from "../ui/separator";
import { ScrollArea } from "../ui/scroll-area";

export function CartSheet() {
  const { cartItems, cartCount, cartTotal } = useCart();
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);

  const handleCheckout = () => {
    if (!isAuthenticated) {
        toast({
            variant: "destructive",
            title: "Acesso Negado",
            description: "Você precisa estar logado para finalizar a compra.",
        });
        router.push("/auth/login?redirect=/checkout");
    } else {
        router.push("/checkout");
    }
    setIsOpen(false);
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <ShoppingCart className="h-5 w-5" />
          {cartCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
              {cartCount}
            </span>
          )}
          <span className="sr-only">Abrir carrinho de compras</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="flex w-full flex-col sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Carrinho de Compras ({cartCount})</SheetTitle>
        </SheetHeader>
        <Separator className="my-4" />
        {cartItems.length > 0 ? (
          <>
            <ScrollArea className="flex-1 pr-4">
              <div className="flex flex-col gap-6">
                {cartItems.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
            </ScrollArea>
            <SheetFooter className="mt-6">
                <div className="flex w-full flex-col gap-4">
                    <Separator />
                    <div className="flex items-center justify-between text-lg font-semibold">
                        <span>Total</span>
                        <span>R$ {cartTotal.toFixed(2).replace('.', ',')}</span>
                    </div>
                    <Button onClick={handleCheckout} size="lg" className="w-full">
                        Finalizar Compra
                    </Button>
                </div>
            </SheetFooter>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
            <ShoppingCart size={48} className="text-muted-foreground" />
            <h3 className="font-semibold">Seu carrinho está vazio</h3>
            <p className="text-sm text-muted-foreground">
              Adicione produtos para vê-los aqui.
            </p>
            <Button asChild onClick={() => setIsOpen(false)}>
                <Link href="/shop">Começar a comprar</Link>
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
