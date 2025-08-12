import type { NewsItem } from "@/lib/types";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "../ui/button";

const newsItems: NewsItem[] = [
  { title: "Nifty, Sensex end at record highs; IT stocks shine", source: "Moneycontrol", time: "2h ago", url: "#" },
  { title: "RBI holds repo rate steady amid inflation concerns", source: "Reuters", time: "5h ago", url: "#" },
  { title: "SEBI introduces new framework for SME listing", source: "Livemint", time: "8h ago", url: "#" },
  { title: "IPO frenzy continues: 3 new public offers to open next week", source: "Economic Times", time: "1d ago", url: "#" },
];

export function NewsFeed() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-headline">Market News</CardTitle>
        <Button variant="link" className="p-0 h-auto">View All</Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {newsItems.map((item, index) => (
            <div key={index}>
              <a href={item.url} className="font-semibold text-sm hover:underline" target="_blank" rel="noopener noreferrer">{item.title}</a>
              <div className="text-xs text-muted-foreground mt-1">
                <span>{item.source}</span> &middot; <span>{item.time}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
