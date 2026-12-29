export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] bg-[#050505] flex items-center justify-center">
      <div className="flex flex-col items-center gap-6">
        {/* Logo with pulse animation */}
        <div className="relative">
          <img 
            src="/logo.png" 
            alt="Loading..." 
            className="h-16 w-auto animate-pulse"
          />
          {/* Glow effect */}
          <div className="absolute inset-0 blur-xl bg-cyan-500/30 animate-pulse"></div>
        </div>
        
        {/* Loading bar */}
        <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-cyan-400 to-cyan-500 rounded-full animate-loading-bar"></div>
        </div>
        
        <p className="text-white/40 text-sm font-medium tracking-wider">Loading...</p>
      </div>
    </div>
  );
}
