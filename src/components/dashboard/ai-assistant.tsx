"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { analyzeStock, getInvestmentSummary } from "@/app/actions";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2, Wand2 } from "lucide-react";
import { StockAnalysis } from "./stock-analysis";
import type { AnalyzeStockInvestmentOutput } from "@/ai/flows/stock-investment-analyzer";
import type { AiInvestmentSummaryOutput } from "@/ai/flows/ai-investment-summary";
import { ChartCard } from "./chart-card"; // Import ChartCard to re-render it
import { useToast } from "@/hooks/use-toast";


const formSchema = z.object({
  stockName: z.string().min(1, "Please enter a stock name or symbol."),
});

export function AiAssistant() {
  const [analysis, setAnalysis] = useState<AnalyzeStockInvestmentOutput | null>(null);
  const [summary, setSummary] = useState<AiInvestmentSummaryOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [analyzedStock, setAnalyzedStock] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      stockName: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    setAnalysis(null);
    setSummary(null);
    setAnalyzedStock(values.stockName.toUpperCase());

    try {
      const [analysisResult, summaryResult] = await Promise.all([
        analyzeStock(values.stockName),
        getInvestmentSummary(values.stockName.toUpperCase())
      ]);

      if ('error' in analysisResult) {
        toast({ variant: "destructive", title: "Analysis Error", description: analysisResult.error });
      } else {
        setAnalysis(analysisResult);
      }

      if ('error' in summaryResult) {
         toast({ variant: "destructive", title: "Summary Error", description: summaryResult.error });
      } else {
        setSummary(summaryResult);
      }
      
    } catch (error) {
      toast({ variant: "destructive", title: "An unexpected error occurred", description: "Please try again later."});
    } finally {
      setIsLoading(false);
      form.reset();
    }
  };

  return (
    <>
      {/* This is a trick to re-render ChartCard which is outside this component */}
      {!analyzedStock && <div className="hidden"><ChartCard /></div>}
      {analyzedStock && (
        <div className="hidden">
           <ChartCard stockSymbol={analyzedStock} summary={summary || undefined} isLoading={isLoading} />
        </div>
      )}

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-full">
               <Wand2 className="h-6 w-6 text-primary" />
            </div>
            <div>
                <CardTitle className="font-headline">TradeGuide AI</CardTitle>
                <CardDescription>Your personal trading assistant</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex flex-col items-center justify-center min-h-[150px] text-center p-4">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="mt-4 font-medium">Analyzing {analyzedStock}...</p>
                <p className="text-sm text-muted-foreground">Gathering technical trends, news, and market sentiment.</p>
            </div>
          ) : analysis ? (
            <StockAnalysis analysis={analysis} stockName={analyzedStock!} onReset={() => setAnalysis(null)} />
          ) : (
            <div>
              <p className="text-sm text-muted-foreground mb-4">
                Tell me a stock name and I’ll help you decide whether to invest. For example: “Should I buy Infosys?”
              </p>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-2">
                  <FormField
                    control={form.control}
                    name="stockName"
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <FormControl>
                          <Input placeholder="e.g., 'Tata Motors' or 'RELIANCE'" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Analyze'}
                  </Button>
                </form>
              </Form>
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}
