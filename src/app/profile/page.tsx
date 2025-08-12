import { AppHeader } from "@/components/layout/app-header";
import { EquitySummary } from "@/components/profile/equity-summary";
import { Holdings } from "@/components/profile/holdings";
import { Watchlist } from "@/components/profile/watchlist";

export default function ProfilePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader />
      <div className="flex flex-1">
        <Watchlist />
        <main className="flex-1 p-4 md:p-6 lg:p-8 space-y-6">
          <h2 className="text-3xl font-bold text-foreground">Hi, Pravin</h2>
          <EquitySummary />
          <Holdings />
        </main>
      </div>
    </div>
  );
}
