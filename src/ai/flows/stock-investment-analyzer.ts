'use server';

/**
 * @fileOverview An AI agent for analyzing stock investment decisions.
 *
 * - analyzeStockInvestment - A function that analyzes a given stock and suggests whether to buy, hold, or sell.
 * - AnalyzeStockInvestmentInput - The input type for the analyzeStockInvestment function.
 * - AnalyzeStockInvestmentOutput - The return type for the analyzeStockInvestment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeStockInvestmentInputSchema = z.object({
  stockName: z.string().describe('The name or ticker symbol of the stock to analyze.'),
});
export type AnalyzeStockInvestmentInput = z.infer<typeof AnalyzeStockInvestmentInputSchema>;

const AnalyzeStockInvestmentOutputSchema = z.object({
  recommendation: z
    .enum(['Buy', 'Hold', 'Sell'])
    .describe('The recommendation for the given stock.'),
  analysisSummary: z
    .string()
    .describe('A summary of the analysis supporting the recommendation.'),
});
export type AnalyzeStockInvestmentOutput = z.infer<typeof AnalyzeStockInvestmentOutputSchema>;

export async function analyzeStockInvestment(
  input: AnalyzeStockInvestmentInput
): Promise<AnalyzeStockInvestmentOutput> {
  return analyzeStockInvestmentFlow(input);
}

const analyzeStockInvestmentPrompt = ai.definePrompt({
  name: 'analyzeStockInvestmentPrompt',
  input: {schema: AnalyzeStockInvestmentInputSchema},
  output: {schema: AnalyzeStockInvestmentOutputSchema},
  prompt: `You are an expert financial analyst providing investment advice. Given the name of a stock, you will analyze it and provide a recommendation of whether to Buy, Hold, or Sell.

Stock Name: {{{stockName}}}

Consider technical trends, recent news, market sentiment, and AI predictions in your analysis.  Provide a brief summary of your analysis to justify the recommendation.

Your recommendation should be based on a comprehensive overview of available data and a balanced perspective.
`,
});

const analyzeStockInvestmentFlow = ai.defineFlow(
  {
    name: 'analyzeStockInvestmentFlow',
    inputSchema: AnalyzeStockInvestmentInputSchema,
    outputSchema: AnalyzeStockInvestmentOutputSchema,
  },
  async input => {
    const {output} = await analyzeStockInvestmentPrompt(input);
    return output!;
  }
);
