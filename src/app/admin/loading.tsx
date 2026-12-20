export default function AdminLoading() {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Memuat halaman admin">
      <div className="h-7 w-52 animate-pulse rounded-[8px] bg-[#E5E7EB]" />
      <div className="h-4 w-80 max-w-full animate-pulse rounded-[6px] bg-[#E5E7EB]" />
      <div className="surface-card h-64 animate-pulse bg-white" />
    </div>
  );
}
