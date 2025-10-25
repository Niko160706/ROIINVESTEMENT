export default function Header() {
  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-xl">P</span>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Perhitungan Cepat, ROI Optimal</h1>
            <p className="text-sm text-muted-foreground">
              Analisis Portofolio Blue Chip Anda dengan Algoritma Tercepat
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
