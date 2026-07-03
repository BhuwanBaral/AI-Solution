import { generateCaptcha, verifyCaptcha } from '../utils/captcha.js';

export const createCaptcha = async (req, res, next) => {
  try {
    const captcha = await generateCaptcha();
    res.json({ success: true, data: { sessionId: captcha.sessionId, text: captcha.text } });
  } catch (error) { next(error); }
};

export const validateCaptcha = async (req, res, next) => {
  try {
    const { sessionId, text } = req.body;
    if (!sessionId || !text) {
      return res.status(400).json({ success: false, message: 'CAPTCHA sessionId and text are required' });
    }
    const result = await verifyCaptcha(sessionId, text);
    res.json({ success: result.valid, message: result.message });
  } catch (error) { next(error); }
};
