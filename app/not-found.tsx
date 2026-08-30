import Link from "next/link";
import { FileQuestion, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 text-white">
      {/* Background Glow Effect */}
      <div className="pointer-events-none absolute h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

      <div className="relative z-10 max-w-md text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-blue-500/30 bg-blue-500/10 text-blue-400 shadow-[0_0_30px_rgba(37,99,235,0.3)] backdrop-blur-xl">
          <FileQuestion size={40} />
        </div>

        <h1 className="text-7xl font-extrabold tracking-tight text-white">404</h1>
        <h2 className="mt-4 text-2xl font-bold text-white">Page Not Found</h2>
        <p className="mt-2 text-sm text-slate-400">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>

        <div className="mt-8 flex items-center justify-center">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 rounded-full bg-blue-600 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(37,99,235,0.5)] transition-all hover:bg-blue-700 hover:shadow-[0_0_35px_rgba(37,99,235,0.8)]"
          >
            <Home size={16} /> Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}