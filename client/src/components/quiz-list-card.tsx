'use client'

import React from 'react'
import { Button } from './ui/button'
import { useRouter } from 'next/navigation'
import {deleteQuiz} from '@/lib/api';
import { Trash2 } from 'lucide-react'
import { toast } from 'sonner';

const QuizListCard = ({title, questionsNumber, quizId}: {title: string, quizId: string,  questionsNumber: number}) => {
    const router = useRouter();  
    const removeQuiz = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        await deleteQuiz(quizId)
        toast("Quiz deleted !")
        router.refresh()
    }
    return (
        <li onClick={()=>{router.push(`/quizzes/${quizId}`)}} className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4 flex gap-2 items-center justify-between relative group transition hover:shadow-lg cursor-pointer">
            <div className="text-center w-full">
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {title}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-300">
                Number of questions: {questionsNumber}
            </p>
            </div>
            <Button onClick={(e)=> {removeQuiz(e)}} variant={"destructive"}>
                Delete <Trash2/>
            </Button>
        </li>
    )
}

export default QuizListCard