"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { compareMethods } from "@/lib/combination-algorithms"

interface BenchmarkResultsProps {
  data: {
    computationTime: number
    totalCombinations: number
    benchmarkIterations: number
    scenario: string
  }
  onBack: () => void
}

export default function BenchmarkResults({ data, onBack }: BenchmarkResultsProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [comparison, setComparison] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  const scenarioMap = {
    beginner: { n: 15, k: 5 },
    intermediate: { n: 50, k: 10 },
    professional: { n: 100, k: 20 },
  }

  useEffect(() => {
    const runBenchmark = async () => {
      try {
        setIsLoading(true)
        setError(null)

        const { n, k } = scenarioMap[data.scenario as keyof typeof scenarioMap] || { n: 15, k: 5 }

        // Run benchmark with timeout protection
        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(() => reject(new Error("Benchmark timeout - computation too heavy")), 30000),
        )

        const benchmarkPromise = Promise.resolve(compareMethods(n, k, Math.min(data.benchmarkIterations, 10)))

        const result = await Promise.race([benchmarkPromise, timeoutPromise])
        setComparison(result)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Benchmark failed")
        console.error("[v0] Benchmark error:", err)
      } finally {
        setIsLoading(false)
      }
    }

    runBenchmark()
  }, [data.scenario, data.benchmarkIterations])

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto space-y-8">
        <Card className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-foreground">Perbandingan Algoritma: Rekursif vs Iteratif</h2>
            <Button onClick={onBack} variant="outline">
              Kembali ke Hasil
            </Button>
          </div>
        </Card>

        <Card className="p-12">
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="text-lg font-medium text-foreground">Menjalankan benchmark algoritma...</p>
            <p className="text-sm text-muted-foreground">Ini mungkin memakan waktu beberapa detik</p>
          </div>
        </Card>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto space-y-8">
        <Card className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-foreground">Perbandingan Algoritma: Rekursif vs Iteratif</h2>
            <Button onClick={onBack} variant="outline">
              Kembali ke Hasil
            </Button>
          </div>
        </Card>

        <Card className="p-8 border-red-200 bg-red-50">
          <h3 className="text-lg font-bold text-red-900 mb-2">Error Benchmark</h3>
          <p className="text-red-800 mb-4">{error}</p>
          <p className="text-sm text-red-700 mb-4">
            Skenario yang dipilih terlalu kompleks untuk dijalankan. Coba gunakan skenario yang lebih sederhana (Pemula
            atau Menengah).
          </p>
          <Button onClick={onBack} variant="outline">
            Kembali ke Hasil
          </Button>
        </Card>
      </div>
    )
  }

  if (!comparison) {
    return null
  }

  const { n, k } = scenarioMap[data.scenario as keyof typeof scenarioMap] || { n: 15, k: 5 }
  const combinationsPerSecond = (data.totalCombinations / data.computationTime) * 1000

  const comparisonData = [
    {
      name: "Waktu Komputasi (ms)",
      Rekursif: comparison.recursive.computationTime,
      Iteratif: comparison.iterative.computationTime,
    },
    {
      name: "Kombinasi/Detik",
      Rekursif: comparison.recursive.combinationsPerSecond,
      Iteratif: comparison.iterative.combinationsPerSecond,
    },
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <Card className="p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-foreground">Perbandingan Algoritma: Rekursif vs Iteratif</h2>
          <Button onClick={onBack} variant="outline">
            Kembali ke Hasil
          </Button>
        </div>
        <p className="text-muted-foreground">
          Analisis perbandingan kecepatan dan efisiensi antara metode Rekursif dan Iteratif dalam menghasilkan semua
          kombinasi C(n,k).
        </p>
      </Card>

      <Card className="p-8">
        <h3 className="text-xl font-bold text-foreground mb-6">Tabel Perbandingan Metode</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground">Metode</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Waktu Komputasi (ms)</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Jumlah Kombinasi</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Kecepatan (kombinasi/detik)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border hover:bg-muted/30 transition-colors">
                <td className="py-3 px-4 font-medium text-foreground">{comparison.recursive.method}</td>
                <td className="py-3 px-4 text-foreground">{comparison.recursive.computationTime.toFixed(2)}</td>
                <td className="py-3 px-4 text-foreground">{comparison.recursive.totalCombinations.toLocaleString()}</td>
                <td className="py-3 px-4 text-foreground">
                  {comparison.recursive.combinationsPerSecond > 0
                    ? comparison.recursive.combinationsPerSecond.toFixed(0)
                    : "N/A"}
                </td>
              </tr>
              <tr className="border-b border-border hover:bg-muted/30 transition-colors bg-primary/5">
                <td className="py-3 px-4 font-medium text-foreground">{comparison.iterative.method}</td>
                <td className="py-3 px-4 text-foreground font-bold text-green-600">
                  {comparison.iterative.computationTime.toFixed(2)}
                </td>
                <td className="py-3 px-4 text-foreground">{comparison.iterative.totalCombinations.toLocaleString()}</td>
                <td className="py-3 px-4 text-foreground font-bold text-green-600">
                  {comparison.iterative.combinationsPerSecond > 0
                    ? comparison.iterative.combinationsPerSecond.toFixed(0)
                    : "N/A"}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="p-8 bg-accent/5 border-accent/20">
        <h3 className="text-xl font-bold text-foreground mb-4">Hasil Perbandingan Kecepatan</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-4 bg-card rounded-lg border border-border">
            <span className="text-foreground font-medium">Speedup Factor</span>
            <span className="text-3xl font-bold text-accent">
              {comparison.speedupFactor > 0 ? comparison.speedupFactor.toFixed(1) : "N/A"}x
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            {comparison.speedupFactor > 1 ? (
              <>
                Metode Iteratif adalah{" "}
                <span className="font-bold text-accent">{comparison.speedupFactor.toFixed(1)}x lebih cepat</span>{" "}
                dibandingkan Metode Rekursif untuk menghasilkan C({n},{k}).
              </>
            ) : comparison.speedupFactor > 0 ? (
              <>
                Metode Rekursif adalah{" "}
                <span className="font-bold text-accent">{(1 / comparison.speedupFactor).toFixed(1)}x lebih cepat</span>{" "}
                dibandingkan Metode Iteratif untuk menghasilkan C({n},{k}).
              </>
            ) : (
              "Tidak dapat menghitung perbandingan kecepatan"
            )}
          </p>
        </div>
      </Card>

      {/* Comparison Chart */}
      <Card className="p-8">
        <h3 className="text-xl font-bold text-foreground mb-6">Grafik Perbandingan</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={comparisonData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="name" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
              }}
            />
            <Legend />
            <Bar dataKey="Rekursif" fill="var(--chart-3)" />
            <Bar dataKey="Iteratif" fill="var(--chart-1)" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Benchmark Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Waktu Komputasi (Iteratif)</h3>
          <p className="text-3xl font-bold text-primary">{data.computationTime.toFixed(2)}</p>
          <p className="text-xs text-muted-foreground mt-1">milidetik</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Jumlah Kombinasi</h3>
          <p className="text-3xl font-bold text-accent">{data.totalCombinations.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground mt-1">kombinasi dianalisis</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Kecepatan Analisis</h3>
          <p className="text-3xl font-bold text-chart-1">{combinationsPerSecond.toFixed(0)}</p>
          <p className="text-xs text-muted-foreground mt-1">kombinasi/detik</p>
        </Card>
      </div>

      {/* Scenario Info */}
      <Card className="p-6 bg-secondary/50">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm font-medium text-foreground">Skenario</p>
            <p className="text-lg font-bold text-primary">{data.scenario}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">Iterasi Benchmark</p>
            <p className="text-lg font-bold text-primary">{data.benchmarkIterations.toLocaleString()}</p>
          </div>
        </div>
      </Card>

      {/* Performance Summary */}
      <Card className="p-8">
        <h3 className="text-xl font-bold text-foreground mb-6">Ringkasan Performa</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-4 bg-muted/50 rounded-lg">
            <span className="text-foreground font-medium">Metode Tercepat</span>
            <span className="text-2xl font-bold text-green-600">
              {comparison.speedupFactor > 1 ? "Iteratif" : "Rekursif"}
            </span>
          </div>
          <div className="flex justify-between items-center p-4 bg-muted/50 rounded-lg">
            <span className="text-foreground font-medium">Perbedaan Kecepatan</span>
            <span className="text-2xl font-bold text-accent">
              {comparison.speedupFactor > 0 ? comparison.speedupFactor.toFixed(1) : "N/A"}x
            </span>
          </div>
          <div className="flex justify-between items-center p-4 bg-muted/50 rounded-lg">
            <span className="text-foreground font-medium">Rekomendasi</span>
            <span className="text-sm text-foreground">
              {comparison.speedupFactor > 1
                ? "Gunakan Iteratif untuk performa optimal"
                : "Gunakan Rekursif untuk performa optimal"}
            </span>
          </div>
        </div>
      </Card>
    </div>
  )
}
