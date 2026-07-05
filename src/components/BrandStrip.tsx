const brands = ['MT5', 'IBKR', 'Hyperliquid', 'PropFirmRadar']

export function BrandStrip() {
  return (
    <div className="border-b border-accent/20 bg-accent py-4">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-6">
        {brands.map((brand) => (
          <span key={brand} className="text-sm font-semibold tracking-tight text-black">
            {brand}
          </span>
        ))}
      </div>
    </div>
  )
}
