import Article from '../models/Article.js';

const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const getArticles = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status = 'published', search = '', tag = '' } = req.query;
    const query = {};
    if (req.user) { if (status) query.status = status; } else { query.status = 'published'; }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } }
      ];
    }
    if (tag) query.tags = { $in: [tag] };

    const total = await Article.countDocuments(query);
    const articles = await Article.find(query).populate('author', 'fullName avatar').sort({ publishedAt: -1, createdAt: -1 }).skip((page - 1) * limit).limit(parseInt(limit));
    res.json({ success: true, data: articles, pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / limit) } });
  } catch (error) { next(error); }
};

export const getArticle = async (req, res, next) => {
  try {
    const article = await Article.findOne({ slug: req.params.slug }).populate('author', 'fullName avatar');
    if (!article) return res.status(404).json({ success: false, message: 'Article not found' });
    article.views += 1;
    await article.save({ validateBeforeSave: false });
    res.json({ success: true, data: article });
  } catch (error) { next(error); }
};

export const createArticle = async (req, res, next) => {
  try {
    const data = { ...req.body, author: req.user._id, slug: req.body.slug || slugify(req.body.title) };
    if (data.status === 'published') data.publishedAt = new Date();
    const article = await Article.create(data);
    res.status(201).json({ success: true, data: article, message: 'Article created successfully' });
  } catch (error) { next(error); }
};

export const updateArticle = async (req, res, next) => {
  try {
    if (req.body.title && !req.body.slug) req.body.slug = slugify(req.body.title);
    if (req.body.status === 'published' && !req.body.publishedAt) req.body.publishedAt = new Date();
    const article = await Article.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!article) return res.status(404).json({ success: false, message: 'Article not found' });
    res.json({ success: true, data: article, message: 'Article updated successfully' });
  } catch (error) { next(error); }
};

export const deleteArticle = async (req, res, next) => {
  try {
    const article = await Article.findByIdAndDelete(req.params.id);
    if (!article) return res.status(404).json({ success: false, message: 'Article not found' });
    res.json({ success: true, message: 'Article deleted successfully' });
  } catch (error) { next(error); }
};
