import Inquiry from '../models/Inquiry.js';
import Article from '../models/Article.js';
import CaseStudy from '../models/CaseStudy.js';
import User from '../models/User.js';
import Solution from '../models/Solution.js';
import Testimonial from '../models/Testimonial.js';
import Gallery from '../models/Gallery.js';
import ActivityLog from '../models/ActivityLog.js';

export const getDashboardStats = async (req, res, next) => {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);

    const [
      totalInquiries, monthlyInquiries, weeklyInquiries, lastMonthInquiries,
      totalArticles, totalCaseStudies, totalUsers,
      totalGallery, totalTestimonials, totalSolutions
    ] = await Promise.all([
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ createdAt: { $gte: startOfMonth } }),
      Inquiry.countDocuments({ createdAt: { $gte: startOfWeek } }),
      Inquiry.countDocuments({ createdAt: { $gte: startOfLastMonth, $lte: endOfLastMonth } }),
      Article.countDocuments(),
      CaseStudy.countDocuments(),
      User.countDocuments(),
      Gallery.countDocuments(),
      Testimonial.countDocuments(),
      Solution.countDocuments()
    ]);

    const recentInquiries = await Inquiry.find().sort({ createdAt: -1 }).limit(5);
    const recentActivities = await ActivityLog.find().populate('user', 'fullName').sort({ createdAt: -1 }).limit(8);

    const monthlyStats = await Inquiry.aggregate([
      { $match: { createdAt: { $gte: new Date(now.getFullYear(), 0, 1) } } },
      { $group: { _id: { $month: '$createdAt' }, count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);

    const topArticles = await Article.find({ status: 'published' }).sort({ views: -1 }).limit(5).select('title views readingTime');
    const articleViewsTotal = await Article.aggregate([
      { $group: { _id: null, total: { $sum: '$views' } } }
    ]);

    const publishedSolutions = await Solution.countDocuments({ status: 'published' });
    const draftSolutions = totalSolutions - publishedSolutions;

    res.json({
      success: true,
      data: {
        stats: {
          totalInquiries, monthlyInquiries, weeklyInquiries,
          totalArticles, totalCaseStudies, totalUsers,
          totalGallery, totalTestimonials, totalSolutions,
          publishedSolutions, draftSolutions,
          totalViews: articleViewsTotal[0]?.total || 0,
          lastMonthInquiries,
          monthlyChange: lastMonthInquiries > 0 ? Math.round(((monthlyInquiries - lastMonthInquiries) / lastMonthInquiries) * 100) : 0
        },
        recentInquiries,
        recentActivities,
        monthlyStats,
        topArticles
      }
    });
  } catch (error) { next(error); }
};
