'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Compass } from 'lucide-react';

export function PlanStickyButton() {
  const pathname = usePathname();
  if (pathname === '/plan') return null;

  return (
    <Link href="/plan" className="plan-sticky">
      <Compass size={18} aria-hidden="true" />
      Plan your trip
    </Link>
  );
}
