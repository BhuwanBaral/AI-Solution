import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, Clock, MapPin, Calendar, Star, MessageSquare } from 'lucide-react';
import SEO from '../components/shared/SEO';
import api from '../config/api';

export default function SolutionDetail() {
  const { slug } = useParams();
  const [solution, setSolution] = useState(null);
  const [loading, setLoading] = useState(true);
  const [feedbackData, setFeedbackData] = useState({ feedbacks: [], avgRating: 0, total: 0 });

  useEffect(() => {
    setLoading(true);
    api.get(`/solutions/${slug}`).then(r => setSolution(r.data.data)).catch(() => {}).finally(() => setLoading(false));
  }, [slug]);

  useEffect(() => {
    api.get(`/feedbacks/solution/${slug}`).then(r => setFeedbackData(r.data.data)).catch(() => {});
  }, [slug]);

  if (loading) return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-20">
      <div className="max-w-4xl mx-auto px-4 py-16 animate-pulse space-y-6">
        <div className="h-8 bg-gray-100 dark:bg-gray-800 rounded w-1/3" />
        <div className="h-64 bg-gray-100 dark:bg-gray-800 rounded-2xl" />
        <div className="space-y-3">
          <div className="h-4 bg-gray-100 dark:bg-gray-800 rounded w-full" />
          <div className="h-4 bg-gray-100 dark:bg-gray-800 rounded w-5/6" />
        </div>
      </div>
    </div>
  );

  if (!solution) return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-20 flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Solution not found</h2>
        <Link to="/solutions" className="btn-primary cursor-pointer">Back to Solutions</Link>
      </div>
    </div>
  );

  return (
    <>
      <SEO title={`${solution.title} - AI Solutions`} description={solution.shortDescription || solution.description?.substring(0, 160)} />

      <section className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Link to="/solutions" className="inline-flex items-center gap-2 text-sm text-orange-500 hover:text-orange-600 mb-6 cursor-pointer font-medium"><ArrowLeft size={16} /> Back to Solutions</Link>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">{solution.title}</motion.h1>
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-orange-50 dark:bg-orange-900/20 text-orange-600 capitalize">{solution.category}</span>
            {solution.level && <span className="px-3 py-1 text-xs font-medium rounded-full bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 capitalize">{solution.level}</span>}
            {solution.duration && <span className="flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400"><Clock size={12} /> {solution.duration}</span>}
            {solution.location && <span className="flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400"><MapPin size={12} /> {solution.location}</span>}
            {solution.eventDate && <span className="flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400"><Calendar size={12} /> {new Date(solution.eventDate).toLocaleDateString()}</span>}
            {feedbackData.total > 0 && (
              <span className="flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600">
                <Star size={12} className="fill-yellow-400" /> {feedbackData.avgRating} ({feedbackData.total})
              </span>
            )}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {solution.image && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-10 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800">
              <img src={solution.image} alt={solution.title} className="w-full h-64 md:h-80 object-cover" />
            </motion.div>
          )}

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-8 mb-8">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Overview</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">{solution.description}</p>
          </motion.div>

          {solution.features?.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-8 mb-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Features</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {solution.features.map((f, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300">{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {solution.benefits?.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-8 mb-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Benefits</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {solution.benefits.map((b, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300">{b}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {solution.technologies?.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-8 mb-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Technologies</h2>
              <div className="flex flex-wrap gap-2">
                {solution.technologies.map((t, i) => (
                  <span key={i} className="px-3 py-1.5 text-sm font-medium rounded-lg bg-orange-50 dark:bg-orange-900/20 text-orange-600">{t}</span>
                ))}
              </div>
            </motion.div>
          )}

          {/* Leave Feedback CTA */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-card p-8 mb-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Have you used this solution?</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">Share your experience with others. You'll need your quotation ID to submit feedback.</p>
              </div>
              <Link to="/feedback" className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 text-white font-semibold rounded-xl hover:bg-orange-600 transition-all duration-200 cursor-pointer whitespace-nowrap">
                <MessageSquare size={18} /> Leave Feedback
              </Link>
            </div>
          </motion.div>

          {/* Feedbacks Section */}
          {feedbackData.total > 0 && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="glass-card p-8">
              <div className="flex items-center gap-3 mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Customer Feedback</h2>
                <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-yellow-50 dark:bg-yellow-900/20">
                  <Star size={14} className="fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-semibold text-yellow-600">{feedbackData.avgRating}</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">({feedbackData.total} {feedbackData.total === 1 ? 'review' : 'reviews'})</span>
                </div>
              </div>
              <div className="space-y-4">
                {feedbackData.feedbacks.map(fb => (
                  <div key={fb._id} className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400 text-sm font-bold">
                          {fb.name?.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{fb.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{new Date(fb.createdAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map(s => (
                          <Star key={s} size={14} className={s <= fb.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300 dark:text-gray-600'} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{fb.comment}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
