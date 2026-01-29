import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createProfile = async (req, res) => {
  try {
    const { name, gender, preferredGenders, year, major } = req.body;

    // Check if profile already exists
    if (req.user.profile) {
      return res.status(400).json({ error: 'Profile already exists' });
    }

    const profile = await prisma.profile.create({
      data: {
        userId: req.user.id,
        name,
        gender,
        preferredGenders,
        year,
        major,
        isComplete: true,
      },
    });

    res.status(201).json({ message: 'Profile created successfully', profile });
  } catch (error) {
    console.error('Profile creation error:', error);
    res.status(500).json({ error: 'Failed to create profile' });
  }
};

export const getProfile = async (req, res) => {
  if (!req.user.profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  res.json({ profile: req.user.profile });
};

export const updateProfile = async (req, res) => {
  try {
    const { name, gender, preferredGenders, year, major } = req.body;

    const profile = await prisma.profile.update({
      where: { userId: req.user.id },
      data: { name, gender, preferredGenders, year, major },
    });

    res.json({ message: 'Profile updated', profile });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
};