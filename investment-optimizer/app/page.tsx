"use client"

import { useState } from "react"
import Header from "@/components/header"
import PortfolioInput from "@/components/portfolio-input"
import AnalysisResults from "@/components/analysis-results"
import BenchmarkResults from "@/components/benchmark-results"

type PageState = "input" | "results" | "benchmark"

export default function Home() {
  const [pageState, setPageState] = useState<PageState>("input")
  const [portfolioData, setPortfolioData] = useState(null)

  const handlePortfolioSubmit = (data) => {
    setPortfolioData(data)
    setPageState("results")
  }

  const handleShowBenchmark = () => {
    setPageState("benchmark")
  }

  const handleBackToResults = () => {
    setPageState("results")
  }

  const handleReset = () => {
    setPageState("input")
    setPortfolioData(null)
  }

  const calculateTotalCombinations = (scenario: string) => {
    const combinations = {
      beginner: 3003, // C(15,5)
      intermediate: 10272278410, // C(50,10)
      professional: 5.36e17, // C(100,20) - very large
    }
    return combinations[scenario] || 0
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8">
        {pageState === "input" && <PortfolioInput onSubmit={handlePortfolioSubmit} />}
        {pageState === "results" && portfolioData && (
          <AnalysisResults data={portfolioData} onReset={handleReset} onShowBenchmark={handleShowBenchmark} />
        )}
        {pageState === "benchmark" && portfolioData && (
          <BenchmarkResults
            data={{
              computationTime: portfolioData.startTime ? performance.now() - portfolioData.startTime : 0,
              totalCombinations: calculateTotalCombinations(portfolioData.scenario),
              benchmarkIterations: portfolioData.benchmarkIterations,
              scenario: portfolioData.scenario,
            }}
            onBack={handleBackToResults}
          />
        )}
      </div>
    </main>
  )
}
