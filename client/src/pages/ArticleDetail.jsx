import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, User, Eye, Calendar } from 'lucide-react';
import SEO from '../components/shared/SEO';
import api from '../config/api';

export default function ArticleDetail() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get(`/articles/${slug}`).then(r => setArticle(r.data.data)).catch(() => {}).finally(() => setLoading(false));
  }, [slug]);

  if (loading) return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-20">
      <div className="max-w-3xl mx-auto px-4 py-16 animate-pulse space-y-6">
        <div className="h-8 bg-gray-100 dark:bg-gray-800 rounded w-2/3" />
        <div className="h-64 bg-gray-100 dark:bg-gray-800 rounded-2xl" />
        <div className="space-y-3">{[...Array(8)].map((_, i) => <div key={i} className="h-4 bg-gray-100 dark:bg-gray-800 rounded w-full" />)}</div>
      </div>
    </div>
  );

  if (!article) return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-20 flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Article not found</h2>
        <Link to="/insights" className="btn-primary">Back to Insights</Link>
      </div>
    </div>
  );

  return (
    <>
      <SEO title={`${article.title} - AI Solutions`} description={article.summary?.substring(0, 160)} />

      <section className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 pt-20 pb-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Link to="/insights" className="inline-flex items-center gap-2 text-sm text-orange-500 hover:text-orange-600 mb-6 cursor-pointer font-medium"><ArrowLeft size={16} /> Back to Insights</Link>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-6">{article.title}</motion.h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            {article.author && <span className="flex items-center gap-1.5"><div className="w-7 h-7 rounded-full bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-500 text-xs font-bold">{article.author.fullName?.charAt(0)}</div>{article.author.fullName}</span>}
            {article.publishedAt && <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(article.publishedAt).toLocaleDateString()}</span>}
            {article.readingTime && <span className="flex items-center gap-1"><Clock size={14} /> {article.readingTime} min read</span>}
            {article.views > 0 && <span className="flex items-center gap-1"><Eye size={14} /> {article.views} views</span>}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {article.image && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-10 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800">
              <img src={article.image} alt={article.title} className="w-full h-64 md:h-80 object-cover" />
            </motion.div>
          )}

          <motion.article initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-8">
            <div className="prose prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">{article.content}</div>
          </motion.article>

          {article.tags?.length > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-8 flex flex-wrap gap-2">
              {article.tags.map(tag => (
                <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full bg-orange-50 dark:bg-orange-900/20 text-orange-600">{tag}</span>
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
