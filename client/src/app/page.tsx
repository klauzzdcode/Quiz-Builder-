import QuizList from "@/components/quiz-list";
import { getQuizzes } from "@/lib/api";
import { quizType } from "@/types/quiz";

export default async function Home() {
  const quizzes: quizType[] = (await getQuizzes()).data;
  return (
    <section className="w-full flex items-center justify-center p-6">
      <QuizList quizzes={quizzes}/>
    </section>
  );
}
