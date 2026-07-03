import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, Star, Quote } from 'lucide-react';
import SEO from '../components/shared/SEO';
import api from '../config/api';

export default function CaseStudyDetail() {
  const { slug } = useParams();
  const [cs, setCs] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get(`/case-studies/${slug}`).then(r => setCs(r.data.data)).catch(() => {}).finally(() => setLoading(false));
  }, [slug]);

  if (loading) return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-20">
      <div className="max-w-4xl mx-auto px-4 py-16 animate-pulse space-y-6">
        <div className="h-8 bg-gray-100 dark:bg-gray-800 rounded w-1/2" />
        <div className="h-64 bg-gray-100 dark:bg-gray-800 rounded-2xl" />
      </div>
    </div>
  );

  if (!cs) return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-20 flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Case study not found</h2>
        <Link to="/insights" className="btn-primary">Back to Insights</Link>
      </div>
    </div>
  );

  return (
    <>
      <SEO title={`${cs.title} - AI Solutions`} description={cs.problem?.substring(0, 160)} />

      <section className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Link to="/insights" className="inline-flex items-center gap-2 text-sm text-orange-500 hover:text-orange-600 mb-6 cursor-pointer font-medium"><ArrowLeft size={16} /> Back to Insights</Link>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-3">{cs.title}</motion.h1>
          <div className="flex flex-wrap gap-3 text-sm text-gray-500 dark:text-gray-400">
            <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 font-medium">Case Study</span>
            <span className="px-3 py-1 rounded-full bg-gray-50 dark:bg-gray-800">{cs.client}</span>
            {cs.industry && <span className="px-3 py-1 rounded-full bg-gray-50 dark:bg-gray-800">{cs.industry}</span>}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          {cs.image && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800">
              <img src={cs.image} alt={cs.title} className="w-full h-64 md:h-80 object-cover" />
            </motion.div>
          )}

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-8">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Problem</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{cs.problem}</p>
          </motion.div>

          {cs.challenges?.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass-card p-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Challenges</h2>
              <div className="space-y-3">
                {cs.challenges.map((c, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-orange-600">{i + 1}</span>
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">{c}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-8">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Solution</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{cs.solution}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="glass-card p-8">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Implementation</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{cs.implementation}</p>
          </motion.div>

          {cs.technologies?.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Technology Used</h2>
              <div className="flex flex-wrap gap-2">
                {cs.technologies.map((t, i) => (
                  <span key={i} className="px-3 py-1.5 text-sm font-medium rounded-lg bg-orange-50 dark:bg-orange-900/20 text-orange-600">{t}</span>
                ))}
              </div>
            </motion.div>
          )}

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="glass-card p-8">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Outcome</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{cs.outcome}</p>
          </motion.div>

          {cs.clientFeedback && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-8">
              <Quote className="w-8 h-8 text-orange-200 dark:text-orange-800 mb-4" />
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed italic text-lg mb-6">"{cs.clientFeedback}"</p>
              <div className="flex items-center gap-3">
                {cs.clientAvatar ? (
                  <img src={cs.clientAvatar} alt={cs.client} className="w-11 h-11 rounded-full object-cover" />
                ) : (
                  <div className="w-11 h-11 rounded-full bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-500 font-bold">{cs.client?.charAt(0)}</div>
                )}
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white text-sm">{cs.client}</div>
                  {cs.clientPosition && <div className="text-xs text-gray-500 dark:text-gray-400">{cs.clientPosition}</div>}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
