import mongoose from 'mongoose';

const captchaSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, unique: true },
  text: { type: String, required: true },
  expiresAt: { type: Date, required: true },
  isUsed: { type: Boolean, default: false },
  attempts: { type: Number, default: 0 }
}, { timestamps: true });

captchaSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const Captcha = mongoose.model('Captcha', captchaSchema);
export default Captcha;
