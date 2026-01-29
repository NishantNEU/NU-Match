import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding questions...');

  await prisma.question.createMany({
    data: [
      {
        text: 'What is your ideal first date?',
        type: 'multiple-choice',
        options: ['Coffee shop', 'Movie night', 'Outdoor adventure', 'Fancy dinner'],
        order: 1,
      },
      {
        text: 'How important is physical attraction to you? (1-5 scale)',
        type: 'scale',
        options: ['1', '2', '3', '4', '5'],
        order: 2,
      },
      {
        text: 'Describe your perfect weekend in one sentence.',
        type: 'text',
        options: null,
        order: 3,
      },
      {
        text: 'What quality do you value most in a partner?',
        type: 'multiple-choice',
        options: ['Sense of humor', 'Intelligence', 'Kindness', 'Ambition'],
        order: 4,
      },
      {
        text: 'How do you handle conflicts in a relationship?',
        type: 'multiple-choice',
        options: ['Talk it out immediately', 'Take time to cool down first', 'Avoid confrontation', 'Seek compromise'],
        order: 5,
      },
      {
        text: 'What is your love language?',
        type: 'multiple-choice',
        options: ['Words of affirmation', 'Quality time', 'Physical touch', 'Acts of service', 'Receiving gifts'],
        order: 6,
      },
      {
        text: 'How important is it that your partner shares your hobbies?',
        type: 'scale',
        options: ['1', '2', '3', '4', '5'],
        order: 7,
      },
      {
        text: 'What are you looking for?',
        type: 'multiple-choice',
        options: ['Serious relationship', 'Casual dating', 'Friendship first', 'Not sure yet'],
        order: 8,
      },
    ],
  });

  console.log('✅ Questions seeded successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });