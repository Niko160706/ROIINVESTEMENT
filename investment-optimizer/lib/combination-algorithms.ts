// Both methods now generate actual combinations, not just calculate C(n,k) value

// Recursive approach - generates combinations using backtracking
export function generateCombinationsRecursive(n: number, k: number): number[][] {
  const combinations: number[][] = []

  function backtrack(start: number, current: number[]) {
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

// Iterative approach - generates combinations using lexicographic order
export function generateCombinationsIterative(n: number, k: number): number[][] {
  const combinations: number[][] = []

  // Initialize first combination [0, 1, 2, ..., k-1]
  const combination = Array.from({ length: k }, (_, i) => i)

  while (true) {
    combinations.push([...combination])

    // Find the rightmost element that can be incremented
    let i = k - 1
    while (i >= 0 && combination[i] === n - k + i) {
      i--
    }

    // If no element can be incremented, we're done
    if (i < 0) break

    // Increment the element and reset all elements to the right
    combination[i]++
    for (let j = i + 1; j < k; j++) {
      combination[j] = combination[j - 1] + 1
    }
  }

  return combinations
}

// Benchmark function for recursive approach
export interface BenchmarkResult {
  method: string
  totalCombinations: number
  computationTime: number // in milliseconds
  combinationsPerSecond: number
}

export function benchmarkCombinationRecursive(n: number, k: number, iterations = 1): BenchmarkResult {
  const startTime = performance.now()

  for (let i = 0; i < iterations; i++) {
    generateCombinationsRecursive(n, k)
  }

  const endTime = performance.now()
  const computationTime = (endTime - startTime) / iterations // Average per iteration
  const totalCombinations = Math.round(factorial(n) / (factorial(k) * factorial(n - k)))
  const combinationsPerSecond = (totalCombinations / computationTime) * 1000

  return {
    method: "Rekursif",
    totalCombinations,
    computationTime,
    combinationsPerSecond: isFinite(combinationsPerSecond) ? combinationsPerSecond : 0,
  }
}

// Benchmark function for iterative approach
export function benchmarkCombinationIterative(n: number, k: number, iterations = 1): BenchmarkResult {
  const startTime = performance.now()

  for (let i = 0; i < iterations; i++) {
    generateCombinationsIterative(n, k)
  }

  const endTime = performance.now()
  const computationTime = (endTime - startTime) / iterations // Average per iteration
  const totalCombinations = Math.round(factorial(n) / (factorial(k) * factorial(n - k)))
  const combinationsPerSecond = (totalCombinations / computationTime) * 1000

  return {
    method: "Iteratif",
    totalCombinations,
    computationTime,
    combinationsPerSecond: isFinite(combinationsPerSecond) ? combinationsPerSecond : 0,
  }
}

// Helper function to calculate factorial
function factorial(n: number): number {
  if (n <= 1) return 1
  let result = 1
  for (let i = 2; i <= n; i++) {
    result *= i
  }
  return result
}

// Compare both methods
export function compareMethods(
  n: number,
  k: number,
  iterations = 1,
): {
  recursive: BenchmarkResult
  iterative: BenchmarkResult
  speedupFactor: number
} {
  const recursive = benchmarkCombinationRecursive(n, k, iterations)
  const iterative = benchmarkCombinationIterative(n, k, iterations)

  // Calculate speedup factor safely
  const speedupFactor = iterative.computationTime > 0 ? recursive.computationTime / iterative.computationTime : 0

  return {
    recursive,
    iterative,
    speedupFactor,
  }
}
