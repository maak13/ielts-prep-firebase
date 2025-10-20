'use server';

import { generateReadingTest } from '@/ai/flows/generate-reading-test';
import type { z } from 'zod';
import type { formSchema } from '@/components/test-generation-form';

export async function handleGenerateTest(values: z.infer<typeof formSchema>) {
  try {
    const content = values.sourceType === 'text' ? values.sourceText : values.sourceUrl;
    if (!content) {
      throw new Error('Content is missing.');
    }

    const testData = await generateReadingTest({
      content: content,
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
    console.error('Error generating test:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: errorMessage };
  }
}
