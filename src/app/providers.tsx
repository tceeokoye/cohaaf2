"use client";

import { Toaster } from "sonner"; // latest package
import ClientProvider from "@/components/store/client-provider";
import { TooltipProvider } from "@/components/ui/tooltip";


export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ClientProvider>
      <TooltipProvider>
        <Toaster richColors position="top-right" duration={2000} />
        {children}
      </TooltipProvider>
    </ClientProvider>
  );
}
