export type quizType = {
  id: string;
  title: string;
  questions: {
    text: string;
    type: 'INPUT' | 'CHECKBOX' | 'BOOLEAN';
    variants: {id: string, text: string, questionId: string};
  }[];
}