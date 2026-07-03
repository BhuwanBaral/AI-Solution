import Feedback from '../models/Feedback.js';
import Quotation from '../models/Quotation.js';
import Solution from '../models/Solution.js';

export const submitFeedback = async (req, res, next) => {
  try {
    const { quotationRef, rating, comment } = req.body;

    if (!quotationRef || !rating || !comment) {
      return res.status(400).json({ success: false, message: 'Quotation ID, rating, and comment are required' });
    }

    const quotation = await Quotation.findOne({ referenceNumber: quotationRef.trim() });
    if (!quotation) {
      return res.status(404).json({ success: false, message: 'Invalid quotation ID. Please check and try again.' });
    }

    if (quotation.status !== 'replied') {
      return res.status(400).json({ success: false, message: 'Feedback can only be submitted for replied quotations.' });
    }

    const solution = await Solution.findOne({
      $or: [
        { title: quotation.solutionTitle },
        { title: { $regex: `^${quotation.solutionTitle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, $options: 'i' } },
        { slug: quotation.solutionTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') }
      ]
    });
    if (!solution) {
      return res.status(404).json({ success: false, message: 'Associated solution not found.' });
    }

    const existingFeedback = await Feedback.findOne({ quotationRef: quotationRef.trim(), solution: solution._id });
    if (existingFeedback) {
      return res.status(400).json({ success: false, message: 'You have already submitted feedback for this solution using this quotation ID.' });
    }

    const feedback = await Feedback.create({
      quotationRef: quotationRef.trim(),
      solution: solution._id,
      solutionTitle: solution.title,
      name: quotation.name,
      email: quotation.email,
      rating: Math.min(5, Math.max(1, parseInt(rating))),
      comment
    });

    res.status(201).json({ success: true, data: feedback, message: 'Thank you for your feedback!' });
  } catch (error) { next(error); }
};

export const getFeedbackBySolution = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const solution = await Solution.findOne({ slug });
    if (!solution) return res.status(404).json({ success: false, message: 'Solution not found' });

    const feedbacks = await Feedback.find({ solution: solution._id, status: 'approved' })
      .sort({ createdAt: -1 });

    const avgRating = feedbacks.length > 0
      ? (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(1)
      : 0;

    res.json({ success: true, data: { feedbacks, avgRating: parseFloat(avgRating), total: feedbacks.length } });
  } catch (error) { next(error); }
};

export const getAllFeedbacks = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = '', status = '' } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { solutionTitle: { $regex: search, $options: 'i' } },
        { quotationRef: { $regex: search, $options: 'i' } }
      ];
    }
    if (status) query.status = status;

    const total = await Feedback.countDocuments(query);
    const feedbacks = await Feedback.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: feedbacks,
      pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / limit) }
    });
  } catch (error) { next(error); }
};

export const updateFeedbackStatus = async (req, res, next) => {
  try {
    const feedback = await Feedback.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!feedback) return res.status(404).json({ success: false, message: 'Feedback not found' });
    res.json({ success: true, data: feedback });
  } catch (error) { next(error); }
};

export const deleteFeedback = async (req, res, next) => {
  try {
    const feedback = await Feedback.findByIdAndDelete(req.params.id);
    if (!feedback) return res.status(404).json({ success: false, message: 'Feedback not found' });
    res.json({ success: true, message: 'Feedback deleted successfully' });
  } catch (error) { next(error); }
};
