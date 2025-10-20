import { config } from 'dotenv';
config();

import '@/ai/flows/generate-reading-test.ts';
import '@/ai/flows/reduce-hallucinations.ts';
import '@/ai/flows/provide-answer-keys-and-rationales.ts';