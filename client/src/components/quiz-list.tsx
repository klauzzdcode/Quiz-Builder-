import React from "react";
import QuizListCard from "./quiz-list-card";
import { quizType } from "@/types/quiz";

const QuizList = ({quizzes}: {quizzes: quizType[]}) => {
  return (
    <ul className="w-full flex flex-wrap items-center justify-center gap-4 p-4">
      {quizzes.map((quiz)=>
        <QuizListCard key={quiz.id} quizId={quiz.id} title={quiz.title} questionsNumber={quiz.questions.length}/>
      )}
    </ul>
  );
};

export default QuizList;
