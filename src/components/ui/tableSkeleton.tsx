interface tableSkeletonProps {
  header?: number;
  rows?: number;
}

export default function TableSkeleton({
  header = 5,
  rows = 10,
}: tableSkeletonProps) {
  return (
    <div className="w-full h-auto flex flex-col space-y-2">
      <div className="w-full py-5 space-x-8 flex">
        {Array.from({ length: header }, (_, i) => i + 1).map((n: number) => (
          <div key={n} className="w-full p-2 py-5 loading rounded-3xl"></div>
        ))}
      </div>
      {Array.from({ length: rows }, (_, i) => i + 1).map((n: number) => (
        <div key={n} className="w-full p-2 py-5 loading rounded-3xl"></div>
      ))}
    </div>
  );
}
