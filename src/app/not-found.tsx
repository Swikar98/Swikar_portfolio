import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-9xl font-black text-[#ff3d00]">404</h1>
        <h2 className="text-4xl font-black mt-4">Page Not Found</h2>
        <p className="text-white/60 mt-4 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block mt-8 px-8 py-4 bg-[#ff3d00] text-black font-black uppercase tracking-wider hover:bg-white transition-colors"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
