import Link from "next/link";
import { VolforceCalculator } from "@/modules/sdvx/volforce";

export default function VolforcePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10 text-slate-900 sm:py-14">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/"
          className="text-sm font-medium text-cyan-800 hover:underline"
        >
          ← ツール一覧
        </Link>
        <header className="mt-6">
          <p className="text-sm font-medium text-slate-600">SOUND VOLTEX ∇</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">単曲VF計算</h1>
        </header>
        <VolforceCalculator />
      </div>
    </main>
  );
}
