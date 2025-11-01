"use client";

import Image from "next/image";
import { X } from "lucide-react";
import type { CartItem as CartItemType } from "@/lib/types";
import { useCart } from "@/hooks/use-cart";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuantity = parseInt(e.target.value, 10);
    if (!isNaN(newQuantity)) {
      updateQuantity(item.id, newQuantity);
    }
  };

  return (
    <div className="flex items-start gap-4">
      <div className="relative h-24 w-24 overflow-hidden rounded-md">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1">
        <h3 className="font-semibold">{item.name}</h3>
        <p className="text-sm text-muted-foreground">
          R$ {item.price.toFixed(2).replace('.', ',')}
        </p>
        <div className="flex items-center gap-2 mt-2">
            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                -
            </Button>
            <Input 
                type="number"
                value={item.quantity}
                onChange={handleQuantityChange}
                className="h-8 w-12 text-center"
                min="0"
            />
            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                +
            </Button>
        </div>
      </div>
      <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.id)}>
        <X className="h-4 w-4" />
        <span className="sr-only">Remover item</span>
      </Button>
    </div>
  );
}
