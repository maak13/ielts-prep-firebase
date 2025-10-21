
'use client';

import { useState, useEffect, useRef } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import type { DemoTest, DemoQuestion } from '@/lib/demo-tests/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { Timer } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Input } from '@/components/ui/input';

type DemoTestAreaProps = {
  testData: DemoTest;
  onSubmit: (answers: Record<string, string>, timeTaken: number) => void;
};

const getPlaceholderImage = (id?: string) => {
    if (!id) return null;
    return PlaceHolderImages.find(img => img.id === id) || null;
}

function QuestionRenderer({ question, control }: { question: DemoQuestion; control: any }) {
  const renderInput = (field: any) => {
    switch (question.type) {
      case 'True/False/Not Given':
        return (
          <>
            <p className="mb-4 text-base">{question.prompt}</p>
            <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4">
              {['True', 'False', 'Not Given'].map(option => (
                <FormItem key={option} className="flex items-center space-x-2">
                  <RadioGroupItem value={option} id={`${question.id}-${option}`} />
                  <Label htmlFor={`${question.id}-${option}`}>{option}</Label>
                </FormItem>
              ))}
            </RadioGroup>
          </>
        );
      case 'Short-answer':
        return (
          <>
            <p className="mb-4 text-base">{question.prompt}</p>
            <Textarea {...field} placeholder="Your answer" />
          </>
        );
      case 'MatchingTable':
        return (
          <div className="space-y-4">
            <p className="mb-4 text-base">{question.prompt}</p>
            {question.table?.statements.map((statement, index) => (
              <FormField
                key={`${question.id}-statement-${index}`}
                control={control}
                name={`${question.id}[${index}]`}
                render={({ field: statementField }) => (
                  <FormItem className="grid grid-cols-2 gap-4 items-center">
                    <FormLabel>{statement}</FormLabel>
                    <Select onValueChange={statementField.onChange} defaultValue={statementField.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select..." />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {question.table?.options.map(opt => (
                          <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
            ))}
          </div>
        );
       case 'Fill-in-the-blanks':
          return (
            <div>
              <p className="mb-4 text-base">{question.prompt}</p>
              <div dangerouslySetInnerHTML={{ __html: question.passage || ''}} className="mb-4 space-y-2" />
               {question.sentences?.map((sentence, index) => (
                  <FormField
                    key={`${question.id}-sentence-${index}`}
                    control={control}
                    name={`${question.id}[${index}]`}
                    render={({ field }) => (
                      <FormItem className="mb-4">
                        <FormLabel>{sentence.replace(`(${19 + index})`, `(${19 + index}) _____`)}</FormLabel>
                        <FormControl>
                           <Input {...field} placeholder={`Answer for (${19+index})`} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
               ))}
                {question.id === 'q3-36-40' && question.sentences?.map((sentence, index) => (
                    <FormField
                    key={`${question.id}-sentence-${index}`}
                    control={control}
                    name={`${question.id}[${index}]`}
                    render={({ field }) => (
                      <FormItem className="mb-4">
                        <FormLabel>{sentence}</FormLabel>
                        <FormControl>
                           <Input {...field} placeholder={`Answer for (${36+index})`} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                ))}
            </div>
          );
      default:
        return <p>Unsupported question type: {question.type}</p>;
    }
  };

  return (
    <FormField
      control={control}
      name={question.id}
      render={({ field }) => (
        <FormItem>
          {renderInput(field)}
        </FormItem>
      )}
    />
  );
}

export function DemoTestArea({ testData, onSubmit }: DemoTestAreaProps) {
  const form = useForm();
  const [time, setTime] = useState(testData.timeLimit * 60);
  const [activePart, setActivePart] = useState(testData.parts[0].id);
  const startTime = useRef(Date.now());

  const currentPart = testData.parts.find(p => p.id === activePart)!;
  const passageImage = getPlaceholderImage(currentPart.passage.imageId);


  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prevTime => (prevTime > 0 ? prevTime - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleSubmit = form.handleSubmit(data => {
    const endTime = Date.now();
    const timeTakenInSeconds = Math.floor((endTime - startTime.current) / 1000);
    onSubmit(data, timeTakenInSeconds);
  });

  return (
    <FormProvider {...form}>
      <div className="flex flex-col h-screen bg-secondary">
        <header className="flex-shrink-0 bg-white border-b p-4">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="font-headline text-2xl font-bold">{testData.title}</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 p-2 rounded-lg bg-secondary">
                <Timer className="h-6 w-6 text-primary" />
                <span className="text-xl font-semibold font-mono tabular-nums">
                  {formatTime(time)}
                </span>
              </div>
              <Button onClick={handleSubmit} size="lg">Submit Test</Button>
            </div>
          </div>
        </header>

        <main className="flex-grow container mx-auto p-4 grid grid-cols-1 md:grid-cols-2 gap-4 overflow-hidden">
          {/* Left Column: Reading Passage */}
          <div className="flex flex-col h-[calc(100vh-200px)]">
             <h2 className="text-xl font-semibold mb-2">{currentPart.passage.title}</h2>
            <Card className="flex-grow overflow-hidden">
                <ScrollArea className="h-full">
                    <CardContent className="p-6">
                        {passageImage && (
                          <div className="mb-4">
                              <Image 
                                  src={passageImage.imageUrl} 
                                  alt={passageImage.description} 
                                  width={800} 
                                  height={400} 
                                  className="w-full h-auto rounded-lg object-cover"
                                  data-ai-hint={passageImage.imageHint}
                              />
                          </div>
                        )}
                        <div className="prose" dangerouslySetInnerHTML={{ __html: currentPart.passage.content }} />
                    </CardContent>
                </ScrollArea>
            </Card>
          </div>

          {/* Right Column: Questions */}
          <div className="flex flex-col h-[calc(100vh-200px)]">
            <h2 className="text-xl font-semibold mb-2">Questions</h2>
            <Card className="flex-grow overflow-hidden">
                <ScrollArea className="h-full">
                    <CardContent className="p-6">
                        <form className="space-y-8">
                        {currentPart.questions.map(q => (
                            <Card key={q.id} className="p-4">
                               <QuestionRenderer question={q} control={form.control} />
                            </Card>
                        ))}
                        </form>
                    </CardContent>
                </ScrollArea>
            </Card>
          </div>
        </main>

        <footer className="flex-shrink-0 bg-white border-t p-2">
            <div className="container mx-auto flex justify-center items-center gap-2">
                {testData.parts.map((part, index) => (
                    <Button
                        key={part.id}
                        variant={activePart === part.id ? 'default' : 'outline'}
                        onClick={() => setActivePart(part.id)}
                    >
                       Part {index + 1}
                    </Button>
                ))}
            </div>
        </footer>
      </div>
    </FormProvider>
  );
}
