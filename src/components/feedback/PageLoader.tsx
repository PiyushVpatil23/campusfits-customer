interface PageLoaderProps {
  message?: string;
}

export const PageLoader = ({ message = 'SYNCHRONIZING CAMPUS FEEDS...' }: PageLoaderProps) => {
  return (
    <div className="fixed inset-0 bg-[#0a0a0a] z-50 flex flex-col items-center justify-center p-6 text-center">
      <div className="relative w-20 h-20 mb-6 flex items-center justify-center">
        {/* Animated Spinners */}
        <div className="absolute inset-0 border-2 border-dashed border-indigo-500/20 rounded-full animate-spin" style={{ animationDuration: '8s' }} />
        <div className="absolute inset-1.5 border-2 border-indigo-500/40 rounded-full animate-pulse" />
        <div className="h-2 w-2 rounded-full bg-indigo-500 animate-ping" />
      </div>

      <p className="text-[10px] tracking-[0.3em] font-mono text-indigo-400 uppercase font-semibold animate-pulse">
        {message}
      </p>
    </div>
  );
};
