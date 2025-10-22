
'use client';

import type { DemoTest, DemoQuestion } from '@/lib/demo-tests/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CheckCircle2, XCircle, Clock, Target, MessageSquareQuote } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

type DemoTestResultsProps = {
  testData: DemoTest;
  userAnswers: Record<string, any>;
  score: number;
  timeTaken: number;
  onStartNewTest: () => void;
  onTryAgain: () => void;
};

const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}m ${secs}s`;
};

const calculateBandScore = (percentage: number): number => {
  const score = percentage / 100;
  if (score >= 0.97) return 9.0;
  if (score >= 0.93) return 8.5;
  if (score >= 0.88) return 8.0;
  if (score >= 0.82) return 7.5;
  if (score >= 0.75) return 7.0;
  if (score >= 0.67) return 6.5;
  if (score >= 0.58) return 6.0;
  if (score >= 0.48) return 5.5;
  if (score >= 0.38) return 5.0;
  if (score >= 0.32) return 4.5;
  if (score >= 0.25) return 4.0;
  if (score >= 0.18) return 3.5;
  if (score >= 0.12) return 3.0;
  if (score >= 0.08) return 2.5;
  return score > 0 ? 2.0 : 1.0;
};

const QuestionResult = ({ q, userAnswer }: { q: DemoQuestion, userAnswer: any }) => {
  const normalize = (val: any) => String(val ?? '').trim().toLowerCase();
  
  const getUserAnswerDisplay = (answer: any) => {
    if (typeof answer === 'undefined' || answer === null || Object.keys(answer).length === 0) {
      return <span className="italic">No answer provided</span>;
    }
    if (typeof answer === 'object') {
      return Object.values(answer).filter(Boolean).join(', ') || <span className="italic">No answer provided</span>;
    }
    return String(answer);
  };

  const isCorrect = (q: DemoQuestion, userAnswer: any): boolean => {
    const correctAnswer = q.answer;
    if (Array.isArray(correctAnswer)) {
      if (typeof userAnswer !== 'object' || userAnswer === null) return false;
      const userAnswersArray = Object.values(userAnswer).map(normalize);
      const correctAnswersArray = correctAnswer.map(normalize);
      return JSON.stringify(userAnswersArray.sort()) === JSON.stringify(correctAnswersArray.sort());
    }
    return normalize(userAnswer) === normalize(correctAnswer);
  };
  
  const correct = isCorrect(q, userAnswer);
  const correctAnswerDisplay = Array.isArray(q.answer) ? q.answer.join(', ') : q.answer;

  return (
    <AccordionItem value={q.id}>
      <AccordionTrigger className="text-lg hover:no-underline">
        <div className="flex items-center gap-4">
          {correct ? (
            <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0" />
          ) : (
            <XCircle className="h-6 w-6 text-destructive flex-shrink-0" />
          )}
          <span className="text-left flex-1">{q.prompt}</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="space-y-4 pt-2 pl-14">
        <div className="space-y-1">
          <p className="font-semibold">Your Answer:</p>
          <p className={`p-2 rounded-md ${correct ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {getUserAnswerDisplay(userAnswer)}
          </p>
        </div>
          <div className="space-y-1">
          <p className="font-semibold">Correct Answer:</p>
          <p className="p-2 rounded-md bg-blue-100 text-blue-800">{correctAnswerDisplay}</p>
        </div>
        <div className="space-y-1">
          <p className="font-semibold flex items-center gap-2"><MessageSquareQuote className="h-5 w-5"/>Rationale:</p>
          <p className="p-2 rounded-md bg-muted text-muted-foreground italic">"{q.rationale}"</p>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};


export function DemoTestResults({
  testData,
  userAnswers,
  score,
  timeTaken,
  onStartNewTest,
  onTryAgain,
}: DemoTestResultsProps) {
  const scoreColor = score >= 75 ? 'text-green-500' : score >= 50 ? 'text-yellow-500' : 'text-destructive';
  const bandScore = calculateBandScore(score);
  const allQuestions = testData.parts.flatMap(p => p.questions);

  return (
     <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="space-y-8 max-w-4xl mx-auto">
        <Card className="shadow-lg">
            <CardHeader>
            <CardTitle className="font-headline text-3xl">Demo Test Results</CardTitle>
            <CardDescription>Here's how you performed on {testData.title}.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-6 items-center">
                <div className='text-center border-r pr-6'>
                    <p className="text-muted-foreground">Your Score</p>
                    <p className={`text-7xl font-bold ${scoreColor}`}>{Math.round(score)}%</p>
                </div>
                <div className='text-center'>
                    <p className="text-muted-foreground">Estimated Band Score</p>
                    <p className={`text-7xl font-bold ${scoreColor}`}>{bandScore.toFixed(1)}</p>
                </div>
            </div>
            <Progress value={score} className="h-3" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
                <Card className="p-4">
                <div className="flex items-center justify-center gap-2">
                    <Clock className="h-6 w-6 text-primary" />
                    <p className="text-lg font-semibold">Time Taken</p>
                </div>
                <p className="text-2xl font-bold">{formatTime(timeTaken)}</p>
                </Card>
                <Card className="p-4">
                <div className="flex items-center justify-center gap-2">
                    <Target className="h-6 w-6 text-primary" />
                    <p className="text-lg font-semibold">Total Questions</p>
                </div>
                <p className="text-2xl font-bold">{allQuestions.length}</p>
                </Card>
            </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
            <CardTitle>Question Breakdown</CardTitle>
            <CardDescription>Review each question to understand your performance.</CardDescription>
            </CardHeader>
            <CardContent>
            <Accordion type="single" collapsible className="w-full">
                {allQuestions.map((q) => (
                    <QuestionResult key={q.id} q={q} userAnswer={userAnswers[q.id]} />
                ))}
            </Accordion>
            </CardContent>
        </Card>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button onClick={onTryAgain} size="lg" variant="outline" className="text-lg">
                Try Again
            </Button>
            <Button onClick={onStartNewTest} size="lg" className="text-lg">
                Create a New Test
            </Button>
        </div>
        </div>
    </div>
  );
}

