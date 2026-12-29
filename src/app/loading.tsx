export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] bg-[#050505] flex items-center justify-center flex-col gap-6">
      {/* Profile Image */}
      <div className="relative">
        <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full overflow-hidden border-[3px] border-cyan-500/50 shadow-[0_0_40px_rgba(6,182,212,0.4)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/swikar.jpg"
            alt="Swikar Singh"
            width={160}
            height={160}
            className="w-full h-full object-cover"
          />
        </div>
        {/* Spinning ring */}
        <div className="absolute -inset-3 rounded-full border-[3px] border-transparent border-t-cyan-400 animate-spin" />
      </div>

      {/* Logo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo.png"
        alt="Logo"
        width={160}
        height={40}
        className="h-10 w-auto"
      />

      {/* Loading bar */}
      <div className="w-48 h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-cyan-400 to-cyan-500 rounded-full animate-loading-bar" />
      </div>
    </div>
  );
}
