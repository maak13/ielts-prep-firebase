'use client';

import { ReactNode } from 'react';

export function Body({ children }: { children: ReactNode }) {
  return (
    <body className="font-body antialiased h-full" suppressHydrationWarning>
      {children}
    </body>
  );
}
