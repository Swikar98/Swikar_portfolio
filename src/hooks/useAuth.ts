'use client';

import { useSession, signIn, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export function useAuth() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const isAuthenticated = status === 'authenticated';
  const isLoading = status === 'loading';
  const user = session?.user;

  const login = async (email: string, password: string) => {
    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    if (result?.ok) {
      router.push('/admin/dashboard');
      return { success: true };
    }

    return { success: false, error: result?.error || 'Login failed' };
  };

  const logout = async () => {
    await signOut({ redirect: false });
    router.push('/admin');
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    session,
    status,
  };
}
