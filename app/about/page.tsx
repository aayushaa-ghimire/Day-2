import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900">
      <div className="mx-auto max-w-2xl space-y-6 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold tracking-tight">About Page</h1>
        <p>This is the Home Page</p>
        
        <Link
          href="/"
          className="inline-block rounded-xl border bg-blue-200 border-slate-300 px-4 py-2.5 text-sm font-medium text-black hover:bg-slate-100 "
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
