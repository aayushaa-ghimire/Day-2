"use client";

import { UseContextProvider } from "@/context/UserContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useState, type ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,   //60 sec samma same data use without hitting API again
            refetchOnWindowFocus: false,  //everytime page bata out huda refresh hudaina
          },
        },
      })
  );

  return (
      //Shares the queryClient cache with every component inside it
      <QueryClientProvider client={queryClient}> 
      <UseContextProvider>{children}</UseContextProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
