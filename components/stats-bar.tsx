export function StatsBar() {
  const stats = ["10+ Years Experience", "Fully Insured", "Modern Fleet", "Precision Guaranteed"]

  return (
    <div className="border-y border-border py-8 overflow-hidden">
      <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 px-6 opacity-60">
        {stats.map((stat, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 bg-primary rounded-full" />
            <span className="text-xs md:text-sm uppercase tracking-[0.2em] font-medium whitespace-nowrap">{stat}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
