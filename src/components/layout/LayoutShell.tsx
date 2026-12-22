'use client';

import { usePathname } from 'next/navigation';

type LayoutShellProps = {
  header: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
};

export default function LayoutShell({
  header,
  footer,
  children,
}: LayoutShellProps) {
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  return (
    <>
      {!isHomePage && header}
      <main className="flex-1">{children}</main>
      {!isHomePage && footer}
    </>
  );
}
