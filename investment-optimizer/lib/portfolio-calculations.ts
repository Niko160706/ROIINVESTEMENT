interface Asset {
  symbol: string
  expectedReturn: number
  volatility: number
  weight: number
}

interface PortfolioMetrics {
  expectedReturn: number
  volatility: number
  sharpeRatio: number
}

interface EfficientFrontierPoint {
  volatility: number
  expectedReturn: number
  weights: number[]
}

// Calculate portfolio expected return
export function calculatePortfolioReturn(assets: Asset[]): number {
  return assets.reduce((sum, asset) => sum + asset.weight * asset.expectedReturn, 0)
}

export function calculateCovarianceMatrix(
  assets: Asset[],
  correlationMatrix: { [key: string]: { [key: string]: number } },
): number[][] {
  const n = assets.length
  const covariance: number[][] = Array(n)
    .fill(null)
    .map(() => Array(n).fill(0))

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const correlation = correlationMatrix[assets[i].symbol]?.[assets[j].symbol] || 0.5
      covariance[i][j] = correlation * assets[i].volatility * assets[j].volatility
    }
  }

  return covariance
}

export function calculatePortfolioVolatilityWithCovariance(assets: Asset[], covarianceMatrix: number[][]): number {
  let variance = 0

  for (let i = 0; i < assets.length; i++) {
    for (let j = 0; j < assets.length; j++) {
      variance += assets[i].weight * assets[j].weight * covarianceMatrix[i][j]
    }
  }

  return Math.sqrt(Math.max(0, variance)) // Ensure non-negative
}

export function calculateRiskWithoutDiversification(assets: Asset[]): number {
  const equalWeight = 1 / assets.length
  const variance = assets.reduce((sum, asset) => sum + Math.pow(equalWeight * asset.volatility, 2), 0)
  return Math.sqrt(variance)
}

export function calculatePortfolioMetricsWithCovariance(
  assets: Asset[],
  riskFreeRate: number,
  covarianceMatrix: number[][],
): PortfolioMetrics {
  const expectedReturn = calculatePortfolioReturn(assets)
  const volatility = calculatePortfolioVolatilityWithCovariance(assets, covarianceMatrix)
  const sharpeRatio = calculateSharpeRatio(expectedReturn, volatility, riskFreeRate)

  return {
    expectedReturn,
    volatility,
    sharpeRatio,
  }
}

// Calculate Sharpe Ratio
export function calculateSharpeRatio(expectedReturn: number, volatility: number, riskFreeRate: number): number {
  if (volatility === 0) return 0
  return (expectedReturn - riskFreeRate) / volatility
}

// Calculate portfolio metrics
export function calculatePortfolioMetrics(assets: Asset[], riskFreeRate: number): PortfolioMetrics {
  const expectedReturn = calculatePortfolioReturn(assets)
  const volatility = calculatePortfolioVolatility(assets)
  const sharpeRatio = calculateSharpeRatio(expectedReturn, volatility, riskFreeRate)

  return {
    expectedReturn,
    volatility,
    sharpeRatio,
  }
}

// Generate efficient frontier points
export function generateEfficientFrontier(
  assets: Asset[],
  riskFreeRate: number,
  points = 50,
): EfficientFrontierPoint[] {
  const frontier: EfficientFrontierPoint[] = []

  // Generate points by varying portfolio weights
  for (let i = 0; i < points; i++) {
    const targetReturn = (i / (points - 1)) * 0.2 // Range from 0% to 20% return

    // Simple approach: create a portfolio targeting this return
    // In production, use quadratic programming for true efficient frontier
    const weights = generateWeightsForReturn(assets, targetReturn)

    if (weights) {
      const volatility = calculatePortfolioVolatility(
        assets.map((asset, idx) => ({
          ...asset,
          weight: weights[idx],
        })),
      )

      frontier.push({
        volatility,
        expectedReturn: targetReturn,
        weights,
      })
    }
  }

  return frontier.sort((a, b) => a.volatility - b.volatility)
}

// Helper function to generate weights for a target return
function generateWeightsForReturn(assets: Asset[], targetReturn: number): number[] | null {
  const n = assets.length

  // Simple linear interpolation approach
  // In production, use proper optimization algorithms
  if (n === 1) {
    return [1]
  }

  // Create a simple allocation based on risk-return profile
  const weights = assets.map((asset) => {
    const returnDiff = Math.max(0, asset.expectedReturn - targetReturn)
    return Math.max(0, 1 - returnDiff * 5)
  })

  const sum = weights.reduce((a, b) => a + b, 0)
  if (sum === 0) return null

  return weights.map((w) => w / sum)
}

// Calculate correlation between two assets (simplified)
export function calculateCorrelation(asset1: Asset, asset2: Asset): number {
  // Simplified: assume moderate positive correlation
  // In production, use historical price data
  return 0.5
}

// Calculate portfolio volatility
export function calculatePortfolioVolatility(assets: Asset[]): number {
  let variance = 0

  for (let i = 0; i < assets.length; i++) {
    for (let j = 0; j < assets.length; j++) {
      const correlation = calculateCorrelation(assets[i], assets[j])
      variance += assets[i].weight * assets[j].weight * correlation * assets[i].volatility * assets[j].volatility
    }
  }

  return Math.sqrt(Math.max(0, variance)) // Ensure non-negative
}
