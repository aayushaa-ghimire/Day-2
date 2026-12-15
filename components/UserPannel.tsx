"use client";

import { useUser } from "@/context/UserContext";
import { useTodo } from "@/hooks/useTodo";
import { useState } from "react";

export function UserPanel() {
  const { user, setUser } = useUser();
  const [todoId, setTodoId] = useState(1);

  const { data, isPending, isError, error, refetch, isFetching } = useTodo(todoId);

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Client State (Context API)
        </p>
        <p className="mt-1 text-lg font-semibold text-slate-900">
          {user ? `${user.name} (${user.role})` : "Guest (Not signed in)"}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setUser({ name: "Aayusha", role: "Developer" })}
          className="rounded-xl bg-blue-200 px-4 py-2 text-sm font-medium text-black hover:bg-blue-300"
        >
          Sign In
        </button>

        <button
          type="button"
          onClick={() => setUser(null)}
          className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Sign Out
        </button>
      </div>

      <div className="border-t border-slate-200 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Server State (TanStack Query) {isFetching ? " Syncing..." : ""}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTodoId((prev) => Math.max(1, prev - 1))}
              disabled={todoId === 1}
              className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              Prev
            </button>
            <span className="text-xs font-medium text-slate-600">#{todoId}</span>
            <button
              type="button"
              onClick={() => setTodoId((prev) => prev + 1)}
              className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Next
            </button>
            <button
              type="button"
              onClick={() => refetch()}
              className="rounded-lg border border-slate-300 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Refetch
            </button>
          </div>
        </div>

        {isPending && (
          <p className="mt-2 text-sm text-slate-500">Loading todo #{todoId}...</p>
        )}

        {isError && (
          <p className="mt-2 text-sm text-red-600">
            Error: {error instanceof Error ? error.message : "Something went wrong"}
          </p>
        )}

        {data && (
          <div className="mt-2 rounded-xl bg-slate-50 p-3 text-sm text-slate-800">
            <p className="font-medium">{data.title}</p>
            <p className="mt-1 text-xs text-slate-500">
              Item #{data.id}  {data.completed ? "Completed" : "Pending"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
