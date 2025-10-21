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
import { loadFromUrl } from '@/services/url-loader';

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
  question: z.string().describe('The question text. For MCQs, this should be ONLY the question itself.'),
  options: z.array(z.string()).optional().describe('For MCQs, this is an array of the option texts, e.g., ["Paris", "London", "Berlin"]'),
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

const mcqOutputShape = {
    question: "The question itself, without options.",
    options: ["Option A text", "Option B text", "Option C text", "Option D text"],
    answer: "The letter of the correct option (e.g., 'A')",
    rationale: "Rationale for the answer.",
    citation: "Citation from the source text.",
    questionType: "MCQs"
};

const otherQuestionOutputShape = {
    question: "The question text.",
    answer: "The answer to the question.",
    rationale: "Rationale for the answer.",
    citation: "Citation from the source text.",
    questionType: "The type of question (e.g., 'True/False/Not Given')."
}

const outputFormat = JSON.stringify(
  {
    questions: [
        mcqOutputShape,
        otherQuestionOutputShape,
    ],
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

IMPORTANT: For MCQs, the 'question' field should contain ONLY the question text. The options should be an array of strings in the 'options' field. The 'answer' field should be only the letter of the correct option (A, B, C, etc.).

Output the questions and the original passage in the following JSON format. Refer to the shapes below for how to format different question types:
{{{outputFormat}}}
`,
});

function isUrl(str: string): boolean {
  try {
    new URL(str);
    return true;
  } catch (error) {
    return false;
  }
}

const generateReadingTestFlow = ai.defineFlow(
  {
    name: 'generateReadingTestFlow',
    inputSchema: GenerateReadingTestInputSchema,
    outputSchema: GenerateReadingTestOutputSchema,
  },
  async input => {
    let passageContent = input.content;

    if (isUrl(passageContent)) {
      try {
        passageContent = await loadFromUrl(passageContent);
      } catch (error) {
        console.error(`Failed to load content from URL: ${input.content}`, error);
        throw new Error(`Could not fetch article from the provided URL. Please check if the URL is correct and public.`);
      }
    }
    
    const {output} = await generateReadingTestPrompt({...input, content: passageContent, outputFormat});
    if (!output) {
      throw new Error('Failed to generate reading test.');
    }
    // Ensure the passage is the original content
    return {...output, passage: passageContent};
  }
);
