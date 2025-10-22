'use server';

import type { z } from 'zod';
import type { GenerateReadingTestOutput } from '@/ai/flows/generate-reading-test';
import { generateQuestionsOnly } from '@/ai/flows/generate-reading-test';
import type { formSchema } from '@/components/test-generation-form';
import { loadFromUrl } from '@/services/url-loader';

export type GenerateTestResult = {
  success: boolean;
  data?: {
    passage: string;
    questions: GenerateReadingTestOutput['questions'];
    timeLimit: number;
  };
  error?: string;
};

export async function generateTestFromSource(
  values: z.infer<typeof formSchema>
): Promise<GenerateTestResult> {
  try {
    let passage = '';
    // 1. Get the passage from either URL or text
    if (values.sourceType === 'url' && values.sourceUrl) {
      passage = await loadFromUrl(values.sourceUrl);
    } else if (values.sourceType === 'text' && values.sourceText) {
      passage = values.sourceText;
    }

    if (!passage) {
      return { success: false, error: 'No content could be found from the provided source.' };
    }

    // 2. Generate questions from the passage
    const testData = await generateQuestionsOnly({
      content: passage,
      questionTypes: values.questionTypes as any,
      difficulty: values.difficulty,
      numberOfQuestions: values.numberOfQuestions,
      timeLimit: values.timeLimit,
    });

    if (!testData || !testData.questions || testData.questions.length === 0) {
      return {
        success: false,
        error:
          'The AI failed to generate questions. The provided content may be too short or unsuitable.',
      };
    }

    // 3. Return the complete test data
    return {
      success: true,
      data: {
        passage: passage,
        questions: testData.questions,
        timeLimit: values.timeLimit,
      },
    };
  } catch (error) {
    console.error('Error generating test from source:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: errorMessage };
  }
}
