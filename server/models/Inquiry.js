import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema({
  referenceNumber: { type: String, required: true, unique: true },
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  phone: { type: String, trim: true },
  subject: { type: String, required: true, trim: true },
  message: { type: String, required: true },
  status: { type: String, enum: ['unread', 'read', 'replied', 'archived'], default: 'unread' },
  adminReply: { type: String },
  repliedAt: Date,
  repliedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  ipAddress: String,
  captchaSession: String
}, { timestamps: true });

inquirySchema.index({ name: 'text', email: 'text', subject: 'text', message: 'text' });

const Inquiry = mongoose.model('Inquiry', inquirySchema);
export default Inquiry;
