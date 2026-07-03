import mongoose from 'mongoose';

const analyticsSchema = new mongoose.Schema({
  page: { type: String, required: true },
  path: { type: String, required: true },
  views: { type: Number, default: 0 },
  uniqueVisitors: { type: Number, default: 0 },
  date: { type: Date, required: true },
  referrer: String,
  userAgent: String,
  ip: String
}, { timestamps: true });

analyticsSchema.index({ path: 1, date: 1 });

const Analytics = mongoose.model('Analytics', analyticsSchema);
export default Analytics;
