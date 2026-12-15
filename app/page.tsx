import { UserPanel } from "@/components/UserPannel";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900">
      <div className="mx-auto max-w-2xl space-y-6 rounded-2xl border  bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold tracking-tight">Home Page</h1>
       <UserPanel/>
        <Link
          href="/about"
          className="inline-block rounded-xl bg-blue-200 px-4 py-2.5 text-sm font-medium text-black hover:bg-blue-300"
        >
          Go to About Page
        </Link>
      </div>
    </main>
  );
}
