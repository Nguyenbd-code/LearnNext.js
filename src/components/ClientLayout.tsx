// src/components/ClientLayout.tsx
'use client';

import TopMenu from './TopMenu';
import BottomMenu from './BottomMenu';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TopMenu />
      <main className="flex-grow-1">{children}</main>
      <BottomMenu />
    </>
  );
}