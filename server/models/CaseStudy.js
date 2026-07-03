import mongoose from 'mongoose';

const caseStudySchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  client: { type: String, required: true },
  industry: String,
  image: { type: String, default: '' },
  problem: { type: String, required: true },
  challenges: [String],
  implementation: { type: String, required: true },
  solution: { type: String, required: true },
  technologies: [String],
  outcome: { type: String, required: true },
  clientFeedback: String,
  clientAvatar: String,
  clientPosition: String,
  views: { type: Number, default: 0 },
  status: { type: String, enum: ['published', 'draft'], default: 'draft' },
  publishedAt: Date
}, { timestamps: true });

caseStudySchema.index({ title: 'text', client: 'text' });

const CaseStudy = mongoose.model('CaseStudy', caseStudySchema);
export default CaseStudy;
