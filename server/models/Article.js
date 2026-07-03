import mongoose from 'mongoose';

const articleSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true },
  summary: { type: String, maxlength: 500 },
  image: { type: String, default: '' },
  tags: [String],
  readingTime: { type: Number, default: 5 },
  views: { type: Number, default: 0 },
  status: { type: String, enum: ['published', 'draft'], default: 'draft' },
  publishedAt: Date,
  relatedArticles: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Article' }]
}, { timestamps: true });

articleSchema.index({ title: 'text', content: 'text', tags: 'text' });

const Article = mongoose.model('Article', articleSchema);
export default Article;
