'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { FileText, Link, UploadCloud, Timer, Hash, ChevronRight } from 'lucide-react';

const questionTypes = [
  { id: 'True/False/Not Given', label: 'True/False/Not Given' },
  { id: 'MCQs', label: 'MCQs' },
  { id: 'Fill-in-the-blanks', label: 'Fill-in-the-blanks' },
  { id: 'Matching tables', label: 'Matching tables' },
] as const;

export const formSchema = z.object({
  sourceType: z.enum(['text', 'url', 'file']),
  sourceText: z.string().optional(),
  sourceUrl: z.string().url({ message: "Please enter a valid URL." }).optional().or(z.literal('')),
  questionTypes: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: 'You have to select at least one question type.',
  }),
  difficulty: z.enum(['easy', 'medium', 'hard'], {
    required_error: 'You need to select a difficulty level.',
  }),
  numberOfQuestions: z.coerce.number().min(4, 'Number of questions must be at least 4.').max(10, 'Number of questions cannot exceed 10.'),
  timeLimit: z.coerce.number().min(1, 'Time limit must be at least 1 minute.'),
}).refine(data => {
    if (data.sourceType === 'text') {
      return data.sourceText && data.sourceText.length > 100;
    }
    if (data.sourceType === 'url') {
      return data.sourceUrl && data.sourceUrl.trim() !== '';
    }
    if (data.sourceType === 'file') {
      return true; // Disabled for now
    }
    return false;
  }, {
    message: "Please provide content (at least 100 characters for text) or a valid URL.",
    path: ['sourceText'], // This message can appear under the main content area
  });

type TestGenerationFormProps = {
  onGenerate: (values: z.infer<typeof formSchema>) => void;
};

export function TestGenerationForm({ onGenerate }: TestGenerationFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      sourceType: 'text',
      sourceText: '',
      sourceUrl: '',
      questionTypes: ["True/False/Not Given"],
      difficulty: 'medium',
      numberOfQuestions: 5,
      timeLimit: 20,
    },
  });
  
  const sourceType = form.watch('sourceType');

  return (
    <Card className="shadow-lg border-2 border-transparent hover:border-primary/20 transition-all duration-300">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">Create Your Practice Test</CardTitle>
        <CardDescription>Provide content and configure your IELTS reading test.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onGenerate)} className="space-y-8">
            <FormField
              control={form.control}
              name="sourceType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-lg font-semibold">1. Add Content</FormLabel>
                  <Tabs
                    value={field.value}
                    onValueChange={(value) => {
                      field.onChange(value as 'text' | 'url' | 'file');
                    }}
                    className="w-full"
                  >
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="text"><FileText className="mr-2 h-4 w-4" /> Raw Text</TabsTrigger>
                      <TabsTrigger value="url"><Link className="mr-2 h-4 w-4" /> URL</TabsTrigger>
                      <TabsTrigger value="file" disabled><UploadCloud className="mr-2 h-4 w-4" /> File (PDF/DOCX)</TabsTrigger>
                    </TabsList>
                    <TabsContent value="text" className="mt-4">
                      <FormField
                          control={form.control}
                          name="sourceText"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Textarea
                                  placeholder="Paste your article, essay, or any text here... (min. 100 characters)"
                                  className="min-h-[200px] text-base"
                                  {...field}
                                />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                    </TabsContent>
                     <TabsContent value="url" className="mt-4">
                       <FormField
                          control={form.control}
                          name="sourceUrl"
                          render={({ field }) => (
                            <FormItem>
                               <FormControl>
                                <Input placeholder="https://example.com/article" {...field} className="text-base" />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                    </TabsContent>
                    <TabsContent value="file" className="mt-4">
                        <div className="flex h-[200px] w-full items-center justify-center rounded-md border border-dashed text-center">
                            <p className="text-muted-foreground">File uploads are coming soon!</p>
                        </div>
                    </TabsContent>
                  </Tabs>
                  {form.formState.errors.sourceText && sourceType !== 'file' && (
                    <p className="text-sm font-medium text-destructive">{form.formState.errors.sourceText.message}</p>
                  )}
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="questionTypes"
              render={() => (
                <FormItem>
                  <div className="mb-4">
                    <FormLabel className="text-lg font-semibold">2. Select Question Types</FormLabel>
                    <FormDescription>Choose which types of questions to include in your test.</FormDescription>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {questionTypes.map((item) => (
                    <FormField
                      key={item.id}
                      control={form.control}
                      name="questionTypes"
                      render={({ field }) => {
                        return (
                          <FormItem
                            key={item.id}
                            className="flex flex-row items-center space-x-3 space-y-0 rounded-md border p-4 has-[:checked]:bg-primary/10"
                          >
                            <FormControl>
                              <Checkbox
                                checked={field.value?.includes(item.id)}
                                onCheckedChange={(checked) => {
                                  return checked
                                    ? field.onChange([...(field.value || []), item.id])
                                    : field.onChange(
                                        field.value?.filter(
                                          (value) => value !== item.id
                                        )
                                      )
                                }}
                              />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer">
                              {item.label}
                            </FormLabel>
                          </FormItem>
                        )
                      }}
                    />
                  ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               <FormField
                  control={form.control}
                  name="difficulty"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel className="text-lg font-semibold">3. Set Difficulty</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex flex-col space-y-2"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="easy" />
                            </FormControl>
                            <FormLabel className="font-normal">Easy</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="medium" />
                            </FormControl>
                            <FormLabel className="font-normal">Medium</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="hard" />
                            </FormControl>
                            <FormLabel className="font-normal">Hard</FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="numberOfQuestions"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg font-semibold flex items-center"><Hash className="mr-2 h-5 w-5"/>Number of Questions</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          {...field}
                          min={4}
                          max={10}
                          onChange={e => {
                            let value = parseInt(e.target.value, 10);
                            if (isNaN(value)) {
                                field.onChange('');
                                return;
                            }
                            if (value > 10) value = 10;
                            if (value < 4 && e.target.value !== '') value = 4;
                            field.onChange(value);
                          }}
                        />
                      </FormControl>
                      <FormDescription>Min 4, Max 10.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="timeLimit"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg font-semibold flex items-center"><Timer className="mr-2 h-5 w-5"/>Time Limit</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormDescription>In minutes.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
            </div>

            <Button type="submit" size="lg" className="w-full text-lg">
              Generate Test <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
