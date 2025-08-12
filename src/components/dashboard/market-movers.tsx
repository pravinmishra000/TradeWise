import type { StockMover } from "@/lib/types";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ArrowDown, ArrowUp } from "lucide-react";

const topGainers: StockMover[] = [
  { symbol: "TATAMOTORS", name: "Tata Motors", price: 950.25, change: 45.50, changePercent: 5.03 },
  { symbol: "RELIANCE", name: "Reliance Industries", price: 2910.70, change: 112.10, changePercent: 4.01 },
  { symbol: "ADANIENT", name: "Adani Enterprises", price: 3250.00, change: 120.80, changePercent: 3.86 },
  { symbol: "INFY", name: "Infosys", price: 1512.45, change: 42.00, changePercent: 2.85 },
];

const topLosers: StockMover[] = [
  { symbol: "HDFCBANK", name: "HDFC Bank", price: 1450.60, change: -30.15, changePercent: -2.04 },
  { symbol: "ICICIBANK", name: "ICICI Bank", price: 1080.30, change: -18.90, changePercent: -1.72 },
  { symbol: "WIPRO", name: "Wipro", price: 475.10, change: -7.55, changePercent: -1.56 },
  { symbol: "BHARTIARTL", name: "Bharti Airtel", price: 1210.90, change: -15.20, changePercent: -1.24 },
];

export function MarketMovers() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Market Movers</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold px-6 mb-2 text-green-500">Top Gainers</h3>
            <MoverTable movers={topGainers} type="gainer" />
          </div>
          <div>
            <h3 className="text-sm font-semibold px-6 mb-2 text-red-500">Top Losers</h3>
            <MoverTable movers={topLosers} type="loser" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function MoverTable({ movers, type }: { movers: StockMover[]; type: 'gainer' | 'loser' }) {
  const isGainer = type === 'gainer';
  const colorClass = isGainer ? "text-green-500" : "text-red-500";
  const Icon = isGainer ? ArrowUp : ArrowDown;

  return (
    <Table>
      <TableHeader className="hidden">
        <TableRow>
          <TableHead>Symbol</TableHead>
          <TableHead>Change</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {movers.map((mover) => (
          <TableRow key={mover.symbol}>
            <TableCell>
              <div className="font-medium">{mover.symbol}</div>
              <div className="text-xs text-muted-foreground truncate">{mover.name}</div>
            </TableCell>
            <TableCell className="text-right">
              <div className="font-medium">{`₹${mover.price.toFixed(2)}`}</div>
              <div className={`text-xs flex items-center justify-end ${colorClass}`}>
                <Icon className="h-3 w-3 mr-1" />
                {`${mover.change.toFixed(2)} (${mover.changePercent.toFixed(2)}%)`}
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
