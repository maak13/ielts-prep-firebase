'use client';

import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import type { Test, UserAnswers } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { Timer } from 'lucide-react';

type TestAreaProps = {
  testData: Test;
  onSubmit: (answers: UserAnswers, timeTaken: number) => void;
};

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
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="font-headline text-3xl">IELTS Practice Test</CardTitle>
            <CardDescription>Read the passage and answer the questions.</CardDescription>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-secondary">
             <Timer className="h-6 w-6 text-primary" />
             <span className="text-xl font-semibold font-mono tabular-nums">{formatTime(time)}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={handleSubmit} className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Reading Passage</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-72 w-full rounded-md border p-4">
                  <p className="whitespace-pre-wrap text-base leading-relaxed">
                    This is a placeholder for the reading passage. In a real scenario, the content you provided would be displayed here for the user to read and reference while answering the questions below.
                  </p>
                </ScrollArea>
              </CardContent>
            </Card>

            <Separator />

            <div className="space-y-6">
                <h2 className="text-2xl font-semibold font-headline">Questions</h2>
              {testData.questions.map((q, index) => (
                <Card key={index} className="bg-muted/30">
                  <CardContent className="p-6">
                  <FormField
                    control={form.control}
                    name={String(index)}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-lg font-semibold">{`Question ${index + 1}`}</FormLabel>
                        <p className="mb-4 text-base">{q.question}</p>
                        <FormControl>
                          {q.questionType === 'True/False/Not Given' ? (
                            <RadioGroup onValueChange={field.onChange} className="flex gap-4">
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
                          ) : q.questionType === 'Short-answer Q&A' ? (
                            <Input {...field} placeholder={`Your answer (max ${testData.wordLimit} words)`} />
                          ) : (
                            <Textarea {...field} placeholder="Your answer" />
                          )}
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  </CardContent>
                </Card>
              ))}
            </div>

            <Button type="submit" size="lg" className="w-full text-lg">
              Submit Test
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
