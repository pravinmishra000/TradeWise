import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Droplet } from "lucide-react";

export function EquitySummary() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-base font-medium flex items-center gap-2">
            <Clock className="h-5 w-5 text-muted-foreground" />
            Equity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold">₹182.9 Cr</div>
          <p className="text-sm text-muted-foreground">Margin available</p>
          <div className="mt-4 flex justify-between text-sm">
            <div>
              <p className="text-muted-foreground">Margins used</p>
              <p className="font-semibold">₹0</p>
            </div>
            <div>
              <p className="text-muted-foreground">Opening balance</p>
              <p className="font-semibold">₹182.9 Cr</p>
            </div>
          </div>
          <Button variant="link" className="px-0 mt-2">View statement</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-base font-medium flex items-center gap-2">
            <Droplet className="h-5 w-5 text-muted-foreground" />
            Commodity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold">₹0</div>
           <p className="text-sm text-muted-foreground">Margin available</p>
          <div className="mt-4 flex justify-between text-sm">
            <div>
              <p className="text-muted-foreground">Margins used</p>
              <p className="font-semibold">₹0</p>
            </div>
            <div>
              <p className="text-muted-foreground">Opening balance</p>
              <p className="font-semibold">₹0</p>
            </div>
          </div>
           <Button variant="link" className="px-0 mt-2">View statement</Button>
        </CardContent>
      </Card>
    </div>
  );
}
