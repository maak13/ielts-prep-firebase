'use client';

import type { Test, UserAnswers } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CheckCircle2, XCircle, Clock, Target, MessageSquareQuote } from 'lucide-react';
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

export function TestResults({
  testData,
  userAnswers,
  score,
  timeTaken,
  onStartNewTest,
}: TestResultsProps) {
  const isCorrect = (index: number) => {
    const correctAnswer = testData.questions[index].answer.trim().toLowerCase();
    const userAnswer = userAnswers[index]?.trim().toLowerCase();
    return correctAnswer === userAnswer;
  };
  
  const scoreColor = score >= 80 ? 'bg-green-500' : score >= 50 ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <div className="space-y-8">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Test Results</CardTitle>
          <CardDescription>Here's how you performed on the test.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className='text-center'>
                <p className="text-muted-foreground">Your Score</p>
                <p className="text-7xl font-bold" style={{color: `hsl(var(--${score >= 80 ? 'accent' : 'destructive'}))`}}>{Math.round(score)}%</p>
            </div>
          <Progress value={score} className="w-full h-4 [&>*]:bg-accent" />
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
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger className="text-lg hover:no-underline">
                  <div className="flex items-center gap-4">
                    {isCorrect(index) ? (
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
                    <p className={`p-2 rounded-md ${isCorrect(index) ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {userAnswers[index] || <span className="italic">No answer provided</span>}
                    </p>
                  </div>
                   <div className="space-y-1">
                    <p className="font-semibold">Correct Answer:</p>
                    <p className="p-2 rounded-md bg-blue-100 text-blue-800">{q.answer}</p>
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
