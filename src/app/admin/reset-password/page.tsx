'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get('token');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) {
      setError('Invalid reset link. Please request a new one.');
    }
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      setMessage('Password reset successful! Redirecting to login...');
      setTimeout(() => router.push('/admin'), 2000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          {error}
        </div>
      )}

      {message && (
        <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm">
          {message}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-white/70 mb-2">
          New Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
          disabled={!token}
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-colors disabled:opacity-50"
          placeholder="••••••••"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-white/70 mb-2">
          Confirm Password
        </label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          minLength={8}
          disabled={!token}
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-colors disabled:opacity-50"
          placeholder="••••••••"
        />
      </div>

      <button
        type="submit"
        disabled={loading || !token}
        className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 text-black font-bold hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Resetting...' : 'Reset Password'}
      </button>

      <p className="text-center text-white/50 text-sm">
        <Link href="/admin/forgot-password" className="text-cyan-400 hover:underline">
          Request a new reset link
        </Link>
      </p>
    </form>
  );
}

function LoadingForm() {
  return (
    <div className="space-y-6">
      <div className="animate-pulse">
        <div className="h-4 bg-white/10 rounded w-24 mb-2"></div>
        <div className="h-12 bg-white/5 rounded-xl"></div>
      </div>
      <div className="animate-pulse">
        <div className="h-4 bg-white/10 rounded w-32 mb-2"></div>
        <div className="h-12 bg-white/5 rounded-xl"></div>
      </div>
      <div className="h-12 bg-white/10 rounded-xl animate-pulse"></div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/">
            <img src="/logo.png" alt="Swikar" className="h-12 w-auto mx-auto mb-6" />
          </Link>
          <h1 className="text-3xl font-black mb-2">Reset Password</h1>
          <p className="text-white/50">Enter your new password</p>
        </div>

        <Suspense fallback={<LoadingForm />}>
          <ResetPasswordForm />
        </Suspense>
      </div>
    </div>
  );
}
