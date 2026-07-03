import Solution from '../models/Solution.js';

const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const getSolutions = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, category = '', status = 'published', search = '' } = req.query;
    const query = {};
    if (category) query.category = category;
    if (req.user) { delete query.status; if (status) query.status = status; } else { query.status = 'published'; }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const total = await Solution.countDocuments(query);
    const solutions = await Solution.find(query).sort({ order: 1, createdAt: -1 }).skip((page - 1) * limit).limit(parseInt(limit));
    res.json({ success: true, data: solutions, pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / limit) } });
  } catch (error) { next(error); }
};

export const getSolution = async (req, res, next) => {
  try {
    const solution = await Solution.findOne({ slug: req.params.slug }).populate('relatedContent', 'title slug image category');
    if (!solution) return res.status(404).json({ success: false, message: 'Solution not found' });
    res.json({ success: true, data: solution });
  } catch (error) { next(error); }
};

export const getSolutionById = async (req, res, next) => {
  try {
    const solution = await Solution.findById(req.params.id);
    if (!solution) return res.status(404).json({ success: false, message: 'Solution not found' });
    res.json({ success: true, data: solution });
  } catch (error) { next(error); }
};

export const createSolution = async (req, res, next) => {
  try {
    const data = { ...req.body, slug: req.body.slug || slugify(req.body.title) };
    const solution = await Solution.create(data);
    res.status(201).json({ success: true, data: solution, message: 'Solution created successfully' });
  } catch (error) { next(error); }
};

export const updateSolution = async (req, res, next) => {
  try {
    if (req.body.title && !req.body.slug) req.body.slug = slugify(req.body.title);
    const solution = await Solution.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!solution) return res.status(404).json({ success: false, message: 'Solution not found' });
    res.json({ success: true, data: solution, message: 'Solution updated successfully' });
  } catch (error) { next(error); }
};

export const deleteSolution = async (req, res, next) => {
  try {
    const solution = await Solution.findByIdAndDelete(req.params.id);
    if (!solution) return res.status(404).json({ success: false, message: 'Solution not found' });
    res.json({ success: true, message: 'Solution deleted successfully' });
  } catch (error) { next(error); }
};
