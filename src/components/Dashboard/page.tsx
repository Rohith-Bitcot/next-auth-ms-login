"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-900 text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-indigo-950 text-white p-4 overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      />

      <div className="bg-white/10 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-white/20 max-w-md w-full text-center space-y-8 relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="relative mx-auto w-24 h-24">
          <div className="absolute inset-0 bg-indigo-500/20 rounded-full animate-ping" />
          <div className="absolute inset-0 flex items-center justify-center bg-indigo-600 rounded-full shadow-lg border-2 border-white/20">
            <svg
              className="w-12 h-12 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-linear-to-r from-white to-indigo-200">
            Login Success
          </h1>
          <p className="text-slate-300 text-sm font-medium">
            Welcome back,{" "}
            <span className="text-indigo-300">
              {session.user?.name || session.user?.email}
            </span>
            !
          </p>
        </div>

        <div className="bg-slate-900/40 rounded-2xl p-6 border border-white/10 backdrop-blur-sm space-y-4">
          <div className="text-left space-y-1">
            <p className="text-slate-500 text-[10px] uppercase tracking-wider font-bold">
              User Information
            </p>
            <p className="text-slate-200 text-sm truncate">
              {session.user?.email}
            </p>
          </div>

          <button
            onClick={async () => {
              // 1. Sign out locally from NextAuth
              await signOut({ redirect: false });

              // 2. Redirect to Microsoft's federated logout endpoint
              const tenantId = session.tenantId || "common";
              const baseUrl = window.location.origin;
              const logoutUrl = `https://login.microsoftonline.com/${tenantId}/oauth2/v2.0/logout?post_logout_redirect_uri=${encodeURIComponent(
                baseUrl + "/login"
              )}`;

              window.location.href = logoutUrl;
            }}
            className="w-full py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-200 rounded-xl font-semibold shadow-xl active:scale-[0.98] flex items-center justify-center gap-2 group"
          >
            <svg
              className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            Sign Out
          </button>
        </div>
      </div>

      <p className="absolute bottom-8 text-slate-500 text-xs font-medium uppercase tracking-widest pointer-events-none opacity-50">
        Authenticated Session
      </p>
    </div>
  );
}
