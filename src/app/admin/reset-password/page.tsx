import { Suspense } from 'react';
import Link from 'next/link';
import ResetPasswordForm from './ResetPasswordForm';

export const dynamic = 'force-dynamic';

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
