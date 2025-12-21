"use client";

import { usePathname } from "next/navigation";

export default function ClientRootWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname?.includes("/admin/login");

  // If login page, render children only
  if (isLogin) {
    return <>{children}</>;
  }

  // Otherwise, wrap in some client-specific wrapper (optional)
  return <div className="min-h-screen w-full overflow-x-hidden ">{children}</div>;
}
