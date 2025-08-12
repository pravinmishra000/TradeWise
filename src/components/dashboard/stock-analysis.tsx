"use client";

import { useState } from 'react';
import type { AnalyzeStockInvestmentOutput } from "@/ai/flows/stock-investment-analyzer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, PlusCircle, Bell, Eye } from "lucide-react";
import { TradeSheet } from './trade-sheet';

interface StockAnalysisProps {
  analysis: AnalyzeStockInvestmentOutput;
  stockName: string;
  onReset: () => void;
}

const recommendationStyles = {
  Buy: "bg-green-500/10 text-green-700 border-green-500/20 hover:bg-green-500/20 dark:bg-green-500/10 dark:text-green-400",
  Hold: "bg-yellow-500/10 text-yellow-700 border-yellow-500/20 hover:bg-yellow-500/20 dark:bg-yellow-500/10 dark:text-yellow-400",
  Sell: "bg-red-500/10 text-red-700 border-red-500/20 hover:bg-red-500/20 dark:bg-red-500/10 dark:text-red-400",
};

export function StockAnalysis({ analysis, stockName, onReset }: StockAnalysisProps) {
  const [isTradeSheetOpen, setIsTradeSheetOpen] = useState(false);
  const badgeClass = recommendationStyles[analysis.recommendation] || "bg-secondary text-secondary-foreground";

  return (
    <div className="p-4 bg-muted/30 rounded-lg">
       <TradeSheet
        isOpen={isTradeSheetOpen}
        onOpenChange={setIsTradeSheetOpen}
        stockSymbol={stockName}
        initialAction={analysis.recommendation === 'Sell' ? 'sell' : 'buy'}
      />
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold text-lg text-foreground">{stockName} Analysis</h3>
          <Badge variant="outline" className={`mt-1 ${badgeClass}`}>{analysis.recommendation}</Badge>
        </div>
        <Button variant="ghost" size="sm" onClick={onReset}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Analyze another
        </Button>
      </div>

      <Separator className="my-4" />

      <p className="text-sm text-foreground leading-relaxed">{analysis.analysisSummary}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        <Button 
          onClick={() => setIsTradeSheetOpen(true)}
          className="bg-primary hover:bg-primary/90"
        >
          <PlusCircle className="mr-2 h-4 w-4" />
          {analysis.recommendation === 'Sell' ? 'Sell Now' : 'Buy Now'}
        </Button>
        <Button variant="outline">
          <Eye className="mr-2 h-4 w-4" />
          Add to Watchlist
        </Button>
        <Button variant="outline">
          <Bell className="mr-2 h-4 w-4" />
          Set Price Alert
        </Button>
      </div>
    </div>
  );
}
