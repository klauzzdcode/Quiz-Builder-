import { getQuiz } from '@/lib/api';
import { quizType } from '@/types/quiz';
import { notFound } from 'next/navigation';

// types
type Question = {
  text: string;
  type: 'input' | 'boolean' | 'checkbox';
  variants?: string[];
};

export default async function QuizPage({ params }: { params: { id: string } }) {
  const quiz: quizType = (await getQuiz(params.id)).data;
  if (!quiz) return notFound();
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 text-gray-900 dark:text-white">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">{quiz.title}</h1>

        <form className="space-y-8">
          {quiz.questions.map((question, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
              <p className="text-lg font-semibold mb-4">{index + 1}. {question.text}</p>

              {question.type === 'INPUT' && (
                <input
                  type="text"
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-2 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  placeholder="Type your answer..."
                />
              )}

              {question.type === 'BOOLEAN' && (
                <div className="flex gap-6">
                  <label className="flex items-center gap-2">
                    <input type="radio" name={`bool-${index}`} value="true" className="accent-blue-600" />
                    <span>True</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name={`bool-${index}`} value="false" className="accent-blue-600" />
                    <span>False</span>
                  </label>
                </div>
              )}

              {question.type === 'CHECKBOX' && (
                <div className="flex flex-col gap-2">
                  {question.variants?.map((variant, index) => (
                    <label key={index} className="flex items-center gap-2">
                      <input type="checkbox" value={variant.text} className="accent-blue-600" />
                      <span>{variant.text}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          ))}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition"
          >
            Submit Answers
          </button>
        </form>
      </div>
    </div>
  );
}
