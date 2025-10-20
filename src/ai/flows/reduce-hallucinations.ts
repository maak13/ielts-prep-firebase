'use server';

/**
 * @fileOverview Implements a Genkit flow to reduce hallucinations in generated tests by cross-referencing the answer key, rationale, and source text citation.
 *
 * - reduceHallucinations - A function that reduces hallucinations in the generated test.
 * - ReduceHallucinationsInput - The input type for the reduceHallucinations function.
 * - ReduceHallucinationsOutput - The return type for the reduceHallucinations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReduceHallucinationsInputSchema = z.object({
  question: z.string().describe('The generated question to validate.'),
  answerKey: z.string().describe('The correct answer to the question.'),
  rationale: z.string().describe('The rationale behind the correct answer.'),
  sourceText: z.string().describe('The source text citation for the answer.'),
});
export type ReduceHallucinationsInput = z.infer<typeof ReduceHallucinationsInputSchema>;

const ReduceHallucinationsOutputSchema = z.object({
  validatedQuestion: z.string().describe('The validated question, adjusted to reduce hallucinations.'),
});
export type ReduceHallucinationsOutput = z.infer<typeof ReduceHallucinationsOutputSchema>;

export async function reduceHallucinations(input: ReduceHallucinationsInput): Promise<ReduceHallucinationsOutput> {
  return reduceHallucinationsFlow(input);
}

const reduceHallucinationsPrompt = ai.definePrompt({
  name: 'reduceHallucinationsPrompt',
  input: {schema: ReduceHallucinationsInputSchema},
  output: {schema: ReduceHallucinationsOutputSchema},
  prompt: `You are an AI expert in detecting and reducing hallucinations in generated questions.
  You will be given a question, its answer key, the rationale behind the answer, and the source text citation.
  Your task is to validate the question against the provided information and adjust it to minimize any potential hallucinations.

  Question: {{{question}}}
  Answer Key: {{{answerKey}}}
  Rationale: {{{rationale}}}
  Source Text: {{{sourceText}}}

  Validated Question:`,
});

const reduceHallucinationsFlow = ai.defineFlow(
  {
    name: 'reduceHallucinationsFlow',
    inputSchema: ReduceHallucinationsInputSchema,
    outputSchema: ReduceHallucinationsOutputSchema,
  },
  async input => {
    const {output} = await reduceHallucinationsPrompt(input);
    return {
      validatedQuestion: output!.validatedQuestion,
    };
  }
);
