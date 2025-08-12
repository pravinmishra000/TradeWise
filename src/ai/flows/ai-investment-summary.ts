'use server';

/**
 * @fileOverview A flow that generates an AI investment summary from technical chart data.
 *
 * - generateInvestmentSummary - A function that generates an investment summary.
 * - AiInvestmentSummaryInput - The input type for the generateInvestmentSummary function.
 * - AiInvestmentSummaryOutput - The return type for the generateInvestmentSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiInvestmentSummaryInputSchema = z.object({
  stockSymbol: z.string().describe('The stock symbol to generate an investment summary for.'),
  technicalData: z.string().describe('Technical chart data as a string.'),
});
export type AiInvestmentSummaryInput = z.infer<typeof AiInvestmentSummaryInputSchema>;

const AiInvestmentSummaryOutputSchema = z.object({
  summary: z.string().describe('An AI-generated investment summary.'),
});
export type AiInvestmentSummaryOutput = z.infer<typeof AiInvestmentSummaryOutputSchema>;

export async function generateInvestmentSummary(input: AiInvestmentSummaryInput): Promise<AiInvestmentSummaryOutput> {
  return aiInvestmentSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiInvestmentSummaryPrompt',
  input: {schema: AiInvestmentSummaryInputSchema},
  output: {schema: AiInvestmentSummaryOutputSchema},
  prompt: `You are an AI investment advisor. Generate a concise investment summary based on the following technical chart data for {{stockSymbol}}:\n\n{{technicalData}}\n\nProvide a summary that includes key observations and potential investment recommendations. Focus on the key information that a user needs to make a decision without requiring to read raw numbers from the chart.
`,
});

const aiInvestmentSummaryFlow = ai.defineFlow(
  {
    name: 'aiInvestmentSummaryFlow',
    inputSchema: AiInvestmentSummaryInputSchema,
    outputSchema: AiInvestmentSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
