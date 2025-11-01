import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { XCircle } from "lucide-react";

export default function CheckoutErrorPage() {
    return (
        <div className="container mx-auto flex min-h-[60vh] items-center justify-center px-4 py-12">
            <Card className="w-full max-w-md text-center">
                <CardHeader>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100 dark:bg-red-900">
                        <XCircle className="h-10 w-10 text-red-600 dark:text-red-400" />
                    </div>
                    <CardTitle className="mt-4 font-headline text-3xl">Erro no Pagamento</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Houve um problema ao processar seu pagamento. Por favor, verifique suas informações e tente novamente.</p>
                    <div className="mt-8 flex w-full flex-col gap-2 sm:flex-row">
                        <Button asChild className="flex-1" size="lg" variant="outline">
                            <Link href="/checkout">Tentar Novamente</Link>
                        </Button>
                        <Button asChild className="flex-1" size="lg">
                            <Link href="/shop">Voltar à Loja</Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
