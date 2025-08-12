import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ArrowDown, ArrowUp, ChevronDown, Plus, Search, ChevronsUpDown } from "lucide-react";

const watchlistItems = [
  { symbol: "NIFTY 50", type: "INDEX", change: -17.75, changePercent: -0.07, value: 24567.30, positive: false },
  { symbol: "SBIN", change: -0.45, changePercent: -0.05, value: 823.00, positive: false },
  { symbol: "COALINDIA", change: 3.25, changePercent: 0.85, value: 385.75, positive: true },
  { symbol: "TATAMOTORS", change: 2.45, changePercent: 0.37, value: 656.20, positive: true },
  { symbol: "TVSMOTOR", change: -17.00, changePercent: -0.57, value: 2964.20, positive: false },
  { symbol: "ASHOKLEY", change: -0.24, changePercent: -0.20, value: 119.78, positive: false },
  { symbol: "VOLTAS", change: 8.30, changePercent: 0.67, value: 1253.50, positive: true },
  { symbol: "ITC", change: 0.40, changePercent: 0.10, value: 417.25, positive: true },
];

export function Watchlist() {
  return (
    <aside className="hidden lg:block w-80 border-r bg-card p-4">
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search eg: infy bse, nifty fut, index" className="pl-9" />
      </div>
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-1">
          <p className="text-sm font-semibold">Watchlist 1 (11/250)</p>
          <ChevronsUpDown className="h-4 w-4 text-muted-foreground" />
        </div>
        <Button variant="link" size="sm" className="text-primary">
          <Plus className="mr-1 h-4 w-4" />
          New group
        </Button>
      </div>

      <p className="text-sm font-bold mb-2">Default (11)</p>
      
      <Table>
        <TableBody>
          {watchlistItems.map((item) => (
            <TableRow key={item.symbol} className={item.positive ? 'text-green-500' : 'text-red-500'}>
              <TableCell className="p-2">
                <div className="font-semibold text-sm">{item.symbol} {item.type && <span className="text-xs text-muted-foreground">{item.type}</span>}</div>
                <div className="flex items-center text-xs">
                    {item.positive ? <ArrowUp className="h-3 w-3 mr-1" /> : <ArrowDown className="h-3 w-3 mr-1" />}
                    <span>{item.change.toFixed(2)}</span>
                    <span className="ml-2">({item.changePercent.toFixed(2)}%)</span>
                </div>
              </TableCell>
              <TableCell className="p-2 text-right font-semibold text-sm">{item.value.toFixed(2)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </aside>
  );
}
