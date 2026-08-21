import { SkeletonCard } from "@/components/ui/primitives";

export default function Loading() {
  return (
    <div className="mx-auto grid max-w-[1200px] gap-6 xl:grid-cols-2">
      {[0, 1, 2, 3].map((i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
