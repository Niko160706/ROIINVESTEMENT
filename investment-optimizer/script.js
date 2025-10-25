// State Management
let currentScenario = null
let analysisResults = null

// Scenario Configurations
const scenarios = {
  beginner: { n: 15, k: 5, name: "Portofolio Pemula" },
  intermediate: { n: 50, k: 10, name: "Portofolio Menengah" },
  professional: { n: 100, k: 20, name: "Portofolio Profesional" },
}

// Mock Asset Data
const generateAssets = (count) => {
  const assets = []
  for (let i = 0; i < count; i++) {
    assets.push({
      id: `ASET${String(i + 1).padStart(3, "0")}`,
      name: `Aset ${i + 1}`,
      expectedReturn: 0.08 + Math.random() * 0.12,
      volatility: 0.1 + Math.random() * 0.2,
      price: 1000 + Math.random() * 5000,
    })
  }
  return assets
}

// Combination Calculator
function calculateCombinations(n, k) {
  if (k > n) return 0
  if (k === 0 || k === n) return 1

  let result = 1
  for (let i = 0; i < k; i++) {
    result = (result * (n - i)) / (i + 1)
  }
  return Math.round(result)
}

// Portfolio Analysis Algorithm
function analyzePortfolio(assets, k, iterations) {
  const startTime = performance.now()
  const n = assets.length
  const totalCombinations = calculateCombinations(n, k)

  let bestPortfolio = null
  let bestSharpeRatio = Number.NEGATIVE_INFINITY
  const portfolios = []

  // Generate combinations
  const combinations = generateCombinations(n, k)

  // Analyze each combination
  combinations.forEach((combo, index) => {
    const selectedAssets = combo.map((i) => assets[i])
    const portfolio = calculatePortfolioMetrics(selectedAssets)

    portfolios.push(portfolio)

    if (portfolio.sharpeRatio > bestSharpeRatio) {
      bestSharpeRatio = portfolio.sharpeRatio
      bestPortfolio = portfolio
    }

    // Update loading progress
    if (index % Math.max(1, Math.floor(combinations.length / 10)) === 0) {
      const progress = Math.round((index / combinations.length) * 100)
      document.getElementById("loading-detail").textContent =
        `Dianalisis: ${progress}% (${index}/${combinations.length} kombinasi)`
    }
  })

  const endTime = performance.now()
  const computationTime = ((endTime - startTime) / 1000).toFixed(2)

  return {
    bestPortfolio,
    portfolios,
    totalCombinations,
    computationTime,
    bestSharpeRatio,
  }
}

// Generate all combinations of k items from n items
function generateCombinations(n, k) {
  const combinations = []

  function backtrack(start, current) {
    if (current.length === k) {
      combinations.push([...current])
      return
    }

    for (let i = start; i < n; i++) {
      current.push(i)
      backtrack(i + 1, current)
      current.pop()
    }
  }

  backtrack(0, [])
  return combinations
}

// Calculate Portfolio Metrics
function calculatePortfolioMetrics(assets) {
  const k = assets.length
  const weight = 1 / k // Equal weight

  // Expected Return
  const expectedReturn = assets.reduce((sum, asset) => sum + asset.expectedReturn * weight, 0)

  // Volatility (simplified)
  const variance = assets.reduce((sum, asset) => {
    return sum + Math.pow(asset.volatility * weight, 2)
  }, 0)
  const volatility = Math.sqrt(variance)

  // Sharpe Ratio (assuming risk-free rate = 2%)
  const riskFreeRate = 0.02
  const sharpeRatio = (expectedReturn - riskFreeRate) / (volatility || 0.001)

  return {
    assets: assets.map((a) => ({ id: a.id, name: a.name, weight })),
    expectedReturn,
    volatility,
    sharpeRatio,
    annualProfit: expectedReturn * 100000000, // Assuming 100M investment
  }
}

// Select Scenario
function selectScenario(scenario) {
  currentScenario = scenario

  // Update UI
  document.querySelectorAll(".option-card").forEach((card) => {
    card.classList.remove("selected")
  })
  document.querySelector(`[data-scenario="${scenario}"]`).classList.add("selected")
}

// Start Analysis
function startAnalysis() {
  if (!currentScenario) {
    alert("Silakan pilih skenario portofolio terlebih dahulu")
    return
  }

  const config = scenarios[currentScenario]
  const iterations = Number.parseInt(document.getElementById("iterations").value)
  const currency = document.getElementById("currency").value

  // Show loading state
  document.getElementById("loading-state").classList.remove("hidden")
  document.getElementById("results-section").classList.add("hidden")
  document.getElementById("metrics-section").classList.add("hidden")

  // Simulate async processing
  setTimeout(() => {
    const assets = generateAssets(config.n)
    const results = analyzePortfolio(assets, config.k, iterations)

    analysisResults = { ...results, currency, config }

    // Display results
    displayResults(results, currency)

    // Hide loading, show results
    document.getElementById("loading-state").classList.add("hidden")
    document.getElementById("results-section").classList.remove("hidden")
    document.getElementById("metrics-section").classList.remove("hidden")

    // Scroll to results
    document.getElementById("results-section").scrollIntoView({ behavior: "smooth" })
  }, 500)
}

// Display Results
function displayResults(results, currency) {
  const { bestPortfolio, portfolios, totalCombinations, computationTime, bestSharpeRatio } = results

  // Summary
  document.getElementById("total-combinations").textContent = totalCombinations.toLocaleString("id-ID")
  document.getElementById("computation-time").textContent = `${computationTime} detik`
  document.getElementById("sharpe-ratio").textContent = bestSharpeRatio.toFixed(4)

  // Portfolio Assets Table
  const tbody = document.getElementById("portfolio-assets")
  tbody.innerHTML = bestPortfolio.assets
    .map(
      (asset) => `
        <tr>
            <td>${asset.name}</td>
            <td>${(asset.weight * 100).toFixed(1)}%</td>
            <td>${currency === "IDR" ? "Rp" : "$"} ${(bestPortfolio.expectedReturn * 100).toFixed(2)}%</td>
            <td>${(bestPortfolio.volatility * 100).toFixed(2)}%</td>
        </tr>
    `,
    )
    .join("")

  // Metrics
  const currencySymbol = currency === "IDR" ? "Rp" : "$"
  document.getElementById("annual-profit").textContent =
    `${currencySymbol} ${(bestPortfolio.annualProfit / 1000000).toFixed(1)}M`
  document.getElementById("expected-return").textContent = `${(bestPortfolio.expectedReturn * 100).toFixed(2)}%`
  document.getElementById("volatility").textContent = `${(bestPortfolio.volatility * 100).toFixed(2)}%`
  document.getElementById("sharpe-metric").textContent = bestSharpeRatio.toFixed(4)

  // Recommendations
  displayRecommendations(bestPortfolio, bestSharpeRatio)

  // Draw Chart
  drawEfficientFrontier(portfolios)
}

// Display Recommendations
function displayRecommendations(portfolio, sharpeRatio) {
  let recommendation = "<ul>"

  if (sharpeRatio > 1) {
    recommendation += "<li>✓ Portofolio ini memiliki Sharpe Ratio yang sangat baik (> 1)</li>"
  } else if (sharpeRatio > 0.5) {
    recommendation += "<li>✓ Portofolio ini memiliki Sharpe Ratio yang cukup baik</li>"
  } else {
    recommendation += "<li>⚠ Pertimbangkan untuk menyesuaikan alokasi aset</li>"
  }

  if (portfolio.volatility < 0.15) {
    recommendation += "<li>✓ Risiko portofolio tergolong rendah</li>"
  } else if (portfolio.volatility < 0.25) {
    recommendation += "<li>✓ Risiko portofolio tergolong sedang</li>"
  } else {
    recommendation += "<li>⚠ Risiko portofolio tergolong tinggi</li>"
  }

  recommendation += "<li>💡 Diversifikasi aset membantu mengurangi risiko</li>"
  recommendation += "<li>📊 Pantau performa portofolio secara berkala</li>"
  recommendation += "</ul>"

  document.getElementById("recommendations-content").innerHTML = recommendation
}

// Draw Efficient Frontier Chart
function drawEfficientFrontier(portfolios) {
  const canvas = document.getElementById("efficientFrontierChart")
  const ctx = canvas.getContext("2d")

  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  // Set up dimensions
  const padding = 60
  const width = canvas.width - 2 * padding
  const height = canvas.height - 2 * padding

  // Find min/max for scaling
  const volatilities = portfolios.map((p) => p.volatility)
  const returns = portfolios.map((p) => p.expectedReturn)

  const minVol = Math.min(...volatilities)
  const maxVol = Math.max(...volatilities)
  const minRet = Math.min(...returns)
  const maxRet = Math.max(...returns)

  // Draw axes
  ctx.strokeStyle = "#e0e0e0"
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(padding, canvas.height - padding)
  ctx.lineTo(canvas.width - padding, canvas.height - padding)
  ctx.stroke()

  ctx.beginPath()
  ctx.moveTo(padding, padding)
  ctx.lineTo(padding, canvas.height - padding)
  ctx.stroke()

  // Draw axis labels
  ctx.fillStyle = "#666666"
  ctx.font = "12px sans-serif"
  ctx.textAlign = "center"
  ctx.fillText("Risiko (σ)", canvas.width / 2, canvas.height - 20)

  ctx.save()
  ctx.translate(20, canvas.height / 2)
  ctx.rotate(-Math.PI / 2)
  ctx.fillText("Return (μ)", 0, 0)
  ctx.restore()

  // Plot points
  portfolios.forEach((portfolio) => {
    const x = padding + ((portfolio.volatility - minVol) / (maxVol - minVol || 1)) * width
    const y = canvas.height - padding - ((portfolio.expectedReturn - minRet) / (maxRet - minRet || 1)) * height

    ctx.fillStyle = "#0066cc"
    ctx.beginPath()
    ctx.arc(x, y, 3, 0, 2 * Math.PI)
    ctx.fill()
  })

  // Highlight best portfolio
  const bestPortfolio = portfolios.reduce((best, p) => (p.sharpeRatio > best.sharpeRatio ? p : best))

  const bestX = padding + ((bestPortfolio.volatility - minVol) / (maxVol - minVol || 1)) * width
  const bestY = canvas.height - padding - ((bestPortfolio.expectedReturn - minRet) / (maxRet - minRet || 1)) * height

  ctx.fillStyle = "#28a745"
  ctx.beginPath()
  ctx.arc(bestX, bestY, 6, 0, 2 * Math.PI)
  ctx.fill()

  ctx.strokeStyle = "#28a745"
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.arc(bestX, bestY, 8, 0, 2 * Math.PI)
  ctx.stroke()
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  console.log("Aplikasi Optimasi Investasi siap digunakan")
})
