'use server';

/**
 * @fileOverview Generates an IELTS reading practice test from provided content.
 *
 * - generateReadingTest - A function that generates the reading test.
 * - GenerateReadingTestInput - The input type for the generateReadingTest function.
 * - GenerateReadingTestOutput - The return type for the generateReadingTest function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QuestionTypeSchema = z.enum([
  'True/False/Not Given',
  'MCQs',
  'Fill-in-the-blanks',
  'Matching tables',
]);

const GenerateReadingTestInputSchema = z.object({
  content: z.string().describe('The content to generate the reading test from. Can be a URL, PDF, DOCX, or raw text.'),
  questionTypes: z.array(QuestionTypeSchema).describe('The question types to include in the test.'),
  difficulty: z.enum(['easy', 'medium', 'hard']).describe('The difficulty of the test.'),
  numberOfQuestions: z.number().describe('The number of questions to generate.'),
  timeLimit: z.number().describe('The time limit for the test in minutes.'),
});
export type GenerateReadingTestInput = z.infer<typeof GenerateReadingTestInputSchema>;

const ReadingTestQuestionSchema = z.object({
  question: z.string().describe('The question text. For MCQs, this should include the options, e.g., "What is the capital of France?\\nA) Paris\\nB) London\\nC) Berlin"'),
  answer: z.string().describe('The answer to the question. For MCQs, this should be the single letter of the correct option, e.g., "A".'),
  rationale: z.string().describe('The rationale for the answer, citing the source text.'),
  citation: z.string().describe('The citation from the source text where the answer can be found.'),
  questionType: QuestionTypeSchema.describe('The type of question.'),
});

const GenerateReadingTestOutputSchema = z.object({
  questions: z.array(ReadingTestQuestionSchema).describe('The generated reading test questions.'),
  passage: z.string().describe('The reading passage for the test.'),
});
export type GenerateReadingTestOutput = z.infer<typeof GenerateReadingTestOutputSchema>;

export async function generateReadingTest(input: GenerateReadingTestInput): Promise<GenerateReadingTestOutput> {
  return generateReadingTestFlow(input);
}

const outputFormat = JSON.stringify(
  {
    questions: [GenerateReadingTestOutputSchema.shape.questions.element.schema],
    passage: 'The full reading passage text goes here.',
  },
  null,
  2
);

const generateReadingTestPrompt = ai.definePrompt({
  name: 'generateReadingTestPrompt',
  input: {schema: GenerateReadingTestInputSchema},
  output: {schema: GenerateReadingTestOutputSchema},
  prompt: `You are an expert IELTS test generator. Your job is to generate a reading practice test based on the provided content. You must also return the original content as the 'passage'.

Content: {{{content}}}
Question Types: {{#each questionTypes}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Difficulty: {{{difficulty}}}
Number of Questions: {{{numberOfQuestions}}}
Time Limit: {{{timeLimit}}} minutes

Generate a reading practice test with the specified number of questions, question types, and difficulty. For each question, provide an answer, rationale, and citation from the source text.
For MCQs, the question should contain the options, and the answer should be only the letter of the correct option.

Output the questions and the original passage in the following JSON format:
{{{outputFormat}}}
`,
});

const generateReadingTestFlow = ai.defineFlow(
  {
    name: 'generateReadingTestFlow',
    inputSchema: GenerateReadingTestInputSchema,
    outputSchema: GenerateReadingTestOutputSchema,
  },
  async input => {
    const {output} = await generateReadingTestPrompt({...input, outputFormat});
    if (!output) {
      throw new Error('Failed to generate reading test.');
    }
    // Ensure the passage is the original content
    return {...output, passage: input.content};
  }
);
