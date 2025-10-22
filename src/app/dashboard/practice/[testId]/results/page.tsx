
'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { demoTest1Data } from '@/lib/demo-tests/demo-test-1-data';
import type { DemoTest, DemoQuestion, DemoTestPart } from '@/lib/demo-tests/types';
import { DemoTestResults } from '@/components/demo-test-results';
import { Loader2 } from 'lucide-react';

// Helper function to get the correct answer for a given question ID
const getCorrectAnswer = (test: DemoTest, questionId: string): string | string[] | undefined => {
  for (const part of test.parts) {
    const question = part.questions.find(q => q.id === questionId);
    if (question) {
      return question.answer;
    }
  }
  return undefined;
};


const getTotalQuestions = (test: DemoTest): number => {
    return test.parts.reduce((total, part) => total + part.questions.length, 0);
}

export default function DemoTestResultsPage() {
  const router = useRouter();
  const params = useParams();
  const testId = params.testId as string;
  const [results, setResults] = useState<{
    score: number;
    userAnswers: Record<string, any>;
    timeTaken: number;
    testData: DemoTest | null,
    totalQuestions: number;
  } | null>(null);

  useEffect(() => {
    const resultsData = sessionStorage.getItem('demoTestResults');
    if (!resultsData) {
      // If no results in storage, redirect back to practice page
      router.push('/dashboard/practice');
      return;
    }

    const { answers, timeTaken, testId: storedTestId } = JSON.parse(resultsData);
    
    // Ensure we are showing results for the correct test
    if (storedTestId !== testId) {
        router.push('/dashboard/practice');
        return;
    }

    const testData = demoTest1Data; // Assuming only demo-1 for now
    let correctAnswers = 0;
    const allQuestions = testData.parts.flatMap(p => p.questions);

    allQuestions.forEach(q => {
      const userAnswer = answers[q.id];
      const correctAnswer = q.answer;

      if (Array.isArray(correctAnswer)) { // For Matching or Fill-in-the-blanks
        if (typeof userAnswer === 'object' && userAnswer !== null) {
            const userAnswersArray = Object.values(userAnswer).map(u => String(u).trim().toLowerCase());
            const correctAnswersArray = correctAnswer.map(c => String(c).trim().toLowerCase());
            
            // For this simple scoring, we can just check if arrays are equal.
            // A more complex scorer could give partial credit.
            if (JSON.stringify(userAnswersArray) === JSON.stringify(correctAnswersArray)) {
                 correctAnswers++;
            }
        }
      } else if (
        typeof userAnswer === 'string' &&
        userAnswer.trim().toLowerCase() === String(correctAnswer).trim().toLowerCase()
      ) {
        correctAnswers++;
      }
    });
    
    const totalQuestions = allQuestions.length;
    const finalScore = totalQuestions > 0 ? (correctAnswers / totalQuestions) * 100 : 0;
    
    setResults({
      score: finalScore,
      userAnswers: answers,
      timeTaken,
      testData,
      totalQuestions,
    });
    
    // Optional: Clear storage after reading
    // sessionStorage.removeItem('demoTestResults');

  }, [router, testId]);

  const handleStartNewTest = () => {
    sessionStorage.removeItem('demoTestResults');
    router.push('/dashboard');
  }

  const handleTryAgain = () => {
    sessionStorage.removeItem('demoTestResults');
    router.push(`/dashboard/practice/${testId}`);
  }


  if (!results || !results.testData) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="ml-4">Calculating results...</p>
      </div>
    );
  }

  return (
    <DemoTestResults
      testData={results.testData}
      userAnswers={results.userAnswers}
      score={results.score}
      timeTaken={results.timeTaken}
      onStartNewTest={handleStartNewTest}
      onTryAgain={handleTryAgain}
    />
  );
}
