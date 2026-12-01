import { Skeleton } from "@/components/ui/skeleton";

function Loading() {
  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 py-12 sm:px-6 lg:py-16">
      <div className="border-b border-hairline pb-8">
        <Skeleton className="h-3 w-24 rounded-sm" />
        <Skeleton className="mt-4 h-8 w-72 max-w-full rounded-md" />
        <Skeleton className="mt-4 h-4 w-96 max-w-full rounded-sm" />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-lg bg-card shadow-ds-2"
          >
            <Skeleton className="aspect-4/3 w-full rounded-none" />
            <div className="space-y-3 p-4">
              <Skeleton className="h-4 w-2/3 rounded-sm" />
              <Skeleton className="h-3 w-full rounded-sm" />
              <Skeleton className="h-3 w-1/2 rounded-sm" />
              <div className="flex items-center justify-between border-t border-hairline pt-3">
                <Skeleton className="h-3 w-16 rounded-sm" />
                <Skeleton className="h-8 w-16 rounded-pill" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Loading;
