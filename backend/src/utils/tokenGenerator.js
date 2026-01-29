import crypto from 'crypto';

export const generateVerificationToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

export const generateTokenExpiry = () => {
  // Token valid for 24 hours
  return new Date(Date.now() + 24 * 60 * 60 * 1000);
};