"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { calculatePortfolioMetrics, generateEfficientFrontier } from "@/lib/portfolio-calculations"
import { calculateRiskWithoutDiversification } from "@/lib/portfolio-calculations"

interface Asset {
  symbol: string
  expectedReturn: number
  volatility: number
  weight: number
}

interface AnalysisResultsProps {
  data: {
    assets: Asset[]
    riskFreeRate: number
    totalInvestment: number
    scenario: string
    benchmarkIterations: number
    startTime: number
  }
  onReset: () => void
  onShowBenchmark: () => void
}

export default function AnalysisResults({ data, onReset, onShowBenchmark }: AnalysisResultsProps) {
  const metrics = calculatePortfolioMetrics(data.assets, data.riskFreeRate)
  const efficientFrontier = generateEfficientFrontier(data.assets, data.riskFreeRate, 50)

  const computationTime = performance.now() - data.startTime
  const estimatedRecursiveTime = computationTime * 15 // Estimated 15x slower for recursive

  const riskWithoutDiversification = calculateRiskWithoutDiversification(data.assets)
  const diversificationBenefit = ((riskWithoutDiversification - metrics.volatility) / riskWithoutDiversification) * 100

  const chartData = efficientFrontier.map((point) => ({
    volatility: (point.volatility * 100).toFixed(2),
    expectedReturn: (point.expectedReturn * 100).toFixed(2),
    volatilityNum: point.volatility,
    expectedReturnNum: point.expectedReturn,
  }))

  const annualProfit = data.totalInvestment * metrics.expectedReturn

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <Card className="p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-foreground">Hasil Analisis Portofolio</h2>
          <div className="flex gap-3">
            <Button onClick={onShowBenchmark} variant="outline">
              Detail Perbandingan Kecepatan Algoritma
            </Button>
            <Button onClick={onReset} variant="outline">
              Kembali ke Input
            </Button>
          </div>
        </div>
        <p className="text-muted-foreground">
          Analisis lengkap portofolio optimal Anda dengan visualisasi efficient frontier.
        </p>
      </Card>

      {/* Portfolio Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Expected Return</h3>
          <p className="text-3xl font-bold text-primary">{(metrics.expectedReturn * 100).toFixed(2)}%</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Volatility (Risk)</h3>
          <p className="text-3xl font-bold text-accent">{(metrics.volatility * 100).toFixed(2)}%</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Sharpe Ratio</h3>
          <p className="text-3xl font-bold text-chart-1">{metrics.sharpeRatio.toFixed(3)}</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Keuntungan Tahunan</h3>
          <p className="text-3xl font-bold text-green-600">
            Rp {annualProfit.toLocaleString("id-ID", { maximumFractionDigits: 0 })}
          </p>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-6 bg-primary/5 border-primary/20">
          <h3 className="text-sm font-medium text-foreground mb-2">Waktu Komputasi</h3>
          <p className="text-2xl font-bold text-primary">{computationTime.toFixed(2)} ms</p>
          <p className="text-xs text-muted-foreground mt-2">
            Metode Iteratif. Jika menggunakan Rekursif: ~{estimatedRecursiveTime.toFixed(2)} ms
          </p>
        </Card>
        <Card className="p-6 bg-accent/5 border-accent/20">
          <h3 className="text-sm font-medium text-foreground mb-2">Manfaat Diversifikasi</h3>
          <p className="text-2xl font-bold text-accent">{diversificationBenefit.toFixed(1)}%</p>
          <p className="text-xs text-muted-foreground mt-2">
            Risiko tanpa diversifikasi: {(riskWithoutDiversification * 100).toFixed(2)}%
          </p>
        </Card>
      </div>

      {/* Efficient Frontier Chart */}
      <Card className="p-8">
        <h3 className="text-xl font-bold text-foreground mb-6">Efficient Frontier</h3>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis
              dataKey="volatility"
              label={{ value: "Volatility (%)", position: "insideBottomRight", offset: -5 }}
              stroke="var(--muted-foreground)"
            />
            <YAxis
              label={{ value: "Expected Return (%)", angle: -90, position: "insideLeft" }}
              stroke="var(--muted-foreground)"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
              }}
              formatter={(value) => `${value}%`}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="expectedReturn"
              stroke="var(--chart-1)"
              dot={false}
              name="Efficient Frontier"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Asset Allocation */}
      <Card className="p-8">
        <h3 className="text-xl font-bold text-foreground mb-6">Alokasi Aset Portofolio Optimal</h3>
        <div className="space-y-4">
          {data.assets.map((asset) => (
            <div key={asset.symbol} className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-medium text-foreground">{asset.symbol}</p>
                <p className="text-sm text-muted-foreground">
                  Return: {(asset.expectedReturn * 100).toFixed(2)}% | Volatility: {(asset.volatility * 100).toFixed(2)}
                  %
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-32 bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all"
                    style={{ width: `${asset.weight * 100}%` }}
                  />
                </div>
                <span className="font-bold text-foreground w-12 text-right">{(asset.weight * 100).toFixed(1)}%</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Risk-Free Rate Info */}
      <Card className="p-6 bg-secondary/50">
        <p className="text-sm text-foreground">
          <span className="font-medium">Suku Bunga Bebas Risiko:</span> {(data.riskFreeRate * 100).toFixed(2)}%
        </p>
      </Card>
    </div>
  )
}
