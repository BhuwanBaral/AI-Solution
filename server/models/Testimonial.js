import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema({
  clientName: { type: String, required: true, trim: true },
  position: { type: String, trim: true },
  company: { type: String, trim: true },
  image: { type: String, default: '' },
  rating: { type: Number, required: true, min: 1, max: 5 },
  content: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  order: { type: Number, default: 0 }
}, { timestamps: true });

const Testimonial = mongoose.model('Testimonial', testimonialSchema);
export default Testimonial;
