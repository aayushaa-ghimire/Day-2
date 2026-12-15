"use client";

import { fetchTodoById } from "@/services/todoService";
import { useQuery } from "@tanstack/react-query";

export const todoKeys = {
  all: ["todos"] as const,
  detail: (id: number) => [...todoKeys.all, "detail", id] as const,
};

export function useTodo(id: number) {
  return useQuery({
    queryKey: todoKeys.detail(id),
    queryFn: () => fetchTodoById(id),
  });
}
