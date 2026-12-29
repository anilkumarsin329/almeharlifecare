export default function ProductLoading() {
  return (
    <div
      role="status"
      aria-label="Loading product"
      className="shell grid gap-x-14 gap-y-8 pb-24 pt-20 lg:grid-cols-[1.12fr_1fr] xl:gap-x-20"
    >
      <div className="skeleton aspect-[4/5] rounded-card" />
      <div>
        <div className="skeleton h-12 w-4/5 rounded-xl" />
        <div className="skeleton mt-5 h-5 w-1/4 rounded-full" />
        <div className="skeleton mt-6 h-8 w-2/5 rounded-full" />
        <div className="skeleton mt-8 h-24 rounded-xl" />
        <div className="skeleton mt-8 h-12 rounded-full" />
        <div className="skeleton mt-3 h-12 rounded-full" />
      </div>
    </div>
  );
}
