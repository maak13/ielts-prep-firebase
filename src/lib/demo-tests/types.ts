
export type DemoQuestion = {
  id: string;
  type: 'True/False/Not Given' | 'MCQs' | 'Fill-in-the-blanks' | 'Matching tables' | 'Short-answer' | 'Flow-chart' | 'Diagram';
  // The main question text or instruction. Can include HTML for formatting.
  prompt: string; 
  // For MCQs
  options?: string[]; 
  // The correct answer. For MCQs, it could be the index or option letter.
  answer: string;
  // Explanation for the correct answer.
  rationale: string;
  // Optional image associated with the question (e.g., a diagram or flow chart)
  imageUrl?: string; 
};

export type DemoTest = {
  id: string;
  title: string;
  // The main reading passage. Can include HTML for tables or other formatting.
  passage: string; 
  questions: DemoQuestion[];
  timeLimit: number; // in minutes
};
