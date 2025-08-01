'use client';
import { createQuiz } from '@/lib/api';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

// types
type QuestionType = 'BOOLEAN' | 'INPUT' | 'CHECKBOX';
type Question = {
id: string;
type: QuestionType;
text: string;
variants: string[];
};

export default function CreateQuizPage() {
    const router = useRouter()
    const [title, setTitle] = useState('');
    const [questions, setQuestions] = useState<Question[]>([
        { id: crypto.randomUUID(), type: 'INPUT', text: '', variants: [] },
    ]);
    const [loading, setLoading] = useState(false);

    // Update question text
    const updateQuestionText = (id: string, value: string) => {
        setQuestions(qs =>
        qs.map(q => (q.id === id ? { ...q, text: value } : q))
        );
    };

    // Update question type and reset variants if needed
    const updateQuestionType = (id: string, value: QuestionType) => {
        setQuestions(qs =>
        qs.map(q =>
            q.id === id
            ? { ...q, type: value, variants: value === 'CHECKBOX' ? q.variants : [] }
            : q
        )
        );
    };

    // Add new variant for checkbox question
    const addVariant = (id: string) => {
        setQuestions(qs =>
        qs.map(q =>
            q.id === id ? { ...q, variants: [...q.variants, ''] } : q
        )
        );
    };

    // Update variant text
    const updateVariant = (questionId: string, index: number, value: string) => {
        setQuestions(qs =>
        qs.map(q => {
            if (q.id === questionId) {
            const newVariants = [...q.variants];
            newVariants[index] = value;
            return { ...q, variants: newVariants };
            }
            return q;
        })
        );
    };

    // Remove variant
    const removeVariant = (questionId: string, index: number) => {
        setQuestions(qs =>
        qs.map(q => {
            if (q.id === questionId) {
            const newVariants = q.variants.filter((_, i) => i !== index);
            return { ...q, variants: newVariants };
            }
            return q;
        })
        );
    };

    // Add new question
    const addQuestion = () => {
        setQuestions(qs => [
        ...qs,
        { id: crypto.randomUUID(), type: 'INPUT', text: '', variants: [] },
        ]);
    };

    // Remove question
    const removeQuestion = (id: string) => {
        setQuestions(qs => qs.filter(q => q.id !== id));
    };

    // Handle submit
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
        // quiz   
        const data = {
            title,
            questions: questions
            .filter(q => q.text.trim() !== '')
            .map(q => ({
                text: q.text.trim(),
                type: q.type,
                variants:
                q.type === 'CHECKBOX'
                    ? q.variants
                        .filter(v => v.trim() !== '')
                    : [],
            })),
        };

        await createQuiz(data)
        } catch (error) {
            toast("Something went wrong")
        } finally {
            toast("Successfully Created Quiz")
            setLoading(false);
            router.refresh()
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center px-4 py-10">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-3xl bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg"
            >
                <h1 className="text-3xl font-semibold mb-6 text-gray-900 dark:text-white">
                    Create New Quiz
                </h1>

                {/* Quiz Title */}
                <label className="block mb-6">
                <span className="text-gray-700 dark:text-gray-300 font-medium mb-2 block">
                    Quiz Title
                </span>
                <input
                    type="text"
                    required
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder="Enter your quiz title"
                    className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-3 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
                </label>

                {/* Questions */}
                <div className="mb-8">
                <span className="block text-gray-700 dark:text-gray-300 font-medium mb-4">
                    Questions
                </span>

                <div className="flex flex-col gap-8">
                    {questions.map((q, idx) => (
                    <div
                        key={q.id}
                        className="border border-gray-300 dark:border-gray-600 rounded-xl p-4 bg-gray-50 dark:bg-gray-700"
                    >
                        <div className="flex justify-between items-center mb-3">
                        <label className="flex-1">
                            <span className="block text-gray-600 dark:text-gray-300 font-semibold mb-1">
                            Question {idx + 1} Text
                            </span>
                            <input
                            type="text"
                            required
                            value={q.text}
                            onChange={e => updateQuestionText(q.id, e.target.value)}
                            placeholder="Enter the question"
                            className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            />
                        </label>

                        <button
                            type="button"
                            onClick={() => removeQuestion(q.id)}
                            className="ml-4 text-red-500 hover:text-red-600 transition text-2xl font-bold select-none"
                            aria-label="Remove question"
                        >
                            &times;
                        </button>
                        </div>

                        {/* Question Type */}
                        <div className="mb-4 w-full">
                        <label className="block text-gray-600 dark:text-gray-300 font-semibold mb-1">
                            Question Type
                        </label>
                        <select
                            value={q.type}
                            onChange={e =>
                            updateQuestionType(q.id, e.target.value as QuestionType)
                            }
                            className="rounded-lg w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                        >
                            <option value="INPUT">Input (Short Answer)</option>
                            <option value="BOOLEAN">Boolean (True / False)</option>
                            <option value="CHECKBOX">Checkbox (Multiple Choice)</option>
                        </select>
                        </div>

                        {/* Variants for checkbox type */}
                        {q.type === 'CHECKBOX' && (
                        <div>
                            <label className="block text-gray-600 dark:text-gray-300 font-semibold mb-2">
                            Variants (Answer Options)
                            </label>
                            <div className="flex flex-col gap-3">
                            {q.variants.map((variant, i) => (
                                <div key={i} className="flex items-center gap-3">
                                <input
                                    type="text"
                                    required
                                    value={variant}
                                    onChange={e =>
                                    updateVariant(q.id, i, e.target.value)
                                    }
                                    placeholder={`Option ${i + 1}`}
                                    className="flex-grow rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                                />
                                <button
                                    type="button"
                                    onClick={() => removeVariant(q.id, i)}
                                    className="text-red-500 hover:text-red-600 transition text-xl font-bold select-none"
                                    aria-label="Remove variant"
                                >
                                    &times;
                                </button>
                                </div>
                            ))}

                            <button
                                type="button"
                                onClick={() => addVariant(q.id)}
                                className="mt-2 text-blue-600 hover:text-blue-700 font-semibold text-sm"
                            >
                                + Add Variant
                            </button>
                            </div>
                        </div>
                        )}
                    </div>
                    ))}
                </div>

                <button
                    type="button"
                    onClick={addQuestion}
                    className="mt-6 inline-block text-blue-600 hover:text-blue-700 font-semibold"
                >
                    + Add Question
                </button>
                </div>

                {/* Submit Button */}
                <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition"
                >
                {loading ? 'Creating...' : 'Create Quiz'}
                </button>
            </form>
        </div>
    );
}
