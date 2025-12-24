"use client";

import { useRouter } from "next/navigation";

export default function ErrorContent({ error }: { error: string }) {
  const router = useRouter();

  const handleRetry = () => {
    router.replace("/login");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-indigo-950 text-white p-4">
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-2xl border border-white/20 max-w-md w-full text-center space-y-6 animate-in fade-in zoom-in duration-500">
        <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto border border-red-500/30">
          <svg
            className="w-8 h-8 text-red-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </div>
        <h1 className="text-2xl font-bold tracking-tight">Login Failed</h1>
        <p className="text-slate-300 text-sm leading-relaxed">
          {error}. Please try again or contact support if the problem persists.
        </p>
        <button
          onClick={handleRetry}
          className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 transition-all duration-200 rounded-xl font-semibold shadow-lg shadow-indigo-500/25 active:scale-[0.98]"
        >
          Retry Login
        </button>
      </div>
    </div>
  );
}
