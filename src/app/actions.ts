'use server';

import { generateQuestionsOnly } from '@/ai/flows/generate-reading-test';
import type { z } from 'zod';
import type { formSchema } from '@/components/test-generation-form';
import { loadFromUrl } from '@/services/url-loader';
import type { GenerateReadingTestOutput } from '@/ai/flows/generate-reading-test';


export async function handleGetPassage(values: z.infer<typeof formSchema>) {
  try {
    if (values.sourceType === 'url' && values.sourceUrl) {
      const passage = await loadFromUrl(values.sourceUrl);
      return { success: true, passage: passage };
    }
    if (values.sourceType === 'text' && values.sourceText) {
      return { success: true, passage: values.sourceText };
    }
    throw new Error('No content provided.');
  } catch (error) {
    console.error('Error getting passage:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: errorMessage };
  }
}

export async function handleGenerateQuestions(values: z.infer<typeof formSchema>, passage: string): Promise<{ success: boolean, data?: GenerateReadingTestOutput, error?: string }> {
    try {
        const testData = await generateQuestionsOnly({
            content: passage,
            questionTypes: values.questionTypes as any,
            difficulty: values.difficulty,
            numberOfQuestions: values.numberOfQuestions,
            timeLimit: values.timeLimit,
        });

        if (!testData || !testData.questions || testData.questions.length === 0) {
            throw new Error('The AI failed to generate questions. The provided content may be too short or unsuitable.');
        }

        return { success: true, data: testData };
    } catch (error) {
        console.error('Error generating questions:', error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
        return { success: false, error: errorMessage };
    }
}
