export type DemoQuestion = {
  id: string;
  type: 'True/False/Not Given' | 'MCQs' | 'Fill-in-the-blanks' | 'MatchingTable' | 'Short-answer';
  prompt: string;
  options?: string[]; // For MCQs
  table?: { // For MatchingTable
    statements: string[];
    options: string[];
  };
  // For fill-in-the-blanks with a passage
  passage?: string;
  sentences?: string[];
  answers?: string[];
  
  answer: string | string[]; // String for single answers, array for multi-part questions
  rationale: string;
  imageUrl?: string;
  statements?: string[];
};

export type DemoTestPart = {
    id: string;
    title: string;
    passage: {
        title: string;
        imageId?: string;
        content: string;
    };
    questions: DemoQuestion[];
}

export type DemoTest = {
  id: string;
  title: string;
  timeLimit: number; // in minutes
  parts: DemoTestPart[];
};
