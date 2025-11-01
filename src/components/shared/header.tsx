import Link from "next/link";
import { Package2 } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { CartSheet } from "../cart/cart-sheet";
import { Button } from "../ui/button";

export function Header() {
  const navItems = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Loja" },
    { href: "/admin", label: "Admin" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center gap-2">
          <Package2 className="h-6 w-6 text-primary" />
          <span className="hidden font-bold sm:inline-block font-headline">Moda Lovale</span>
        </Link>
        <nav className="flex-1">
          <ul className="flex items-center gap-6 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Button variant="ghost" asChild>
                  <Link href={item.href}>{item.label}</Link>
                </Button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <CartSheet />
          <Button asChild>
             <Link href="/auth/login">Login</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
