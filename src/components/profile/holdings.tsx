import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase } from "lucide-react";
import Image from "next/image";

export function Holdings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Briefcase className="h-5 w-5 text-muted-foreground" />
          Holdings (3)
        </CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <div className="text-3xl font-bold text-red-500">-10.44k</div>
          <p className="text-sm text-red-500">-39.51%</p>
          <p className="text-xs text-muted-foreground mt-1">P&L</p>
          <div className="mt-6 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Current value</span>
              <span className="font-semibold">15.98k</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Investment</span>
              <span className="font-semibold">26.42k</span>
            </div>
          </div>
        </div>
        <div className="md:col-span-2">
           <div className="aspect-video w-full bg-muted rounded-md flex items-center justify-center">
             <Image src="https://placehold.co/600x300.png" alt="Holdings chart" width={600} height={300} className="rounded-md" data-ai-hint="stock chart"/>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
