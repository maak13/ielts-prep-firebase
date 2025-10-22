'use client';

import { useState, useEffect, useRef } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import type { Test, UserAnswers, Question } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { Timer, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

function McqOptions({
  question,
  field,
  index,
}: {
  question: Question;
  field: any;
  index: number;
}) {
  const options = question.options || [];

  return (
    <div>
      <p className="mb-2 font-medium">{question.question}</p>
      <RadioGroup
        onValueChange={field.onChange}
        defaultValue={field.value}
        className="flex flex-col gap-3"
      >
        {options.map((option, optionIndex) => {
          const optionLetter = String.fromCharCode(65 + optionIndex);
          const optionId = `q${index}-${optionLetter}`;
          // Clean the option text to remove any leading "A.", "B.", etc.
          const cleanedOption = option.replace(/^[A-Z]\.\s*/, '');
          return (
            <FormItem key={optionId}>
              <Label
                htmlFor={optionId}
                className="flex items-center space-x-3 p-4 rounded-md border border-input has-[:checked]:border-primary has-[:checked]:bg-primary/10 transition-colors cursor-pointer"
              >
                <RadioGroupItem value={optionLetter} id={optionId} />
                <span>{`${optionLetter}. ${cleanedOption}`}</span>
              </Label>
            </FormItem>
          );
        })}
      </RadioGroup>
    </div>
  );
}

function QuestionRenderer({ question, index, control }: { question: Question, index: number, control: any }) {

  if (question.questionType === 'True/False/Not Given') {
    return (
      <FormField
        control={control}
        name={String(index)}
        render={({ field }) => (
          <FormItem>
            <p className="mb-4 font-medium">{question.question}</p>
            <RadioGroup
              onValueChange={field.onChange}
              defaultValue={field.value}
              className="flex gap-4"
            >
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
          </FormItem>
        )}
      />
    );
  }

  if (question.questionType === 'MCQs') {
    return (
       <FormField
        control={control}
        name={String(index)}
        render={({ field }) => (
          <FormItem>
             <McqOptions question={question} field={field} index={index} />
          </FormItem>
        )}
      />
    )
  }

  if (question.questionType === 'Matching tables') {
    const itemsToMatch = question.question.split('\n').filter(s => s.trim() !== '');
    return (
      <div className="space-y-4">
        <p className="mb-4 whitespace-pre-wrap font-medium">{question.instruction}</p>
        {question.options && (
            <Card className="p-4 mb-4 bg-muted text-sm">
                <p className="font-semibold">Options</p>
                <ul className="list-none mt-2 space-y-1">
                    {question.options.map((opt, i) => <li key={i}>{opt}</li>)}
                </ul>
            </Card>
        )}
        {itemsToMatch.map((item, itemIndex) => (
          <FormField
            key={itemIndex}
            control={control}
            name={`${index}.${itemIndex}`}
            render={({ field }) => (
              <FormItem className="grid grid-cols-2 gap-4 items-center">
                <FormLabel>{item}</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {question.options?.map(opt => {
                        const optionValue = opt.split('.')[0];
                        return (
                           <SelectItem key={opt} value={optionValue}>{opt}</SelectItem>
                        )
                    })}
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />
        ))}
      </div>
    );
  }

  if (question.questionType === 'Fill-in-the-blanks') {
    const numBlanks = Array.isArray(question.answer) ? question.answer.length : 1;
     return (
        <div className="space-y-4">
            <p className="mb-4 whitespace-pre-wrap font-medium">{question.instruction}</p>
            {question.question && <div className="p-4 bg-muted rounded-md mb-4" dangerouslySetInnerHTML={{ __html: question.question.replace(/\(\d+\)/g, (match) => `<strong>${match}</strong>`) }} />}
            {Array.from({ length: numBlanks }).map((_, blankIndex) => (
                 <FormField
                    key={blankIndex}
                    control={control}
                    name={`${index}.${blankIndex}`}
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Answer for blank {blankIndex + 1}</FormLabel>
                             <FormControl>
                                <Input {...field} placeholder={`Answer ${blankIndex + 1}`} />
                            </FormControl>
                        </FormItem>
                    )}
                />
            ))}
        </div>
    );
  }

  // Default fallback for simple text answers
  return (
    <FormField
      control={control}
      name={String(index)}
      render={({ field }) => (
        <FormItem>
          <p className="mb-4 whitespace-pre-wrap font-medium">{question.question}</p>
          <Textarea {...field} placeholder="Your answer" />
        </FormItem>
      )}
    />
  );
}


export function TestArea({ testData, onSubmit }: TestAreaProps) {
  const form = useForm();
  const [time, setTime] = useState(0);
  const startTime = useRef(Date.now());
  const areQuestionsLoading = !testData || testData.questions.length === 0;

  useEffect(() => {
    if (areQuestionsLoading || !testData.timeLimit) {
      return;
    }
  
    setTime(testData.timeLimit * 60);
    startTime.current = Date.now();
  
    const timer = setInterval(() => {
      setTime((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
  
    return () => clearInterval(timer);
  }, [areQuestionsLoading, testData.timeLimit]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(
      2,
      '0'
    )}`;
  };

  const handleSubmit = form.handleSubmit((data) => {
    const endTime = Date.now();
    const timeTakenInSeconds = areQuestionsLoading ? 0 : Math.floor((endTime - startTime.current) / 1000);
    onSubmit(data, timeTakenInSeconds);
  });

  return (
    <Form {...form}>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col h-[calc(100vh-140px)]"
      >
        <div className="flex justify-between items-center mb-6 flex-shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="font-headline text-3xl">IELTS Practice Test</h1>
            {!areQuestionsLoading && <Badge variant="outline">{testData.questions.length} Questions</Badge>}
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 p-2 rounded-lg bg-secondary">
              <Timer className="h-6 w-6 text-primary" />
              <span className="text-xl font-semibold font-mono tabular-nums">
                {formatTime(time)}
              </span>
            </div>
            <Button type="submit" size="lg" disabled={areQuestionsLoading}>
              Submit Test
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-grow min-h-0">
          {/* Left Column: Reading Passage */}
          <div className="flex flex-col min-h-0">
            <h2 className="text-2xl font-semibold font-headline mb-4 flex-shrink-0">
              Reading Passage
            </h2>
            <Card className="flex-grow overflow-hidden">
              <ScrollArea className="h-full">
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
            <h2 className="text-2xl font-semibold font-headline mb-4 flex-shrink-0">
              Questions
            </h2>
             {areQuestionsLoading ? (
               <div className="flex h-full items-center justify-center rounded-lg border-2 border-dashed bg-card">
                    <div className="flex flex-col items-center justify-center text-center">
                        <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
                        <p className="text-lg text-muted-foreground font-semibold">Generating questions...</p>
                        <p className="text-sm text-muted-foreground">The passage is ready. The AI is now creating your test.</p>
                    </div>
               </div>
             ) : (
                <ScrollArea className="h-full w-full pr-4">
                  <div className="space-y-6">
                    {testData.questions.map((q, index) => (
                      <Card key={index}>
                        <CardContent className="p-6">
                           <FormLabel className="text-lg font-semibold">{`Question ${index + 1}`}</FormLabel>
                           <QuestionRenderer question={q} index={index} control={form.control} />
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
             )}
          </div>
        </div>
      </form>
    </Form>
  );
}
