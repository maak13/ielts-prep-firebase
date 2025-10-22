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
  question: z.string().describe('The question text. For MCQs, this should be ONLY the question itself. For Matching, it should be the list of items to match. For Fill-in-the-blanks, it could be a block of text with placeholders like (1) _____ .'),
  options: z.array(z.string()).optional().describe('For MCQs, this is an array of the option texts, e.g., ["Paris", "London", "Berlin"]. For Matching, it can be the options to match against.'),
  sentences: z.array(z.string()).optional().describe('For Fill-in-the-blanks, this is an array of sentences or phrases to complete.'),
  answer: z.union([z.string(), z.array(z.string())]).describe('The answer(s) to the question. For MCQs, a single letter. For Matching or Fill-in-the-blanks, an array of answers in order.'),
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
    answer: "A", // Single letter answer
    rationale: "Rationale for the answer.",
    citation: "Citation from the source text.",
    questionType: "MCQs"
};

const matchingOutputShape = {
    instruction: "Match each statement with the correct person, A-C.",
    question: "1. Statement 1\n2. Statement 2", // Items to match
    options: ["A. Person 1", "B. Person 2", "C. Person 3"], // Options to match from
    answer: ["B", "A"], // Array of answers corresponding to the items
    rationale: "Rationale for all matches.",
    citation: "Citation from the source text.",
    questionType: "Matching tables"
}

const fillInTheBlanksOutputShape = {
    instruction: "Complete the sentences below. Write NO MORE THAN TWO WORDS for each answer.",
    question: "This is an example sentence with a (1) _____. Here is another sentence with a (2) _____.",
    sentences: ["Sentence with a (1) _____", "Sentence with a (2) _____"], // Optional: can be used to render individual inputs
    answer: ["blank", "placeholder"], // Array of answers for each blank
    rationale: "Rationale for all blanks.",
    citation: "Citation from the source text.",
    questionType: "Fill-in-the-blanks"
}

const otherQuestionOutputShape = {
    instruction: "Do the following statements agree with the information given in the reading passage? Write TRUE, FALSE or NOT GIVEN.",
    question: "The writer suggests that...",
    answer: "True", // Single string answer
    rationale: "Rationale for the answer.",
    citation: "Citation from the source text.",
    questionType: "True/False/Not Given"
}

const outputFormat = JSON.stringify(
  {
    questions: [
        mcqOutputShape,
        matchingOutputShape,
        fillInTheBlanksOutputShape,
        otherQuestionOutputShape,
    ]
  },
  null,
  2
);

const generateQuestionsOnlyPrompt = ai.definePrompt({
  name: 'generateQuestionsOnlyPrompt',
  input: {schema: z.intersection(GenerateReadingTestInputSchema, z.object({outputFormat: z.string()}))},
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
- For Matching questions, include the list of items to match in the 'question' field and the options to match against in the 'options' field. The 'answer' should be an array of the correct options in order.
- For Fill-in-the-blanks, the 'answer' field MUST be an array of strings, one for each blank.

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
