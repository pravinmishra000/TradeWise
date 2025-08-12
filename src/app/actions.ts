"use server";

import { analyzeStockInvestment } from "@/ai/flows/stock-investment-analyzer";
import { generateInvestmentSummary } from "@/ai/flows/ai-investment-summary";

export async function analyzeStock(stockName: string) {
  try {
    const result = await analyzeStockInvestment({ stockName });
    return result;
  } catch (error) {
    console.error("Error analyzing stock:", error);
    return { error: "Failed to analyze stock. Please try again." };
  }
}

export async function getInvestmentSummary(stockSymbol: string) {
  try {
    // In a real app, you would fetch real-time technical data here.
    const mockTechnicalData = `
      - Moving Average (50-day): Increasing
      - RSI (14-day): 65 (approaching overbought)
      - Bollinger Bands: Stock price is near the upper band, indicating potential volatility.
      - Volume: Above average
    `;
    const result = await generateInvestmentSummary({
      stockSymbol,
      technicalData: mockTechnicalData,
    });
    return result;
  } catch (error) {
    console.error("Error generating investment summary:", error);
    return { error: "Failed to generate summary. Please try again." };
  }
}
