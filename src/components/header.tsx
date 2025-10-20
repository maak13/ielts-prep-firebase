import { IeltsPrepAiLogo } from './icons';

export function Header() {
  return (
    <header className="border-b bg-card">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center">
          <div className="flex items-center gap-2">
            <IeltsPrepAiLogo className="h-8 w-8 text-primary" />
            <span className="font-headline text-2xl font-bold text-primary-foreground tracking-tight">
              IELTSPrepAI
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
