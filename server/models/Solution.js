import mongoose from 'mongoose';

const solutionSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  category: { type: String, enum: ['service', 'training', 'event', 'industry'], required: true },
  description: { type: String, required: true },
  shortDescription: { type: String, maxlength: 200 },
  image: { type: String, default: '' },
  banner: { type: String, default: '' },
  features: [String],
  benefits: [String],
  duration: String,
  level: { type: String, enum: ['beginner', 'intermediate', 'advanced', 'all'], default: 'all' },
  eventDate: Date,
  location: String,
  technologies: [String],
  status: { type: String, enum: ['published', 'draft'], default: 'draft' },
  order: { type: Number, default: 0 },
  relatedContent: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Solution' }]
}, { timestamps: true });

solutionSchema.index({ title: 'text', description: 'text' });

const Solution = mongoose.model('Solution', solutionSchema);
export default Solution;
