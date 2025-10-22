'use server';

import type { z } from 'zod';
import type { GenerateReadingTestOutput } from '@/ai/flows/generate-reading-test';
import { generateQuestionsOnly } from '@/ai/flows/generate-reading-test';
import type { formSchema } from '@/components/test-generation-form';
import { loadFromUrl } from '@/services/url-loader';
import { getFirestore, doc, runTransaction } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { initializeFirebase } from '@/firebase/server';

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
    const { firestore, auth } = initializeFirebase();
    const currentUser = auth.currentUser;

    if (!currentUser) {
      throw new Error('You must be logged in to generate a test.');
    }

    // --- Transaction to check credits and generate test ---
    const userRef = doc(firestore, 'users', currentUser.uid);

    await runTransaction(firestore, async (transaction) => {
      const userDoc = await transaction.get(userRef);
      if (!userDoc.exists()) {
        throw new Error("User profile not found. Please sign out and sign in again.");
      }

      const userData = userDoc.data();
      let { testCredits, creditsResetDate } = userData;

      // Check if credits need to be reset
      if (creditsResetDate.toDate() < new Date()) {
        const newResetDate = new Date();
        newResetDate.setMonth(newResetDate.getMonth() + 1);
        testCredits = userData.subscriptionPlan === 'pro' ? 30 : 2;
        transaction.update(userRef, {
          testCredits: testCredits,
          creditsResetDate: newResetDate
        });
      }

      if (testCredits <= 0) {
        throw new Error("You have no more test generation credits this month.");
      }

      // Decrement credits
      transaction.update(userRef, { testCredits: testCredits - 1 });
    });

    let passage = '';
    // 1. Get the passage from either URL or text
    if (values.sourceType === 'url' && values.sourceUrl) {
      passage = await loadFromUrl(values.sourceUrl);
    } else if (values.sourceType === 'text' && values.sourceText) {
      passage = values.sourceText;
    }

    if (!passage) {
      throw new Error('No content could be found from the provided source.');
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
      throw new Error(
        'The AI failed to generate questions. The provided content may be too short or unsuitable.'
      );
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
