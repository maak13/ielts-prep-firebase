
'use client';

import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import type { Test, UserAnswers } from '@/lib/types';
import { handleGetPassage, handleGenerateQuestions } from '@/app/actions';
import { TestGenerationForm } from '@/components/test-generation-form';
import { TestArea } from '@/components/test-area';
import { TestResults } from '@/components/test-results';
import { Loader2 } from 'lucide-react';
import type { z } from 'zod';
import type { formSchema } from '@/components/test-generation-form';
import { useFirebase } from '@/firebase';
import { useDashboard } from './dashboard-context';

export default function DashboardPage() {
  const { view, setView } = useDashboard();
  const [testData, setTestData] = useState<Test | null>(null);
  const [userAnswers, setUserAnswers] = useState<UserAnswers>({});
  const [score, setScore] = useState<number>(0);
  const [timeTaken, setTimeTaken] = useState<number>(0);
  const [isLoadingPassage, setIsLoadingPassage] = useState(false);

  const { toast } = useToast();
  const { user, isUserLoading } = useFirebase();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);
  
  // Reset to form view when component unmounts or user navigates away
  useEffect(() => {
    return () => {
      setView('form');
    }
  }, [setView]);


  const onGenerateTest = async (values: z.infer<typeof formSchema>) => {
    setIsLoadingPassage(true);
    setView('loading');

    const passageResult = await handleGetPassage(values);

    if (passageResult.success && passageResult.passage) {
      const initialTestData: Test = {
        passage: passageResult.passage,
        questions: [],
        timeLimit: values.timeLimit,
      };
      setTestData(initialTestData);
      setUserAnswers({});
      setView('test');
      setIsLoadingPassage(false);

      // Now generate questions in the background
      const questionsResult = await handleGenerateQuestions(values, passageResult.passage);
      
      if (questionsResult.success && questionsResult.data) {
        setTestData(prevData => ({ ...prevData!, ...questionsResult.data }));
      } else {
        toast({
          variant: 'destructive',
          title: 'Error generating questions',
          description: questionsResult.error || 'An unknown error occurred while generating questions.',
        });
        // Optional: switch back to form or show an error state in test area
        setView('form');
      }

    } else {
      toast({
        variant: 'destructive',
        title: 'Error fetching content',
        description: passageResult.error || 'An unknown error occurred. Please try again.',
      });
      setView('form');
      setIsLoadingPassage(false);
    }
  };

  const onSubmitTest = useCallback(
    (answers: UserAnswers, time: number) => {
      if (!testData || testData.questions.length === 0) return;

      setView('loading');

      let correctAnswers = 0;
      testData.questions.forEach((q, index) => {
        const correctAnswer = q.answer;
        const userAnswer = answers[index];

        if (Array.isArray(correctAnswer)) {
            if (typeof userAnswer === 'object' && userAnswer !== null) {
                const userAnswersArray = Object.values(userAnswer).map(u => u.trim().toLowerCase());
                if(correctAnswer.every((ans, i) => ans.trim().toLowerCase() === userAnswersArray[i])) {
                    correctAnswers++;
                }
            }
        } else if (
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
    [testData, setView]
  );
  
  const onStartNewTest = () => {
    setView('form');
    setTestData(null);
    setUserAnswers({});
    setScore(0);
    setTimeTaken(0);
  };
  
  if (isUserLoading || !user) {
    return (
      <div className="flex flex-col min-h-screen bg-secondary justify-center items-center">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
        <p className="mt-4 text-lg text-muted-foreground">Loading...</p>
      </div>
    );
  }

  const renderContent = () => {
      switch (view) {
        case 'form':
          return <TestGenerationForm onGenerate={onGenerateTest} />;
        case 'loading':
            return (
                <div className="flex flex-col items-center justify-center text-center h-96">
                <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
                <p className="text-lg text-muted-foreground font-semibold">
                    {isLoadingPassage ? 'Fetching and preparing your reading passage...' : 'Generating your test...'}
                </p>
                <p className="text-sm text-muted-foreground">This may take a moment.</p>
                </div>
            );
        case 'test':
          return testData && <TestArea testData={testData} onSubmit={onSubmitTest} />;
        case 'results':
            return testData && (
                <TestResults
                testData={testData}
                userAnswers={userAnswers}
                score={score}
                timeTaken={timeTaken}
                onStartNewTest={onStartNewTest}
                />
            );
        default:
            return <TestGenerationForm onGenerate={onGenerateTest} />;
      }
  }

  return (
    <div className={`flex flex-col min-h-screen ${view === 'test' ? 'bg-background' : 'bg-secondary'}`}>
      <main className={`flex-grow container mx-auto px-4 ${view === 'test' ? 'py-4 md:py-8' : 'py-8 md:py-12'}`}>
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
      {view !== 'test' && (
        <footer className="py-4 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} IELTSPrepAI. All rights reserved.</p>
        </footer>
      )}
    </div>
  );
}
