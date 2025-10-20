import { IeltsPrepAiLogo } from './icons';
import Link from 'next/link';
import type { ReactNode } from 'react';

export function Header({ children }: { children?: ReactNode }) {
  return (
    <header className="border-b bg-background">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center">
          <Link href="/" className="flex items-center gap-2">
            <IeltsPrepAiLogo className="h-8 w-8 text-primary" />
            <span className="font-headline text-2xl font-bold text-foreground tracking-tight">
              IELTSPrepAI
            </span>
          </Link>
          <div className="ml-auto">
            {children}
          </div>
        </div>
      </div>
    </header>
  );
}
