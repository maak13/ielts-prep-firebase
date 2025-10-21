'use client';

import type { Test, UserAnswers, Question } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CheckCircle2, XCircle, Clock, Target, MessageSquareQuote, Award } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

type TestResultsProps = {
  testData: Test;
  userAnswers: UserAnswers;
  score: number;
  timeTaken: number;
  onStartNewTest: () => void;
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

const QuestionResult = ({ q, index, userAnswers }: { q: Question, index: number, userAnswers: UserAnswers }) => {
  const normalize = (val: string | undefined) => val?.trim().toLowerCase() ?? '';
  
  const getUserAnswerDisplay = (answer: any) => {
    if (typeof answer === 'undefined' || answer === null) {
      return <span className="italic">No answer provided</span>;
    }
    if (typeof answer === 'object') {
      return Object.values(answer).join(', ');
    }
    return String(answer);
  };

  const isCorrect = (q: Question, userAnswer: any): boolean => {
    if (Array.isArray(q.answer)) {
      if (typeof userAnswer !== 'object' || userAnswer === null) return false;
      const userAnswersArray = Object.values(userAnswer).map(normalize);
      return q.answer.every((ans, i) => normalize(ans) === userAnswersArray[i]);
    }
    if (typeof userAnswer === 'object' && userAnswer !== null) return false;
    return normalize(q.answer) === normalize(userAnswer);
  };
  
  const userAnswer = userAnswers[index];
  const correct = isCorrect(q, userAnswer);
  const correctAnswerDisplay = Array.isArray(q.answer) ? q.answer.join(', ') : q.answer;

  return (
    <AccordionItem value={`item-${index}`} key={index}>
      <AccordionTrigger className="text-lg hover:no-underline">
        <div className="flex items-center gap-4">
          {correct ? (
            <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0" />
          ) : (
            <XCircle className="h-6 w-6 text-destructive flex-shrink-0" />
          )}
          <span className="text-left flex-1">{`Question ${index + 1}: ${q.question}`}</span>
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
        <div className="space-y-1">
          <p className="font-semibold">Citation from text:</p>
          <p className="p-2 rounded-md bg-gray-100 text-gray-600 text-sm">...{q.citation}...</p>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};


export function TestResults({
  testData,
  userAnswers,
  score,
  timeTaken,
  onStartNewTest,
}: TestResultsProps) {
  const scoreColor = score >= 75 ? 'text-green-500' : score >= 50 ? 'text-yellow-500' : 'text-destructive';
  const bandScore = calculateBandScore(score);

  return (
    <div className="space-y-8">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Test Results</CardTitle>
          <CardDescription>Here's how you performed on the test.</CardDescription>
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
          <Progress value={score} className={`h-3 [&>*]:bg-${scoreColor.replace('text-', '')}`} />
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
              <p className="text-2xl font-bold">{testData.questions.length}</p>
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
            {testData.questions.map((q, index) => (
              <QuestionResult key={index} q={q} index={index} userAnswers={userAnswers} />
            ))}
          </Accordion>
        </CardContent>
      </Card>
      
      <Button onClick={onStartNewTest} size="lg" className="w-full text-lg">
        Start a New Test
      </Button>
    </div>
  );
}
