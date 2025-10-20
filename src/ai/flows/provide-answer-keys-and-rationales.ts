'use server';

/**
 * @fileOverview Generates answer keys and rationales for IELTS reading practice tests.
 *
 * - provideAnswerKeysAndRationales - A function that generates answer keys and rationales.
 * - ProvideAnswerKeysAndRationalesInput - The input type for the provideAnswerKeysAndRationales function.
 * - ProvideAnswerKeysAndRationalesOutput - The return type for the provideAnswerKeysAndRationales function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideAnswerKeysAndRationalesInputSchema = z.object({
  text: z.string().describe('The source text for the IELTS reading practice test.'),
  questions: z.array(z.string()).describe('The questions for the IELTS reading practice test.'),
  questionTypes: z.array(z.string()).describe('The types of questions for the IELTS reading practice test.'),
});
export type ProvideAnswerKeysAndRationalesInput = z.infer<typeof ProvideAnswerKeysAndRationalesInputSchema>;

const ProvideAnswerKeysAndRationalesOutputSchema = z.object({
  answerKeys: z.array(z.string()).describe('The answer keys for the IELTS reading practice test.'),
  rationales: z.array(z.string()).describe('The rationales for each question, citing the source text.'),
});
export type ProvideAnswerKeysAndRationalesOutput = z.infer<typeof ProvideAnswerKeysAndRationalesOutputSchema>;

export async function provideAnswerKeysAndRationales(
  input: ProvideAnswerKeysAndRationalesInput
): Promise<ProvideAnswerKeysAndRationalesOutput> {
  return provideAnswerKeysAndRationalesFlow(input);
}

const provideAnswerKeysAndRationalesPrompt = ai.definePrompt({
  name: 'provideAnswerKeysAndRationalesPrompt',
  input: {schema: ProvideAnswerKeysAndRationalesInputSchema},
  output: {schema: ProvideAnswerKeysAndRationalesOutputSchema},
  prompt: `You are an expert IELTS test generator. You are provided with a source text, questions, and question types for an IELTS reading practice test. Generate the answer keys and rationales for each question, citing the source text.

Source Text: {{{text}}}

Questions:{{#each questions}} \n {{{@index}}}: {{{this}}} {{/each}}

Question Types: {{#each questionTypes}} \n {{{@index}}}: {{{this}}} {{/each}}

Answer Keys:
Rationales:
`,
});

const provideAnswerKeysAndRationalesFlow = ai.defineFlow(
  {
    name: 'provideAnswerKeysAndRationalesFlow',
    inputSchema: ProvideAnswerKeysAndRationalesInputSchema,
    outputSchema: ProvideAnswerKeysAndRationalesOutputSchema,
  },
  async input => {
    const {output} = await provideAnswerKeysAndRationalesPrompt(input);
    return output!;
  }
);
