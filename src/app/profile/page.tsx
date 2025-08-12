"use client";
import { AppHeader } from "@/components/layout/app-header";
import { EquitySummary } from "@/components/profile/equity-summary";
import { Holdings } from "@/components/profile/holdings";
import { Watchlist } from "@/components/profile/watchlist";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";


export default function ProfilePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader />
      <div className="flex flex-1">
        <Watchlist />
        <main className="flex-1 p-4 md:p-6 lg:p-8 space-y-6">
          <h2 className="text-3xl font-bold text-foreground">Hi, {user.displayName || 'User'}</h2>
          <EquitySummary />
          <Holdings />
        </main>
      </div>
    </div>
  );
}
