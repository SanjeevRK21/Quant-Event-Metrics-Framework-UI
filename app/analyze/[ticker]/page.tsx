import { Suspense } from "react";
import AnalyzeClient from "./AnalyzeClient";

export default function Page({ params }: { params: Promise<{ ticker: string }> }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex flex-col items-center justify-center gap-4">
          <div className="w-10 h-10 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
          <p className="text-zinc-400 text-sm">Loading…</p>
        </div>
      }
    >
      <AnalyzeClient params={params} />
    </Suspense>
  );
}
