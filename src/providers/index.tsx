'use client';

import QueryProvider from './QueryProvider';
import SessionProvider from './SessionProvider';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <QueryProvider>{children}</QueryProvider>
    </SessionProvider>
  );
}

export { QueryProvider, SessionProvider };
