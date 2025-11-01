"use client";

import Link from "next/link";
import { LogOut, Package2, User } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { CartSheet } from "../cart/cart-sheet";
import { Button } from "../ui/button";
import { useAuth } from "@/hooks/use-auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

export function Header() {
  const { isAuthenticated, user, logout } = useAuth();

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Loja" },
  ];

  const renderNavLinks = () => (
    <ul className="flex items-center gap-6 text-sm">
      {navItems.map(({ href, label }) => (
        <li key={href}>
          <Button variant="ghost" asChild>
            <Link href={href}>{label}</Link>
          </Button>
        </li>
      ))}

      {isAuthenticated && user?.type === "admin" && (
        <li>
          <Button variant="ghost" asChild>
            <Link href="/admin">Admin</Link>
          </Button>
        </li>
      )}
    </ul>
  );

  const renderUserMenu = () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" size="icon" className="rounded-full">
          <Avatar>
            <AvatarImage
              src={`https://api.dicebear.com/7.x/initials/svg?seed=${user?.name}`}
              alt={user?.name}
            />
            <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
          </Avatar>
          <span className="sr-only">Abrir menu do usuário</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/profile">
            <User className="mr-2 h-4 w-4" />
            <span>Perfil</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={logout}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Sair</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Package2 className="h-6 w-6 text-primary" />
          <span className="hidden font-bold sm:inline-block font-headline">
            Moda Lovale
          </span>
        </Link>

        {/* Navegação */}
        <nav className="flex-1 ml-6">{renderNavLinks()}</nav>

        {/* Ações (tema, carrinho, conta) */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <CartSheet />
          {isAuthenticated ? (
            renderUserMenu()
          ) : (
            <Button asChild>
              <Link href="/auth/login">Login</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}


/* "use client";

import Link from "next/link";
import { LogOut, Package2, User } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { CartSheet } from "../cart/cart-sheet";
import { Button } from "../ui/button";
import { useAuth } from "@/hooks/use-auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

export function Header() {
  const { isAuthenticated, user, logout } = useAuth();
  const navItems = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Loja" },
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
            {isAuthenticated && user?.type === 'admin' && (
              <li>
                <Button variant="ghost" asChild>
                  <Link href="/admin">Admin</Link>
                </Button>
              </li>
            )}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <CartSheet />
          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" size="icon" className="rounded-full">
                  <Avatar>
                    <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${user?.name}`} alt={user?.name} />
                    <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="sr-only">Toggle user menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile">
                    <User className="mr-2 h-4 w-4" />
                    <span>Perfil</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sair</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild>
              <Link href="/auth/login">Login</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
 */