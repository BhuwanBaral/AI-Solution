import mongoose from 'mongoose';

const quotationSchema = new mongoose.Schema({
  referenceNumber: { type: String, required: true, unique: true },
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  phone: { type: String, trim: true },
  company: { type: String, trim: true },
  solutionTitle: { type: String, required: true, trim: true },
  requirements: { type: String, required: true },
  companySize: { type: String, trim: true },
  timeline: { type: String, trim: true },
  status: { type: String, enum: ['unread', 'read', 'replied', 'archived'], default: 'unread' },
  adminReply: { type: String },
  repliedAt: Date,
  repliedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  ipAddress: String
}, { timestamps: true });

quotationSchema.index({ name: 'text', email: 'text', company: 'text', solutionTitle: 'text', requirements: 'text' });

const Quotation = mongoose.model('Quotation', quotationSchema);
export default Quotation;
