import type { GenerateReadingTestOutput, GenerateReadingTestInput } from '@/ai/flows/generate-reading-test';

export type Question = GenerateReadingTestOutput['questions'][0];
export type Test = GenerateReadingTestOutput;
export type TestConfig = GenerateReadingTestInput;


export interface UserAnswers {
  [key: number]: string;
}
