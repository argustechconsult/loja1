import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export default function CheckoutSuccessPage() {
    return (
        <div className="container mx-auto flex min-h-[60vh] items-center justify-center px-4 py-12">
            <Card className="w-full max-w-md text-center">
                <CardHeader>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                        <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-400" />
                    </div>
                    <CardTitle className="mt-4 font-headline text-3xl">Pagamento Aprovado!</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Obrigado pela sua compra! Seu pedido foi recebido e está sendo processado. Você receberá um email de confirmação em breve.</p>
                    <Button asChild className="mt-8 w-full" size="lg">
                        <Link href="/shop">Continuar Comprando</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
