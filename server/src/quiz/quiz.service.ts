import { Injectable } from '@nestjs/common';
import { Prisma } from 'generated/prisma';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class QuizService {
  constructor(private readonly databaseService: DatabaseService){}

  async create(createQuizDto: Prisma.QuizCreateInput) {
    await this.databaseService.quiz.create({
      data: {
        title: createQuizDto.title,
        questions: {
          create: createQuizDto.questions.map((question) => ({
            text: question.text,
            type: question.type,
            variants: question.variants.length
              ? {
                  create: question.variants.map((variantText) => ({
                    text: variantText,
                  })),
                }
              : undefined,
          })),
        },
      },
      include: {
        questions: {
          include: { variants: true },
        },
      },
    });

    return {data: null, error: false, message: "Quiz created !"}
  }

  async findAll() {
    const quizzes = await this.databaseService.quiz.findMany({include: {questions: {include: {variants: true}}}});
    return {data: quizzes, error: false, message: "Data retrieved !"}
  }

  async findOne(id: string) {
    const quiz = await this.databaseService.quiz.findUnique({where: {id}, include: {questions: {include: {variants: true}}}});
    if(!quiz) return {data: null, error: false, message: "Not found !"}
    return {data: quiz, error: false, message: "Data retrieved !"}
  }

  async remove(id: string) {
    await this.databaseService.quiz.delete({where: {id}})
    return {data: null, error: false, message: "Quiz removed !"}
  }
}
