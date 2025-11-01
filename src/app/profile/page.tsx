"use client";

import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

export default function ProfilePage() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/auth/login");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !user) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-12">
      <Card>
        <CardHeader className="items-center text-center">
            <Avatar className="h-24 w-24 mb-4">
                <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`} alt={user.name} />
                <AvatarFallback className="text-3xl">{user.name?.charAt(0)}</AvatarFallback>
            </Avatar>
            <CardTitle className="text-3xl font-headline">{user.name}</CardTitle>
            <CardDescription>{user.email}</CardDescription>
        </CardHeader>
        <CardContent className="mt-4 flex flex-col gap-4">
            <div className="rounded-lg border bg-card p-4 text-sm">
                <p className="font-semibold">Tipo de conta: <span className="font-normal capitalize p-1 rounded-md bg-muted">{user.type}</span></p>
                <p className="font-semibold mt-2">CPF: <span className="font-normal">{user.cpf}</span></p>
            </div>
            <div className="text-center mt-4">
                <h3 className="font-semibold text-lg mb-4">Histórico de Pedidos</h3>
                <p className="text-muted-foreground">Nenhum pedido encontrado.</p>
                {/* Em um app real, aqui seria mapeado o histórico de pedidos */}
            </div>
          <Button onClick={logout} variant="destructive" className="mt-4">
            Sair
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
