import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, ArrowRight, Clock, User, Eye } from 'lucide-react';
import SEO from '../components/shared/SEO';
import Pagination from '../components/shared/Pagination';
import api from '../config/api';

const tabs = [
  { key: 'articles', label: 'Articles' },
  { key: 'case-studies', label: 'Case Studies' },
];

export default function Insights() {
  const [activeTab, setActiveTab] = useState('articles');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});

  useEffect(() => {
    setLoading(true);
    const url = activeTab === 'articles'
      ? `/articles?page=${page}&limit=9&search=${encodeURIComponent(search)}`
      : `/case-studies?page=${page}&limit=9&search=${encodeURIComponent(search)}`;
    api.get(url).then(r => { setItems(r.data.data); setPagination(r.data.pagination); }).catch(() => {}).finally(() => setLoading(false));
  }, [activeTab, page, search]);

  useEffect(() => { setPage(1); }, [activeTab, search]);

  return (
    <>
      <SEO title="Insights - AI Solutions" description="Read our latest articles, case studies, and industry insights." />

      <section className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">Insight Space</motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-gray-600 dark:text-gray-400">Deep dives into AI trends, case studies, and expert perspectives.</motion.p>
        </div>
      </section>

      <section className="bg-gray-50 dark:bg-gray-950 py-8 border-b border-gray-100 dark:border-gray-800 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex gap-1 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-1">
              {tabs.map(tab => (
                <button key={tab.key} onClick={() => setActiveTab(tab.key)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${activeTab === tab.key ? 'bg-orange-500 text-white' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-10 w-full sm:w-64" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50 dark:bg-gray-950 min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="glass-card animate-pulse">
                  <div className="h-48 bg-gray-100 dark:bg-gray-800 rounded-t-2xl" />
                  <div className="p-6 space-y-3">
                    <div className="h-5 bg-gray-100 dark:bg-gray-800 rounded w-3/4" />
                    <div className="h-4 bg-gray-100 dark:bg-gray-800 rounded w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-20"><p className="text-gray-500 dark:text-gray-400 text-lg">No content found.</p></div>
          ) : activeTab === 'articles' ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((a, i) => (
                <motion.div key={a._id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  <Link to={`/insights/articles/${a.slug}`} className="glass-card overflow-hidden block card-hover group cursor-pointer h-full">
                    {a.image ? (
                      <div className="h-48 overflow-hidden"><img src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" /></div>
                    ) : (
                      <div className="h-48 bg-gradient-to-br from-blue-50 to-orange-50 dark:from-blue-900/20 dark:to-orange-900/10" />
                    )}
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-orange-500 transition-colors">{a.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">{a.summary}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                        {a.author && <span className="flex items-center gap-1"><User size={14} /> {a.author.fullName}</span>}
                        {a.readingTime && <span className="flex items-center gap-1"><Clock size={14} /> {a.readingTime} min</span>}
                        {a.views > 0 && <span className="flex items-center gap-1"><Eye size={14} /> {a.views}</span>}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((cs, i) => (
                <motion.div key={cs._id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  <Link to={`/insights/case-studies/${cs.slug}`} className="glass-card overflow-hidden block card-hover group cursor-pointer h-full">
                    {cs.image ? (
                      <div className="h-48 overflow-hidden"><img src={cs.image} alt={cs.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" /></div>
                    ) : (
                      <div className="h-48 bg-gradient-to-br from-orange-50 to-blue-50 dark:from-orange-900/20 dark:to-blue-900/10" />
                    )}
                    <div className="p-6">
                      <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 mb-3 inline-block">Case Study</span>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-orange-500 transition-colors">{cs.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">{cs.problem}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500 dark:text-gray-400">{cs.client}</span>
                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-orange-500 group-hover:gap-2 transition-all">
                          Read More <ArrowRight size={16} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
          {pagination?.pages > 1 && (
            <div className="mt-10 flex justify-center">
              <Pagination page={page} totalPages={pagination.pages} onPageChange={setPage} />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
