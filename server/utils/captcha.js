import crypto from 'crypto';
import Captcha from '../models/Captcha.js';

export const generateCaptcha = async () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  let text = '';
  for (let i = 0; i < 5; i++) {
    text += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  const sessionId = crypto.randomUUID();
  const expiryMs = parseInt(process.env.CAPTCHA_EXPIRY) || 120000;

  await Captcha.create({
    sessionId,
    text,
    expiresAt: new Date(Date.now() + expiryMs)
  });

  return { sessionId, text };
};

export const verifyCaptcha = async (sessionId, userInput) => {
  const captcha = await Captcha.findOne({
    sessionId,
    isUsed: false,
    expiresAt: { $gt: new Date() }
  });

  if (!captcha) {
    return { valid: false, message: 'CAPTCHA expired or not found. Please refresh.' };
  }

  if (captcha.attempts >= 3) {
    await Captcha.updateOne({ _id: captcha._id }, { isUsed: true });
    return { valid: false, message: 'Too many CAPTCHA attempts. Please refresh.' };
  }

  if (captcha.text.toLowerCase() !== userInput.toLowerCase()) {
    await Captcha.updateOne({ _id: captcha._id }, { $inc: { attempts: 1 } });
    return { valid: false, message: 'CAPTCHA verification failed.' };
  }

  await Captcha.updateOne({ _id: captcha._id }, { isUsed: true });
  return { valid: true, message: 'CAPTCHA verified.' };
};
