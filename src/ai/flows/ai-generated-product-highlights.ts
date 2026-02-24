'use server';
/**
 * @fileOverview A Genkit flow for generating concise, AI-powered product highlights.
 *
 * - generateProductHighlights - A function that handles the generation of product highlights.
 * - GenerateProductHighlightsInput - The input type for the generateProductHighlights function.
 * - GenerateProductHighlightsOutput - The return type for the generateProductHighlights function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateProductHighlightsInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  productDescription: z
    .string()
    .describe('A detailed description of the product.'),
  productFeatures: z
    .array(z.string())
    .optional()
    .describe('A list of key features of the product.'),
  productCategory: z.string().optional().describe('The category of the product.'),
});
export type GenerateProductHighlightsInput = z.infer<
  typeof GenerateProductHighlightsInputSchema
>;

const GenerateProductHighlightsOutputSchema = z.object({
  highlights: z
    .array(z.string())
    .min(3)
    .max(5)
    .describe('A list of 3 to 5 concise, AI-generated selling points or highlights for the product.'),
});
export type GenerateProductHighlightsOutput = z.infer<
  typeof GenerateProductHighlightsOutputSchema
>;

export async function generateProductHighlights(
  input: GenerateProductHighlightsInput
): Promise<GenerateProductHighlightsOutput> {
  return generateProductHighlightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProductHighlightsPrompt',
  input: { schema: GenerateProductHighlightsInputSchema },
  output: { schema: GenerateProductHighlightsOutputSchema },
  prompt: `You are an expert marketing assistant specialized in creating concise, engaging product highlights and selling points.

Generate 3 to 5 key selling points for the following product, focusing on its value and benefits to the customer. Each highlight should be a short, punchy sentence.

Product Name: {{{productName}}}
Category: {{{productCategory}}}
Description: {{{productDescription}}}

{{#if productFeatures}}
Features:
{{#each productFeatures}}
- {{{this}}}
{{/each}}
{{/if}}

Provide the output in a JSON array of strings under the 'highlights' key.`,
});

const generateProductHighlightsFlow = ai.defineFlow(
  {
    name: 'generateProductHighlightsFlow',
    inputSchema: GenerateProductHighlightsInputSchema,
    outputSchema: GenerateProductHighlightsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
