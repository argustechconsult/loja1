'use server';

/**
 * @fileOverview Recommends outfits based on the current product catalog.
 *
 * - recommendOutfit - A function that generates outfit recommendations.
 * - OutfitRecommendationInput - The input type for the recommendOutfit function.
 * - OutfitRecommendationOutput - The return type for the recommendOutfit function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { products as allProducts, categories } from '@/lib/data';
import type { Product } from '@/lib/types';


const OutfitRecommendationInputSchema = z.object({
  userPreferences: z
    .string()
    .describe(
      'User preferences for outfits, including style, occasion, and desired color schemes.'
    ),
});
export type OutfitRecommendationInput = z.infer<typeof OutfitRecommendationInputSchema>;

const ProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  price: z.number(),
  stock: z.number(),
  category: z.string(),
  imageUrl: z.string(),
});

const OutfitRecommendationOutputSchema = z.object({
  outfitDescription: z.string().describe('A description of the recommended outfit.'),
  products: z.array(ProductSchema).describe('The list of products recommended for the outfit.'),
});
export type OutfitRecommendationOutput = z.infer<typeof OutfitRecommendationOutputSchema>;

export async function recommendOutfit(input: OutfitRecommendationInput): Promise<OutfitRecommendationOutput> {
  return recommendOutfitFlow(input);
}

const getProducts = ai.defineTool({
  name: 'getProducts',
  description: 'Retrieves a list of products from the store based on specified criteria.',
  inputSchema: z.object({
    category: z.string().optional().describe(`The category of products to retrieve. Available categories: ${categories.map(c => c.name).join(', ')}`),
    keywords: z.string().optional().describe('Keywords to search for in product names or descriptions.'),
  }),
  outputSchema: z.array(ProductSchema),
}, async (input) => {
    let filteredProducts: Product[] = [...allProducts];

    if (input.category) {
      const categoryId = categories.find(c => c.name.toLowerCase() === input.category?.toLowerCase())?.id;
      if (categoryId) {
          filteredProducts = filteredProducts.filter(p => p.categoryId === categoryId);
      }
    }
  
    if (input.keywords) {
      const lowerKeywords = input.keywords.toLowerCase();
      filteredProducts = filteredProducts.filter(p => 
          p.name.toLowerCase().includes(lowerKeywords) ||
          p.description.toLowerCase().includes(lowerKeywords)
      );
    }
  
    // Map to the Zod schema for the AI tool output
    return filteredProducts.slice(0, 5).map(p => ({
      id: p.id,
      name: p.name,
      description: p.description,
      price: p.price,
      stock: p.stock,
      category: categories.find(c => c.id === p.categoryId)?.name || 'Unknown',
      imageUrl: p.images[0] // Use the first image URL
    }));
});

const prompt = ai.definePrompt({
  name: 'outfitRecommendationPrompt',
  input: {schema: OutfitRecommendationInputSchema},
  output: {schema: OutfitRecommendationOutputSchema},
  tools: [getProducts],
  prompt: `Based on the user's preferences: {{{userPreferences}}}, recommend an outfit using products from the store. Use the getProducts tool to find relevant products.

Respond with a description of the outfit, and a list of products to include.  Be sure to request specific products from getProducts. The store has these product categories: ${categories.map(c => c.name).join(', ')}. Return no more than 3 products.

Do not include products that are out of stock.
`,
});

const recommendOutfitFlow = ai.defineFlow(
  {
    name: 'recommendOutfitFlow',
    inputSchema: OutfitRecommendationInputSchema,
    outputSchema: OutfitRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
