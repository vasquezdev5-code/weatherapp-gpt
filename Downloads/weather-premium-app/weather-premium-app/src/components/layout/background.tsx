export const Background = () => (
  <div className="pointer-events-none fixed inset-0 overflow-hidden">
    <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />
    <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
  </div>
);