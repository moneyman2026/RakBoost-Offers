'use server';
/**
 * @fileOverview This file implements a Genkit flow to generate engaging and persuasive
 * marketing copy for the hero section and 'Why buy here?' cards of the RakBoost Offers website.
 *
 * - generateMarketingCopy - A function that generates marketing copy based on the affiliate program and niche.
 * - MarketingCopyInput - The input type for the generateMarketingCopy function.
 * - MarketingCopyOutput - The return type for the generateMarketingCopy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MarketingCopyInputSchema = z.object({
  programName:
    z.string().describe('The name of the affiliate program (e.g., "Amazon Associates US").'),
  niche:
    z.string().describe('The niche the affiliate site focuses on (e.g., "eletrônicos, gadgets e acessórios variados").'),
});
export type MarketingCopyInput = z.infer<typeof MarketingCopyInputSchema>;

const MarketingCopyOutputSchema = z.object({
  heroSection: z.object({
    headline:
      z.string().describe('An impactful and engaging headline for the hero section.'),
    subheading:
      z.string().describe('A clear, value-driven subheading for the hero section, expanding on the headline.'),
  }).describe('Marketing copy for the hero section.'),
  benefitCards: z
    .array(z.string())
    .min(3)
    .max(4)
    .describe(
      '3 to 4 concise and persuasive benefit statements for the "Why buy here?" cards.'
    ),
});
export type MarketingCopyOutput = z.infer<typeof MarketingCopyOutputSchema>;

export async function generateMarketingCopy(
  input: MarketingCopyInput
): Promise<MarketingCopyOutput> {
  return generateMarketingCopyFlow(input);
}

const marketingCopyPrompt = ai.definePrompt({
  name: 'marketingCopyPrompt',
  input: {schema: MarketingCopyInputSchema},
  output: {schema: MarketingCopyOutputSchema},
  prompt: `You are an expert marketing copywriter for an impersonal, professional affiliate deals website called "RakBoost Offers".
Your goal is to generate compelling, conversion-focused copy that highlights the value proposition of the site.
The site is a hub for affiliate recommendations and deals for "{{{programName}}}", focusing on "{{{niche}}}".

Generate the following marketing copy:

1.  **Hero Section Headline**: A short, impactful, and attention-grabbing headline.
2.  **Hero Section Subheading**: A clear, value-driven subheading that elaborates on the headline and encourages users to explore.
3.  **Benefit Statements**: 3 to 4 concise, persuasive, and benefit-oriented statements for cards explaining "Why buy here?". These should be impersonal and focus on advantages for the customer, such as savings, curation, or daily updates.

Ensure all copy is professional, impersonal, and aligns with an e-commerce premium feel. Do not include any personal pronouns or references to people.
`,
});

const generateMarketingCopyFlow = ai.defineFlow(
  {
    name: 'generateMarketingCopyFlow',
    inputSchema: MarketingCopyInputSchema,
    outputSchema: MarketingCopyOutputSchema,
  },
  async input => {
    const {output} = await marketingCopyPrompt(input);
    return output!;
  }
);
