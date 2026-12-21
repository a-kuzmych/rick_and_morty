"use client";

import { usePathname } from "next/navigation";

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
  const hideHeader = pathname === "/" || pathname.startsWith("/characters");
  const hideFooter = pathname === "/";

  return (
    <>
      {!hideHeader && header}
      <main className="flex-1">{children}</main>
      {!hideFooter && footer}
    </>
  );
}
