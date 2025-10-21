
import type { DemoTest } from './types';

export const demoTest1: DemoTest = {
  id: 'demo-1',
  title: 'IELTS Demo Test 1',
  timeLimit: 20,
  passage: `
    <h3 class="font-bold text-lg mb-4">Reading Passage 1</h3>
    <p class="mb-4">
      Paste your full reading passage for Demo Test 1 here. You can use HTML tags like &lt;p&gt;, &lt;strong&gt;, or even &lt;table&gt; if you need to format tables.
    </p>
    <p>
      For example, this is a <strong>bolded</strong> word. This structure allows for rich text formatting.
    </p>
  `,
  questions: [
    {
      id: 'q1',
      type: 'True/False/Not Given',
      prompt: 'The first sample question text goes here.',
      answer: 'True',
      rationale: 'Provide the rationale for why the answer is True, citing the text.',
    },
    {
      id: 'q2',
      type: 'MCQs',
      prompt: 'This is a multiple-choice question. What is the capital of France?',
      options: [
        'London',
        'Berlin',
        'Paris',
        'Madrid',
      ],
      answer: 'C',
      rationale: 'Paris is the capital of France as it is a widely known fact.',
    },
    {
      id: 'q3',
      type: 'Fill-in-the-blanks',
      prompt: 'Complete the sentence: The quick brown fox jumps over the lazy ____.',
      answer: 'dog',
      rationale: 'This is a classic pangram used for testing typewriters.',
    },
    {
        id: 'q4',
        type: 'Flow-chart',
        prompt: 'The diagram below shows the process of making coffee. Complete the flow chart.',
        // For images, place them in 'public/images/demo-tests/' folder
        // and reference them here.
        imageUrl: '/images/demo-tests/your-flow-chart-image.png', 
        answer: '1. Roasting 2. Grinding 3. Brewing',
        rationale: 'The flow chart shows these three distinct stages in coffee production.'
    }
  ],
};
