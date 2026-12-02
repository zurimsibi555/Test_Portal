'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Lock, ShieldCheck, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';

function AdminLoginForm() {
  const [key, setKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectPath = searchParams.get('redirect') || '/admin';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ secretKey: key.trim() }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        router.push(redirectPath);
      } else {
        setError(data.message || 'Invalid Admin Secret Key');
      }
    } catch (err) {
      setError(err.message || 'Failed to authenticate');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#09090B] flex items-center justify-center p-4 transition-colors">
      <div className="fixed top-4 right-4">
        <ThemeToggle />
      </div>
      <div className="max-w-md w-full bg-white dark:bg-[#121215] border border-[#D4CEC3] dark:border-zinc-800 rounded-2xl p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-red-600 dark:bg-yellow-400" />
        <div className="w-11 h-11 bg-red-50 dark:bg-yellow-400/15 text-red-600 dark:text-yellow-400 rounded-xl flex items-center justify-center mb-5 border border-red-200 dark:border-yellow-400/30">
          <Lock className="w-5 h-5" />
        </div>

        <div className="space-y-1 mb-6">
          <span className="text-[11px] font-mono font-bold tracking-wider text-red-600 dark:text-yellow-400 uppercase">
            Podcast Examination System
          </span>
          <h1 className="text-2xl font-bold text-[#141210] dark:text-white tracking-tight">Admin & Teacher Sign In</h1>
          <p className="text-xs text-stone-500 dark:text-zinc-400">
            Enter your teacher passkey to manage examinations, download student PDF reports, and review proctoring logs.
          </p>
        </div>

        {error && (
          <div className="p-3 mb-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-500/40 text-red-700 dark:text-red-300 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-zinc-300 uppercase mb-1.5">
              Admin Secret Key
            </label>
            <input
              type="password"
              placeholder="Enter admin secret key"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              className="w-full px-4 py-3 bg-[#FAF8F5] dark:bg-zinc-900 border border-[#D4CEC3] dark:border-zinc-700 rounded-xl text-[#141210] dark:text-white text-sm placeholder-stone-400 dark:placeholder-zinc-500 focus:outline-none focus:bg-white dark:focus:bg-zinc-900 focus:border-red-600 dark:focus:border-yellow-400 transition"
              required
              autoFocus
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-red-600 hover:bg-red-700 text-white dark:bg-yellow-400 dark:hover:bg-yellow-300 dark:text-black rounded-xl font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Verifying Access...</span>
              </>
            ) : (
              <>
                <span>Enter Admin Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-[#D4CEC3] dark:border-zinc-800 flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
          <Link href="/" className="hover:text-red-600 dark:hover:text-yellow-400 transition font-medium">
            &larr; Back to Student Portal
          </Link>
          <span className="text-[11px] text-stone-400 dark:text-zinc-500">Authorized Personnel Only</span>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF8F5] dark:bg-[#09090B] flex items-center justify-center text-stone-800 dark:text-zinc-200">Loading...</div>}>
      <AdminLoginForm />
    </Suspense>
  );
}
