export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] bg-[#050505] flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-cyan-400/5"></div>

      {/* Animated circles */}
      <div className="absolute w-[400px] h-[400px] rounded-full border border-cyan-500/10 animate-ping" style={{ animationDuration: '3s' }}></div>
      <div className="absolute w-[300px] h-[300px] rounded-full border border-cyan-500/20 animate-ping" style={{ animationDuration: '2s' }}></div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Profile Image with glow */}
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-cyan-500 blur-2xl opacity-30 animate-pulse"></div>
          <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.3)]">
            <img
              src="/swikar.jpg"
              alt="Swikar Singh"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
          {/* Rotating ring */}
          <div className="absolute inset-[-8px] rounded-full border-2 border-transparent border-t-cyan-400 animate-spin" style={{ animationDuration: '2s' }}></div>
        </div>

        {/* Logo */}
        <img
          src="/logo.png"
          alt="Swikar Singh"
          className="h-8 sm:h-10 w-auto"
          loading="eager"
        />

        {/* Loading bar */}
        <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
          <div className="h-full w-full bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-400 rounded-full animate-shimmer"></div>
        </div>
      </div>
    </div>
  );
}
