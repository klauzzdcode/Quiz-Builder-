import axios from 'axios';

type PromiseType = {data: any, error: boolean, message: string }

// get quiz by id
export async function getQuiz(id: string): Promise<PromiseType> {
  const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/${id}`);
  return res.data;
}

// get all quizzes
export async function getQuizzes(): Promise<PromiseType> {
  const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}`);
  return res.data;
}

// create quiz
export async function createQuiz(data: {
    title: string, questions: {text: string, type: 'BOOLEAN' | 'INPUT' | 'CHECKBOX', variants: string[]}[]
}): Promise<PromiseType> {
  console.log(data);
  
  const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}`, data)
  return res.data;
}

// delete quiz by id
export async function deleteQuiz(id: string): Promise<PromiseType> {
  const res = await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/${id}`);
  return res.data;
}