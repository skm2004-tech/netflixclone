export default function SkeletonCard({ variant = "grid" }) {
  const widthClass =
    variant === "row"
      ? "w-[160px] sm:w-[180px] md:w-[200px]"
      : "w-full";

  return (
    <div
      className={[
        "animate-pulse overflow-hidden rounded-lg bg-white/5 ring-1 ring-white/10",
        widthClass
      ].join(" ")}
    >
      <div className="aspect-[2/3] w-full bg-white/10" />
      <div className="space-y-2 p-3">
        <div className="h-4 w-4/5 rounded bg-white/10" />
        <div className="h-3 w-2/5 rounded bg-white/10" />
      </div>
    </div>
  );
}

