export interface DummyAsset {
  symbol: string
  expectedReturn: number
  volatility: number
}

// Beginner scenario: 15 assets, select 5
export const beginnerAssets: DummyAsset[] = [
  { symbol: "BBCA", expectedReturn: 0.12, volatility: 0.15 },
  { symbol: "BBRI", expectedReturn: 0.11, volatility: 0.16 },
  { symbol: "BMRI", expectedReturn: 0.13, volatility: 0.17 },
  { symbol: "ASII", expectedReturn: 0.1, volatility: 0.14 },
  { symbol: "UNVR", expectedReturn: 0.09, volatility: 0.12 },
  { symbol: "INDF", expectedReturn: 0.08, volatility: 0.11 },
  { symbol: "GGRM", expectedReturn: 0.14, volatility: 0.18 },
  { symbol: "TLKM", expectedReturn: 0.07, volatility: 0.1 },
  { symbol: "JSMR", expectedReturn: 0.11, volatility: 0.15 },
  { symbol: "PGAS", expectedReturn: 0.09, volatility: 0.13 },
  { symbol: "ADRO", expectedReturn: 0.12, volatility: 0.16 },
  { symbol: "ANTM", expectedReturn: 0.13, volatility: 0.17 },
  { symbol: "BREN", expectedReturn: 0.1, volatility: 0.14 },
  { symbol: "MEDC", expectedReturn: 0.15, volatility: 0.19 },
  { symbol: "SMGR", expectedReturn: 0.08, volatility: 0.12 },
]

// Intermediate scenario: 50 assets, select 10
export const intermediateAssets: DummyAsset[] = [
  ...beginnerAssets,
  { symbol: "AAPL", expectedReturn: 0.16, volatility: 0.18 },
  { symbol: "MSFT", expectedReturn: 0.14, volatility: 0.16 },
  { symbol: "GOOGL", expectedReturn: 0.15, volatility: 0.17 },
  { symbol: "AMZN", expectedReturn: 0.17, volatility: 0.19 },
  { symbol: "NVDA", expectedReturn: 0.2, volatility: 0.22 },
  { symbol: "META", expectedReturn: 0.18, volatility: 0.2 },
  { symbol: "TSLA", expectedReturn: 0.22, volatility: 0.25 },
  { symbol: "BRK.B", expectedReturn: 0.12, volatility: 0.14 },
  { symbol: "JNJ", expectedReturn: 0.1, volatility: 0.12 },
  { symbol: "V", expectedReturn: 0.13, volatility: 0.15 },
  { symbol: "WMT", expectedReturn: 0.09, volatility: 0.11 },
  { symbol: "PG", expectedReturn: 0.08, volatility: 0.1 },
  { symbol: "KO", expectedReturn: 0.07, volatility: 0.09 },
  { symbol: "MCD", expectedReturn: 0.11, volatility: 0.13 },
  { symbol: "DIS", expectedReturn: 0.12, volatility: 0.14 },
  { symbol: "NKE", expectedReturn: 0.14, volatility: 0.16 },
  { symbol: "NFLX", expectedReturn: 0.19, volatility: 0.21 },
  { symbol: "PYPL", expectedReturn: 0.15, volatility: 0.17 },
  { symbol: "INTC", expectedReturn: 0.11, volatility: 0.13 },
  { symbol: "AMD", expectedReturn: 0.18, volatility: 0.2 },
  { symbol: "CSCO", expectedReturn: 0.09, volatility: 0.11 },
  { symbol: "ORCL", expectedReturn: 0.12, volatility: 0.14 },
  { symbol: "IBM", expectedReturn: 0.08, volatility: 0.1 },
  { symbol: "QCOM", expectedReturn: 0.16, volatility: 0.18 },
  { symbol: "AVGO", expectedReturn: 0.14, volatility: 0.16 },
  { symbol: "MU", expectedReturn: 0.17, volatility: 0.19 },
  { symbol: "LRCX", expectedReturn: 0.15, volatility: 0.17 },
  { symbol: "ASML", expectedReturn: 0.16, volatility: 0.18 },
  { symbol: "ADBE", expectedReturn: 0.13, volatility: 0.15 },
  { symbol: "CRM", expectedReturn: 0.14, volatility: 0.16 },
  { symbol: "SHOP", expectedReturn: 0.18, volatility: 0.2 },
  { symbol: "SPOT", expectedReturn: 0.19, volatility: 0.21 },
  { symbol: "UBER", expectedReturn: 0.17, volatility: 0.19 },
  { symbol: "LYFT", expectedReturn: 0.16, volatility: 0.18 },
  { symbol: "AIRB", expectedReturn: 0.15, volatility: 0.17 },
]

// Professional scenario: 100 assets, select 20
export const professionalAssets: DummyAsset[] = [
  ...intermediateAssets,
  { symbol: "COIN", expectedReturn: 0.25, volatility: 0.28 },
  { symbol: "MSTR", expectedReturn: 0.23, volatility: 0.26 },
  { symbol: "RIOT", expectedReturn: 0.24, volatility: 0.27 },
  { symbol: "MARA", expectedReturn: 0.22, volatility: 0.25 },
  { symbol: "CLSK", expectedReturn: 0.21, volatility: 0.24 },
  { symbol: "MARA", expectedReturn: 0.2, volatility: 0.23 },
  { symbol: "HOOD", expectedReturn: 0.18, volatility: 0.2 },
  { symbol: "PLTR", expectedReturn: 0.19, volatility: 0.21 },
  { symbol: "SOFI", expectedReturn: 0.17, volatility: 0.19 },
  { symbol: "UPST", expectedReturn: 0.2, volatility: 0.22 },
  { symbol: "RBLX", expectedReturn: 0.21, volatility: 0.23 },
  { symbol: "ROKU", expectedReturn: 0.19, volatility: 0.21 },
  { symbol: "PINS", expectedReturn: 0.16, volatility: 0.18 },
  { symbol: "SNAP", expectedReturn: 0.18, volatility: 0.2 },
  { symbol: "TWTR", expectedReturn: 0.17, volatility: 0.19 },
  { symbol: "DASH", expectedReturn: 0.19, volatility: 0.21 },
  { symbol: "DOCU", expectedReturn: 0.15, volatility: 0.17 },
  { symbol: "ZOOM", expectedReturn: 0.14, volatility: 0.16 },
  { symbol: "OKTA", expectedReturn: 0.16, volatility: 0.18 },
  { symbol: "PALO", expectedReturn: 0.13, volatility: 0.15 },
  { symbol: "CRWD", expectedReturn: 0.17, volatility: 0.19 },
  { symbol: "FTNT", expectedReturn: 0.12, volatility: 0.14 },
  { symbol: "CHKP", expectedReturn: 0.11, volatility: 0.13 },
  { symbol: "SPLK", expectedReturn: 0.14, volatility: 0.16 },
  { symbol: "DDOG", expectedReturn: 0.15, volatility: 0.17 },
  { symbol: "SNOW", expectedReturn: 0.16, volatility: 0.18 },
  { symbol: "DBX", expectedReturn: 0.12, volatility: 0.14 },
  { symbol: "BOX", expectedReturn: 0.1, volatility: 0.12 },
  { symbol: "NET", expectedReturn: 0.18, volatility: 0.2 },
  { symbol: "FASTLY", expectedReturn: 0.17, volatility: 0.19 },
]

export interface CorrelationMatrix {
  [key: string]: { [key: string]: number }
}

// Generate correlation matrix with varied correlations (not all 1)
export function generateCorrelationMatrix(assets: DummyAsset[]): CorrelationMatrix {
  const matrix: CorrelationMatrix = {}

  for (let i = 0; i < assets.length; i++) {
    matrix[assets[i].symbol] = {}
    for (let j = 0; j < assets.length; j++) {
      if (i === j) {
        matrix[assets[i].symbol][assets[j].symbol] = 1.0 // Perfect correlation with itself
      } else {
        // Generate varied correlations between 0.3 and 0.8
        // Assets in same sector have higher correlation
        const correlation = 0.3 + Math.random() * 0.5
        matrix[assets[i].symbol][assets[j].symbol] = correlation
      }
    }
  }

  return matrix
}

export const scenarioConfig = {
  beginner: {
    name: "Pemula",
    description: "Kompleksitas Rendah",
    totalAssets: 15,
    selectedAssets: 5,
    assets: beginnerAssets,
    correlationMatrix: generateCorrelationMatrix(beginnerAssets),
  },
  intermediate: {
    name: "Menengah",
    description: "Kompleksitas Tinggi",
    totalAssets: 50,
    selectedAssets: 10,
    assets: intermediateAssets,
    correlationMatrix: generateCorrelationMatrix(intermediateAssets),
  },
  professional: {
    name: "Profesional",
    description: "Kompleksitas Sangat Tinggi",
    totalAssets: 100,
    selectedAssets: 20,
    assets: professionalAssets,
    correlationMatrix: generateCorrelationMatrix(professionalAssets),
  },
}
