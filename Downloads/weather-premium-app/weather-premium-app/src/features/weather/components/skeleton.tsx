export const Skeleton = () => (
  <div className="animate-pulse space-y-4">
    <div className="glass h-48 rounded-3xl" />
    <div className="grid grid-cols-2 gap-3 md:grid-cols-7">
      {Array.from({ length: 7 }).map((_, i) => (
        <div key={i} className="glass h-32 rounded-2xl" />
      ))}
    </div>
  </div>
);