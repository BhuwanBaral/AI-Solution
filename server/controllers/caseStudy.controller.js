import CaseStudy from '../models/CaseStudy.js';

const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const getCaseStudies = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status = 'published', search = '' } = req.query;
    const query = {};
    if (req.user) { if (status) query.status = status; } else { query.status = 'published'; }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { client: { $regex: search, $options: 'i' } }
      ];
    }

    const total = await CaseStudy.countDocuments(query);
    const caseStudies = await CaseStudy.find(query).sort({ publishedAt: -1 }).skip((page - 1) * limit).limit(parseInt(limit));
    res.json({ success: true, data: caseStudies, pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / limit) } });
  } catch (error) { next(error); }
};

export const getCaseStudy = async (req, res, next) => {
  try {
    const caseStudy = await CaseStudy.findOne({ slug: req.params.slug });
    if (!caseStudy) return res.status(404).json({ success: false, message: 'Case study not found' });
    caseStudy.views += 1;
    await caseStudy.save({ validateBeforeSave: false });
    res.json({ success: true, data: caseStudy });
  } catch (error) { next(error); }
};

export const createCaseStudy = async (req, res, next) => {
  try {
    const data = { ...req.body, slug: req.body.slug || slugify(req.body.title) };
    if (data.status === 'published') data.publishedAt = new Date();
    const caseStudy = await CaseStudy.create(data);
    res.status(201).json({ success: true, data: caseStudy, message: 'Case study created successfully' });
  } catch (error) { next(error); }
};

export const updateCaseStudy = async (req, res, next) => {
  try {
    if (req.body.title && !req.body.slug) req.body.slug = slugify(req.body.title);
    const caseStudy = await CaseStudy.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!caseStudy) return res.status(404).json({ success: false, message: 'Case study not found' });
    res.json({ success: true, data: caseStudy, message: 'Case study updated successfully' });
  } catch (error) { next(error); }
};

export const deleteCaseStudy = async (req, res, next) => {
  try {
    const caseStudy = await CaseStudy.findByIdAndDelete(req.params.id);
    if (!caseStudy) return res.status(404).json({ success: false, message: 'Case study not found' });
    res.json({ success: true, message: 'Case study deleted successfully' });
  } catch (error) { next(error); }
};
