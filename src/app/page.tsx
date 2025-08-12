import { AiAssistant } from "@/components/dashboard/ai-assistant";
import { ChartCard } from "@/components/dashboard/chart-card";
import { AppHeader } from "@/components/layout/app-header";
import { MarketMovers } from "@/components/dashboard/market-movers";
import { NewsFeed } from "@/components/dashboard/news-feed";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 xl:col-span-9 space-y-6">
            <ChartCard />
            <AiAssistant />
          </div>
          <div className="lg:col-span-4 xl:col-span-3 space-y-6">
            <MarketMovers />
            <NewsFeed />
          </div>
        </div>
      </main>
    </div>
  );
}
