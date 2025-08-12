export interface StockMover {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

export interface NewsItem {
  title: string;
  source: string;
  time: string;
  url: string;
}
