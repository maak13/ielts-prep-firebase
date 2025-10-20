'use client';

import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import type { Test, UserAnswers } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { Timer } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

type TestAreaProps = {
  testData: Test;
  onSubmit: (answers: UserAnswers, timeTaken: number) => void;
};

function McqOptions({ question, field, index }: { question: string, field: any, index: number }) {
  const parts = question.split('\n').filter(p => p.trim() !== '');
  const qText = parts[0];
  const options = parts.slice(1);

  return (
    <div>
      <p className="mb-4 text-base">{qText}</p>
      <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col gap-2">
        {options.map(option => {
          const value = option.split(')')[0];
          return (
            <FormItem key={option} className="flex items-center space-x-2">
              <RadioGroupItem value={value} id={`q${index}-${value}`} />
              <Label htmlFor={`q${index}-${value}`}>{option}</Label>
            </FormItem>
          );
        })}
      </RadioGroup>
    </div>
  );
}

export function TestArea({ testData, onSubmit }: TestAreaProps) {
  const form = useForm();
  const [time, setTime] = useState(testData.timeLimit * 60);
  const startTime = useRef(Date.now());
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prevTime => {
        if (prevTime <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleSubmit = form.handleSubmit((data) => {
    const endTime = Date.now();
    const timeTakenInSeconds = Math.floor((endTime - startTime.current) / 1000);
    onSubmit(data, timeTakenInSeconds);
  });

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit} className="flex flex-col h-[calc(100vh-140px)]">
        <div className="flex justify-between items-center mb-6 flex-shrink-0">
            <div className="flex items-center gap-4">
              <h1 className="font-headline text-3xl">IELTS Practice Test</h1>
              <Badge variant="outline">{testData.questions.length} Questions</Badge>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 p-2 rounded-lg bg-secondary">
                <Timer className="h-6 w-6 text-primary" />
                <span className="text-xl font-semibold font-mono tabular-nums">{formatTime(time)}</span>
              </div>
              <Button type="submit" size="lg">
                Submit Test
              </Button>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-grow min-h-0">
            {/* Left Column: Reading Passage */}
            <div className="flex flex-col min-h-0">
              <h2 className="text-2xl font-semibold font-headline mb-4 flex-shrink-0">Reading Passage</h2>
              <Card className="flex-grow flex flex-col">
                <ScrollArea className="h-full w-full">
                  <CardContent className="p-6">
                    <p className="whitespace-pre-wrap text-base leading-relaxed">
                      {testData.passage}
                    </p>
                  </CardContent>
                </ScrollArea>
              </Card>
            </div>

            {/* Right Column: Questions */}
            <div className="flex flex-col min-h-0">
              <h2 className="text-2xl font-semibold font-headline mb-4 flex-shrink-0">Questions</h2>
              <ScrollArea className="h-full w-full pr-4">
                <div className="space-y-6">
                  {testData.questions.map((q, index) => (
                    <Card key={index}>
                      <CardContent className="p-6">
                      <FormField
                        control={form.control}
                        name={String(index)}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-lg font-semibold">{`Question ${index + 1}`}</FormLabel>
                            
                            <FormControl>
                              {q.questionType === 'True/False/Not Given' ? (
                                <>
                                  <p className="mb-4 text-base">{q.question}</p>
                                  <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4">
                                    <FormItem className="flex items-center space-x-2">
                                      <RadioGroupItem value="True" id={`q${index}-true`} />
                                      <Label htmlFor={`q${index}-true`}>True</Label>
                                    </FormItem>
                                    <FormItem className="flex items-center space-x-2">
                                      <RadioGroupItem value="False" id={`q${index}-false`} />
                                      <Label htmlFor={`q${index}-false`}>False</Label>
                                    </FormItem>
                                    <FormItem className="flex items-center space-x-2">
                                      <RadioGroupItem value="Not Given" id={`q${index}-notgiven`} />
                                      <Label htmlFor={`q${index}-notgiven`}>Not Given</Label>
                                    </FormItem>
                                  </RadioGroup>
                                </>
                              ) : q.questionType === 'MCQs' ? (
                                <McqOptions question={q.question} field={field} index={index} />
                              ) : (
                                <>
                                 <p className="mb-4 text-base">{q.question}</p>
                                 <Textarea {...field} placeholder="Your answer" />
                                </>
                              )}
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </div>
        </div>
      </form>
    </Form>
  );
}
