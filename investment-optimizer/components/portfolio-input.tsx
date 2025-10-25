"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { scenarioConfig } from "@/lib/dummy-data"

interface PortfolioInputProps {
  onSubmit: (data: any) => void
}

export default function PortfolioInput({ onSubmit }: PortfolioInputProps) {
  const [totalInvestment, setTotalInvestment] = useState(100000000)
  const [scenario, setScenario] = useState<"beginner" | "intermediate" | "professional">("beginner")
  const [benchmarkIterations, setBenchmarkIterations] = useState(100000)
  const [riskFreeRate, setRiskFreeRate] = useState(0.02)

  const config = scenarioConfig[scenario]
  const selectedAssets = config.assets.slice(0, config.selectedAssets).map((asset, idx) => ({
    id: idx.toString(),
    symbol: asset.symbol,
    expectedReturn: asset.expectedReturn,
    volatility: asset.volatility,
    weight: 1 / config.selectedAssets,
  }))

  const handleSubmit = () => {
    const startTime = performance.now()

    onSubmit({
      assets: selectedAssets,
      riskFreeRate,
      totalInvestment,
      scenario,
      benchmarkIterations,
      startTime,
    })
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Main Title Card */}
      <Card className="p-8 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
        <h2 className="text-3xl font-bold text-foreground mb-2">Temukan Alokasi Aset Terbaik Anda</h2>
        <p className="text-muted-foreground">
          Maksimalkan keuntungan (ROI) dan kelola risiko dengan algoritma tercepat di dunia. Kami menghitung jutaan
          kombinasi portofolio dalam hitungan detik.
        </p>
      </Card>

      {/* Input Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Total Investment */}
        <Card className="p-6">
          <label className="block text-sm font-medium text-foreground mb-3">Total Dana Investasi (Rupiah)</label>
          <Input
            type="number"
            value={totalInvestment}
            onChange={(e) => setTotalInvestment(Number(e.target.value))}
            className="text-lg"
          />
          <p className="text-xs text-muted-foreground mt-2">Rp {totalInvestment.toLocaleString("id-ID")}</p>
        </Card>

        {/* Risk-Free Rate */}
        <Card className="p-6">
          <label className="block text-sm font-medium text-foreground mb-3">Suku Bunga Bebas Risiko (%)</label>
          <Input
            type="number"
            step="0.1"
            value={riskFreeRate * 100}
            onChange={(e) => setRiskFreeRate(Number(e.target.value) / 100)}
            className="text-lg"
          />
        </Card>

        {/* Scenario Selection */}
        <Card className="p-6">
          <label className="block text-sm font-medium text-foreground mb-3">Pilih Tingkat Kompleksitas</label>
          <div className="space-y-2">
            {(["beginner", "intermediate", "professional"] as const).map((key) => (
              <label
                key={key}
                className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                style={{ borderColor: scenario === key ? "var(--primary)" : undefined }}
              >
                <input
                  type="radio"
                  name="scenario"
                  value={key}
                  checked={scenario === key}
                  onChange={(e) => setScenario(e.target.value as typeof scenario)}
                  className="w-4 h-4"
                />
                <div>
                  <p className="font-medium text-foreground">{scenarioConfig[key].name}</p>
                  <p className="text-xs text-muted-foreground">
                    n={scenarioConfig[key].totalAssets}, k={scenarioConfig[key].selectedAssets} -{" "}
                    {scenarioConfig[key].description}
                  </p>
                </div>
              </label>
            ))}
          </div>
        </Card>

        {/* Benchmark Iterations */}
        <Card className="p-6">
          <label className="block text-sm font-medium text-foreground mb-3">Jumlah Ulang Pengujian Kecepatan</label>
          <Input
            type="number"
            value={benchmarkIterations}
            onChange={(e) => setBenchmarkIterations(Number(e.target.value))}
            className="text-lg"
          />
        </Card>
      </div>

      {/* Asset Data Table */}
      <Card className="p-6">
        <h3 className="text-lg font-bold text-foreground mb-4">Data Simulasi Aset Blue Chip yang Dipilih</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground">Simbol Saham</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Hasil Diharapkan Tahunan (%)</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Volatilitas Tahunan (%)</th>
              </tr>
            </thead>
            <tbody>
              {selectedAssets.map((asset) => (
                <tr key={asset.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-4 font-medium text-foreground">{asset.symbol}</td>
                  <td className="py-3 px-4 text-foreground">{(asset.expectedReturn * 100).toFixed(2)}%</td>
                  <td className="py-3 px-4 text-foreground">{(asset.volatility * 100).toFixed(2)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground mt-4">
          Total Aset: {config.totalAssets} | Aset Terpilih: {config.selectedAssets}
        </p>
      </Card>

      {/* Action Button */}
      <div className="flex justify-center">
        <Button
          onClick={handleSubmit}
          className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold"
        >
          Mulai Analisis Cepat (Cari Kombinasi Optimal)
        </Button>
      </div>
    </div>
  )
}
