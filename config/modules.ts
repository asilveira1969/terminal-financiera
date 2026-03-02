export type ModuleKey =
  | "stocks_top_us"
  | "stocks_top_latam"
  | "crypto_top10"
  | "bonds_rates"
  | "commodities";

export type ModuleType = "table" | "list";

export type TableModuleData = {
  columns: string[];
  rows: Array<Record<string, string>>;
};

export type ListModuleData = {
  items?: string[];
  groups?: Array<{
    title: string;
    items: string[];
  }>;
};

export type ModuleConfig = {
  id: ModuleKey;
  type: ModuleType;
  title: string;
  enabled: boolean;
  data: TableModuleData | ListModuleData;
  sourceNote?: string;
};

export const homeModules: ModuleConfig[] = [
  {
    id: "stocks_top_us",
    type: "table",
    title: "Top acciones de EE.UU.",
    enabled: true,
    sourceNote: "Datos de referencia hardcoded para prototipo.",
    data: {
      columns: ["Ticker", "Precio", "Cambio"],
      rows: [
        { Ticker: "AAPL", Precio: "214.40", Cambio: "+1.2%" },
        { Ticker: "MSFT", Precio: "492.10", Cambio: "+0.8%" },
        { Ticker: "NVDA", Precio: "136.95", Cambio: "+2.4%" },
        { Ticker: "AMZN", Precio: "203.55", Cambio: "+0.6%" },
      ],
    },
  },
  {
    id: "stocks_top_latam",
    type: "table",
    title: "Top acciones LatAm",
    enabled: true,
    sourceNote: "Datos de referencia hardcoded para prototipo.",
    data: {
      columns: ["Ticker", "Mercado", "Cambio"],
      rows: [
        { Ticker: "VALE3", Mercado: "Brasil", Cambio: "+1.1%" },
        { Ticker: "PETR4", Mercado: "Brasil", Cambio: "-0.4%" },
        { Ticker: "GFNORTEO", Mercado: "Mexico", Cambio: "+0.9%" },
        { Ticker: "ECOPETROL", Mercado: "Colombia", Cambio: "+0.3%" },
      ],
    },
  },
  {
    id: "crypto_top10",
    type: "list",
    title: "Crypto Top 10",
    enabled: true,
    sourceNote: "Ranking ilustrativo hardcoded.",
    data: {
      items: [
        "Bitcoin (BTC)",
        "Ethereum (ETH)",
        "Tether (USDT)",
        "BNB (BNB)",
        "Solana (SOL)",
        "XRP (XRP)",
        "USDC (USDC)",
        "Dogecoin (DOGE)",
        "Cardano (ADA)",
        "Avalanche (AVAX)",
      ],
    },
  },
  {
    id: "bonds_rates",
    type: "list",
    title: "Bonos y tasas",
    enabled: true,
    sourceNote: "Valores orientativos hardcoded.",
    data: {
      items: [
        "UST 2Y: 4.32%",
        "UST 10Y: 4.08%",
        "Brazil 10Y: 11.02%",
        "Mexico 10Y: 9.38%",
      ],
    },
  },
  {
    id: "commodities",
    type: "list",
    title: "Commodities",
    enabled: true,
    sourceNote: "Canasta inicial hardcoded.",
    data: {
      groups: [
        {
          title: "Agricolas",
          items: ["Soja", "Maiz", "Trigo", "Cafe"],
        },
        {
          title: "Ganaderia",
          items: ["Novillo", "Ternero", "Leche en polvo"],
        },
      ],
    },
  },
];
