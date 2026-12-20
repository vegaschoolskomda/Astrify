export default function DashboardLoading() {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Memuat halaman dashboard">
      <div className="h-7 w-52 animate-pulse rounded-[8px] bg-[#E5E7EB]" />
      <div className="h-4 w-80 max-w-full animate-pulse rounded-[6px] bg-[#E5E7EB]" />
      <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="surface-card h-24 animate-pulse bg-white" />
        ))}
      </div>
      <div className="surface-card h-56 animate-pulse bg-white" />
    </div>
  );
}
