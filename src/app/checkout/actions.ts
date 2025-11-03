'use server';

import AbacatePay from 'abacate-pay-sdk';
import { z } from 'zod';
import { clearCart } from '@/hooks/use-cart-server'; // Fictional server-side cart clearing

// Use a chave de API do ambiente, garantindo que ela não seja nula.
const apiKey = process.env.ABACATE_PAY_API_KEY;
if (!apiKey) {
  throw new Error("A chave de API da Abacate Pay não foi configurada.");
}
const abacatePay = new AbacatePay(apiKey);

const PaymentInputSchema = z.object({
  amount: z.number().positive(),
  description: z.string(),
  customerEmail: z.string().email(),
});

type PaymentInput = z.infer<typeof PaymentInputSchema>;

export async function createPayment(input: PaymentInput) {
  try {
    const validatedInput = PaymentInputSchema.parse(input);

    const payment = await abacatePay.payments.create({
      amount: validatedInput.amount, // Valor em centavos
      description: validatedInput.description,
      customer: {
        email: validatedInput.customerEmail,
      }
    });

    if (payment.error) {
      console.error('AbacatePay Error:', payment.error);
      throw new Error('Falha ao criar o pagamento.');
    }

    // Limpa o carrinho no servidor após a criação do pagamento
    // Em um app real, isso seria atrelado a um webhook de confirmação de pagamento.
    // Para simplificar, limpamos aqui.
    await clearCart();


    return { success: true, url: payment.data.url, error: null };
    
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'Ocorreu um erro desconhecido.';
    return { success: false, url: null, error: errorMessage };
  }
}
