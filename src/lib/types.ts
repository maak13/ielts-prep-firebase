import type { GenerateReadingTestOutput, GenerateReadingTestInput } from '@/ai/flows/generate-reading-test';

export type Question = GenerateReadingTestOutput['questions'][0];
export type Test = {
    questions: GenerateReadingTestOutput['questions'];
    passage: string;
    timeLimit: number;
}
export type TestConfig = GenerateReadingTestInput;


export interface UserAnswers {
  [key: string]: string | { [key: string]: string };
}
