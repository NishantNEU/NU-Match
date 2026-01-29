import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getQuestions = async (req, res) => {
  try {
    const questions = await prisma.question.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' },
      select: {
        id: true,
        text: true,
        type: true,
        options: true,
        order: true,
      },
    });

    res.json({ questions });
  } catch (error) {
    console.error('Get questions error:', error);
    res.status(500).json({ error: 'Failed to fetch questions' });
  }
};

export const submitAnswers = async (req, res) => {
  try {
    const { answers } = req.body; // Array of { questionId, answer }

    if (!Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ error: 'Invalid answers format' });
    }

    // Check if user already submitted
    const existingAnswers = await prisma.answer.findFirst({
      where: { userId: req.user.id },
    });

    if (existingAnswers) {
      return res.status(400).json({ error: 'Answers already submitted' });
    }

    // Validate all question IDs exist
    const questionIds = answers.map((a) => a.questionId);
    const validQuestions = await prisma.question.findMany({
      where: { id: { in: questionIds }, isActive: true },
    });

    if (validQuestions.length !== answers.length) {
      return res.status(400).json({ error: 'Invalid question IDs' });
    }

    // Create all answers atomically
    await prisma.answer.createMany({
      data: answers.map((a) => ({
        userId: req.user.id,
        questionId: a.questionId,
        answer: String(a.answer),
      })),
    });

    res.status(201).json({ message: 'Answers submitted successfully' });
  } catch (error) {
    console.error('Submit answers error:', error);
    res.status(500).json({ error: 'Failed to submit answers' });
  }
};

export const getUserAnswers = async (req, res) => {
  try {
    const answers = await prisma.answer.findMany({
      where: { userId: req.user.id },
      include: {
        question: {
          select: { text: true, type: true },
        },
      },
    });

    res.json({ answers });
  } catch (error) {
    console.error('Get answers error:', error);
    res.status(500).json({ error: 'Failed to fetch answers' });
  }
};