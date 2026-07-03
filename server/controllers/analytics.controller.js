import Analytics from '../models/Analytics.js';

export const trackPageView = async (req, res, next) => {
  try {
    const { page, path } = req.body;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    await Analytics.findOneAndUpdate(
      { path, date: today },
      { $inc: { views: 1 }, $setOnInsert: { page, referrer: req.get('Referrer'), ip: req.ip } },
      { upsert: true }
    );

    res.json({ success: true });
  } catch (error) { next(error); }
};

export const getAnalytics = async (req, res, next) => {
  try {
    const { days = 30 } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    const pageViews = await Analytics.find({ date: { $gte: startDate } }).sort({ date: 1 });
    const totalPages = await Analytics.aggregate([
      { $match: { date: { $gte: startDate } } },
      { $group: { _id: '$path', views: { $sum: '$views' } } },
      { $sort: { views: -1 } },
      { $limit: 10 }
    ]);

    const totalViews = pageViews.reduce((sum, p) => sum + p.views, 0);

    res.json({ success: true, data: { pageViews, totalPages, totalViews } });
  } catch (error) { next(error); }
};
