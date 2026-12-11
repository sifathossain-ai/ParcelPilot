'use client';

import React, { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { getStoredUser } from '@/lib/auth';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const token =
      typeof window !== 'undefined'
        ? localStorage.getItem('parcelpilot_token')
        : null;
    const user = getStoredUser();

    if (!token && !user) {
      const next = pathname ? `?next=${encodeURIComponent(pathname)}` : '';
      router.replace(`/login${next}`);
      return;
    }

    const timer = window.setTimeout(() => {
      setAuthorized(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [pathname, router]);

  if (!authorized) {
    return (
      <div className="min-h-screen bg-[#f8f9ff] flex items-center justify-center px-4">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full border-4 border-[#00d166]/30 border-t-[#006d32] animate-spin" />
          <p className="text-[13px] font-medium text-[#565e74]">
            Verifying merchant session...
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
