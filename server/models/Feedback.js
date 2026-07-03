import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema({
  quotationRef: { type: String, required: true, trim: true },
  solution: { type: mongoose.Schema.Types.ObjectId, ref: 'Solution', required: true },
  solutionTitle: { type: String, required: true },
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true, trim: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'approved' }
}, { timestamps: true });

feedbackSchema.index({ solution: 1, status: 1 });
feedbackSchema.index({ quotationRef: 1 });

const Feedback = mongoose.model('Feedback', feedbackSchema);
export default Feedback;
