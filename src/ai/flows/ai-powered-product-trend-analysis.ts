'use server';
/**
 * @fileOverview An AI agent to analyze market trends and identify high-demand products or emerging deals.
 *
 * - aiPoweredProductTrendAnalysis - A function that handles the market trend analysis process.
 * - MarketTrendAnalysisInput - The input type for the aiPoweredProductTrendAnalysis function.
 * - MarketTrendAnalysisOutput - The return type for the aiPoweredProductTrendAnalysis function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ProductTrendSchema = z.object({
  productName: z.string().describe('The name of the high-demand product or emerging deal.'),
  category: z.string().describe('The category this product belongs to (e.g., "Electronics", "Home Goods", "Fashion").'),
  reasonForDemand: z.string().describe('Explanation of why this product is in high demand or an emerging deal.'),
  potentialProfitability: z.string().describe('An assessment of its potential profitability as an affiliate product.'),
  keywords: z.array(z.string()).describe('Relevant keywords for this product for SEO and search.'),
});

const MarketTrendAnalysisInputSchema = z.object({
  marketObservations: z
    .string()
    .describe(
      'A detailed description of current market conditions, news, recent sales data, or specific queries about product categories to analyze for trends.'
    ),
});
export type MarketTrendAnalysisInput = z.infer<typeof MarketTrendAnalysisInputSchema>;

const MarketTrendAnalysisOutputSchema = z.object({
  trends: z.array(ProductTrendSchema).describe('A list of identified high-demand products or emerging deals.'),
  summary: z.string().describe('A general summary of the observed market trends.'),
});
export type MarketTrendAnalysisOutput = z.infer<typeof MarketTrendAnalysisOutputSchema>;

export async function aiPoweredProductTrendAnalysis(
  input: MarketTrendAnalysisInput
): Promise<MarketTrendAnalysisOutput> {
  return marketTrendAnalysisFlow(input);
}

const marketTrendAnalysisPrompt = ai.definePrompt({
  name: 'marketTrendAnalysisPrompt',
  input: { schema: MarketTrendAnalysisInputSchema },
  output: { schema: MarketTrendAnalysisOutputSchema },
  prompt: `You are an expert market analyst specializing in identifying high-demand products and emerging deals for affiliate marketing platforms. Your goal is to analyze the provided market observations and identify key product trends that RakBoost Offers should feature to maximize relevance and profitability.

Analyze the following market observations:
{{{marketObservations}}}

Based on this analysis, provide a summary of the overall market trends and a list of specific products or deals that are currently high-demand or emerging, along with their categories, reasons for demand, potential profitability as an affiliate product, and relevant keywords. Ensure the output strictly adheres to the provided JSON schema.`,
});

const marketTrendAnalysisFlow = ai.defineFlow(
  {
    name: 'marketTrendAnalysisFlow',
    inputSchema: MarketTrendAnalysisInputSchema,
    outputSchema: MarketTrendAnalysisOutputSchema,
  },
  async (input) => {
    const { output } = await marketTrendAnalysisPrompt(input);
    if (!output) {
      throw new Error('Failed to generate market trend analysis.');
    }
    return output;
  }
);
