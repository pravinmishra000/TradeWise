"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Lightbulb, BarChart } from "lucide-react";
import type { AiInvestmentSummaryOutput } from "@/ai/flows/ai-investment-summary";

interface ChartCardProps {
  stockSymbol?: string;
  summary?: AiInvestmentSummaryOutput;
  isLoading?: boolean;
}

export function ChartCard({ stockSymbol, summary, isLoading }: ChartCardProps) {
  const timeframes = ["1m", "5m", "15m", "1h", "1d", "1w", "1mo"];

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="font-headline">
            {stockSymbol ? `${stockSymbol} Chart` : "Interactive Chart"}
          </CardTitle>
          <Tabs defaultValue="1d" className="w-auto">
            <TabsList>
              {timeframes.map((tf) => (
                <TabsTrigger key={tf} value={tf} className="px-2 py-1 h-auto text-xs">
                  {tf}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="chart">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="chart"><BarChart className="mr-2 h-4 w-4"/>Chart</TabsTrigger>
            <TabsTrigger value="summary"><Lightbulb className="mr-2 h-4 w-4"/>AI Summary</TabsTrigger>
          </TabsList>
          <TabsContent value="chart" className="mt-4">
             <div className="aspect-video w-full bg-muted rounded-md flex items-center justify-center">
                <p className="text-muted-foreground">TradingView Chart will be embedded here.</p>
            </div>
          </TabsContent>
          <TabsContent value="summary" className="mt-4 min-h-[300px]">
            {isLoading ? (
                <div className="space-y-3 pt-4">
                    <div className="h-4 bg-muted rounded w-3/4 animate-pulse"></div>
                    <div className="h-4 bg-muted rounded w-full animate-pulse"></div>
                    <div className="h-4 bg-muted rounded w-5/6 animate-pulse"></div>
                </div>
            ) : summary?.summary ? (
              <div className="prose prose-sm dark:prose-invert text-foreground leading-relaxed">
                <p>{summary.summary}</p>
              </div>
            ) : (
              <div className="text-center text-muted-foreground pt-10">
                <Lightbulb className="mx-auto h-12 w-12 text-muted-foreground/50" />
                <p className="mt-4">Analyze a stock to see the AI summary.</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
