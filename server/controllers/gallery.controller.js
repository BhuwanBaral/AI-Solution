import Gallery from '../models/Gallery.js';

export const getGalleryItems = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, category = '', active = '' } = req.query;
    const query = {};
    if (category) query.category = category;
    if (active) query.isActive = active === 'true';
    else if (!req.user) query.isActive = true;

    const total = await Gallery.countDocuments(query);
    const items = await Gallery.find(query).sort({ order: 1, createdAt: -1 }).skip((page - 1) * limit).limit(parseInt(limit));
    res.json({ success: true, data: items, pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / limit) } });
  } catch (error) { next(error); }
};

export const getGalleryItem = async (req, res, next) => {
  try {
    const item = await Gallery.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Gallery item not found' });
    res.json({ success: true, data: item });
  } catch (error) { next(error); }
};

export const createGalleryItem = async (req, res, next) => {
  try {
    const item = await Gallery.create(req.body);
    res.status(201).json({ success: true, data: item, message: 'Gallery item created successfully' });
  } catch (error) { next(error); }
};

export const updateGalleryItem = async (req, res, next) => {
  try {
    const item = await Gallery.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ success: false, message: 'Gallery item not found' });
    res.json({ success: true, data: item, message: 'Gallery item updated successfully' });
  } catch (error) { next(error); }
};

export const deleteGalleryItem = async (req, res, next) => {
  try {
    const item = await Gallery.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Gallery item not found' });
    res.json({ success: true, message: 'Gallery item deleted successfully' });
  } catch (error) { next(error); }
};
