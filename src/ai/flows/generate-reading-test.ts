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
  instruction: z.string().describe('The instruction for the question. e.g., "Complete the sentences below."'),
  question: z.string().describe('The question text. For MCQs, this should be ONLY the question itself. For Matching, it should be the list of items to match.'),
  options: z.array(z.string()).optional().describe('For MCQs, this is an array of the option texts, e.g., ["Paris", "London", "Berlin"]. For Matching, it can be the options to match against.'),
  answer: z.string().describe('The answer to the question. For MCQs, this should be the single letter of the correct option, e.g., "A".'),
  rationale: z.string().describe('The rationale for the answer, citing the source text.'),
  citation: z.string().describe('The citation from the source text where the answer can be found.'),
  questionType: QuestionTypeSchema.describe('The type of question.'),
});

const GenerateReadingTestOutputSchema = z.object({
  questions: z.array(ReadingTestQuestionSchema).describe('The generated reading test questions.'),
});
export type GenerateReadingTestOutput = z.infer<typeof GenerateReadingTestOutputSchema>;

export async function generateQuestionsOnly(input: GenerateReadingTestInput): Promise<GenerateReadingTestOutput> {
  return generateQuestionsOnlyFlow(input);
}

const mcqOutputShape = {
    instruction: "Choose the correct letter, A, B, C or D.",
    question: "The question itself, without options.",
    options: ["Option A text", "Option B text", "Option C text", "Option D text"],
    answer: "The letter of the correct option (e.g., 'A')",
    rationale: "Rationale for the answer.",
    citation: "Citation from the source text.",
    questionType: "MCQs"
};

const otherQuestionOutputShape = {
    instruction: "The instruction for this question type (e.g., Do the following statements agree with the information given in the reading passage?).",
    question: "The question text (e.g., The writer suggests that...).",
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
    ]
  },
  null,
  2
);

const generateQuestionsOnlyPrompt = ai.definePrompt({
  name: 'generateQuestionsOnlyPrompt',
  input: {schema: GenerateReadingTestInputSchema},
  output: {schema: GenerateReadingTestOutputSchema},
  prompt: `You are an expert IELTS test generator. Your job is to generate a reading practice test based on the provided content.

Content: {{{content}}}
Question Types: {{#each questionTypes}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Difficulty: {{{difficulty}}}
Number of Questions: {{{numberOfQuestions}}}
Time Limit: {{{timeLimit}}} minutes

Generate a reading practice test with the specified number of questions, question types, and difficulty. For each question, provide an instruction, the question text, an answer, a rationale, and a citation from the source text.

IMPORTANT: 
- The 'instruction' field should contain the instruction for the question (e.g., "Choose the correct letter, A, B, C or D.").
- The 'question' field should contain ONLY the question text itself. 
- For MCQs, the options should be an array of strings in the 'options' field. The 'answer' field should be only the letter of the correct option (A, B, C, etc.).
- For Matching questions, include the list of items to match in the 'question' field and the options to match against in the 'options' field.

Output ONLY the questions in the following JSON format. Refer to the shapes below for how to format different question types:
{{{outputFormat}}}
`,
});


const generateQuestionsOnlyFlow = ai.defineFlow(
  {
    name: 'generateQuestionsOnlyFlow',
    inputSchema: GenerateReadingTestInputSchema,
    outputSchema: GenerateReadingTestOutputSchema,
  },
  async input => {
    const {output} = await generateQuestionsOnlyPrompt({...input, outputFormat});
    if (!output) {
      throw new Error('Failed to generate reading test questions.');
    }
    return output;
  }
);
