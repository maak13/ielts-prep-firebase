'use client';

import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import type { Test, UserAnswers } from '@/lib/types';
import { handleGenerateTest } from '@/app/actions';
import { TestGenerationForm } from '@/components/test-generation-form';
import { TestArea } from '@/components/test-area';
import { TestResults } from '@/components/test-results';
import { Header } from '@/components/header';
import { Loader2 } from 'lucide-react';
import type { z } from 'zod';
import type { formSchema } from '@/components/test-generation-form';
import { useAuth, useFirebase } from '@/firebase';
import { signOut } from 'firebase/auth';
import { Button } from '@/components/ui/button';

type View = 'form' | 'loading' | 'test' | 'results';

export default function DashboardPage() {
  const [view, setView] = useState<View>('form');
  const [testData, setTestData] = useState<Test | null>(null);
  const [userAnswers, setUserAnswers] = useState<UserAnswers>({});
  const [score, setScore] = useState<number>(0);
  const [timeTaken, setTimeTaken] = useState<number>(0);

  const { toast } = useToast();
  const { user, isUserLoading } = useFirebase();
  const auth = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const onGenerateTest = async (values: z.infer<typeof formSchema>) => {
    setView('loading');
    const result = await handleGenerateTest(values);

    if (result.success && result.data) {
      setTestData(result.data);
      setUserAnswers({});
      setView('test');
    } else {
      toast({
        variant: 'destructive',
        title: 'Error generating test',
        description: result.error || 'An unknown error occurred. Please try again.',
      });
      setView('form');
    }
  };

  const onSubmitTest = useCallback(
    (answers: UserAnswers, time: number) => {
      if (!testData) return;

      setView('loading');

      let correctAnswers = 0;
      testData.questions.forEach((q, index) => {
        const correctAnswer = q.answer;
        const userAnswer = answers[index];

        if (
          typeof correctAnswer === 'string' &&
          typeof userAnswer === 'string' &&
          correctAnswer.trim().toLowerCase() === userAnswer.trim().toLowerCase()
        ) {
          correctAnswers++;
        }
      });
      
      const totalQuestions = testData.questions.length;
      const finalScore = totalQuestions > 0 ? (correctAnswers / totalQuestions) * 100 : 0;

      setUserAnswers(answers);
      setScore(finalScore);
      setTimeTaken(time);

      setTimeout(() => setView('results'), 500); // Simulate processing
    },
    [testData]
  );
  
  const onStartNewTest = () => {
    setView('form');
    setTestData(null);
    setUserAnswers({});
    setScore(0);
    setTimeTaken(0);
  };

  const handleSignOut = async () => {
    if (auth) {
      await signOut(auth);
      router.push('/');
    }
  };
  
  if (isUserLoading || !user) {
    return (
      <div className="flex flex-col min-h-screen bg-secondary justify-center items-center">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
        <p className="mt-4 text-lg text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-secondary">
      <Header>
        <Button variant="outline" onClick={handleSignOut}>Sign Out</Button>
      </Header>
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          {view === 'form' && <TestGenerationForm onGenerate={onGenerateTest} />}
          {view === 'loading' && (
            <div className="flex flex-col items-center justify-center text-center h-96">
              <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
              <p className="text-lg text-muted-foreground font-semibold">Generating your test...</p>
              <p className="text-sm text-muted-foreground">This may take a moment.</p>
            </div>
          )}
          {view === 'test' && testData && (
            <TestArea testData={testData} onSubmit={onSubmitTest} />
          )}
          {view === 'results' && testData && (
            <TestResults
              testData={testData}
              userAnswers={userAnswers}
              score={score}
              timeTaken={timeTaken}
              onStartNewTest={onStartNewTest}
            />
          )}
        </div>
      </main>
      <footer className="py-4 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} IELTSPrepAI. All rights reserved.</p>
      </footer>
    </div>
  );
}
