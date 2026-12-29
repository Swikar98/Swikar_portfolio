export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] bg-[#050505] flex items-center justify-center">
      <img
        src="/logo.png"
        alt=""
        className="h-12 w-auto animate-pulse"
        loading="eager"
      />
    </div>
  );
}
