export interface MetalPrice {
  name: string;
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  high: number;
  low: number;
  volume: string;
  unit: string;
}

export interface PriceHistory {
  date: string;
  price: number;
}

export const metalPricesData: MetalPrice[] = [
  {
    name: "Or",
    symbol: "XAU",
    price: 2185.45,
    change: +12.30,
    changePercent: +0.57,
    high: 2195.20,
    low: 2170.15,
    volume: "245.8K",
    unit: "USD/oz"
  },
  {
    name: "Argent",
    symbol: "XAG", 
    price: 24.87,
    change: -0.42,
    changePercent: -1.66,
    high: 25.45,
    low: 24.65,
    volume: "156.2K",
    unit: "USD/oz"
  },
  {
    name: "Platine",
    symbol: "XPT",
    price: 925.30,
    change: +8.75,
    changePercent: +0.95,
    high: 935.60,
    low: 915.20,
    volume: "78.5K",
    unit: "USD/oz"
  },
  {
    name: "Palladium",
    symbol: "XPD",
    price: 1045.85,
    change: +22.40,
    changePercent: +2.19,
    high: 1055.30,
    low: 1020.15,
    volume: "52.3K",
    unit: "USD/oz"
  },
  {
    name: "Cuivre",
    symbol: "HG",
    price: 4.12,
    change: -0.03,
    changePercent: -0.72,
    high: 4.18,
    low: 4.08,
    volume: "198.7K",
    unit: "USD/lb"
  }
];

export const goldPriceHistory: PriceHistory[] = [
  { date: "2024-10-01", price: 2155.20 },
  { date: "2024-10-02", price: 2161.45 },
  { date: "2024-10-03", price: 2158.90 },
  { date: "2024-10-04", price: 2167.30 },
  { date: "2024-10-05", price: 2172.85 },
  { date: "2024-10-06", price: 2169.40 },
  { date: "2024-10-07", price: 2178.65 },
  { date: "2024-10-08", price: 2181.20 },
  { date: "2024-10-09", price: 2175.95 },
  { date: "2024-10-10", price: 2183.40 },
  { date: "2024-10-11", price: 2189.75 },
  { date: "2024-10-12", price: 2192.30 },
  { date: "2024-10-13", price: 2187.60 },
  { date: "2024-10-14", price: 2195.85 },
  { date: "2024-10-15", price: 2185.45 }
];

export const marketStats = {
  totalValue: "€2.8M",
  dailyVolume: "€456K",
  activeInvestors: 1247,
  topGainer: "Palladium (+2.19%)",
  marketStatus: "Ouvert"
};
