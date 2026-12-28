'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-6xl font-black text-[#ff3d00]">Error</h1>
          <h2 className="text-2xl font-black mt-4">Something went wrong!</h2>
          <p className="text-white/60 mt-4 max-w-md mx-auto">
            {error.message || 'An unexpected error occurred.'}
          </p>
          <button
            onClick={() => reset()}
            className="mt-8 px-8 py-4 bg-[#ff3d00] text-black font-black uppercase tracking-wider hover:bg-white transition-colors"
          >
            Try Again
          </button>
        </div>
      </body>
    </html>
  );
}
