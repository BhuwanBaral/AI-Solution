import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, Clock, BarChart3, X, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import SEO from '../components/shared/SEO';
import Pagination from '../components/shared/Pagination';
import api from '../config/api';

const tabs = [
  { key: 'service', label: 'Services' },
  { key: 'training', label: 'Trainings' },
  { key: 'event', label: 'Events' },
  { key: 'industry', label: 'Industries' },
];

const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } };

const emptyForm = { name: '', email: '', phone: '', company: '', solutionTitle: '', requirements: '', companySize: '', timeline: '' };

export default function Solutions() {
  const [activeTab, setActiveTab] = useState('service');
  const [solutions, setSolutions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [quoteModal, setQuoteModal] = useState(false);
  const [quoteForm, setQuoteForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [allSolutions, setAllSolutions] = useState([]);

  useEffect(() => {
    setLoading(true);
    api.get(`/solutions?category=${activeTab}&page=${page}&limit=9&search=${encodeURIComponent(search)}`)
      .then(r => { setSolutions(r.data.data); setPagination(r.data.pagination); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [activeTab, page, search]);

  useEffect(() => { setPage(1); }, [activeTab, search]);

  const openQuoteModal = (solutionTitle) => {
    setQuoteForm({ ...emptyForm, solutionTitle: solutionTitle || '' });
    setQuoteModal(true);
    if (!solutionTitle) {
      api.get('/solutions?limit=100&status=published').then(r => setAllSolutions(r.data.data || [])).catch(() => {});
    }
  };

  const handleQuoteSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/quotations', quoteForm);
      toast.success('Quotation request submitted! We will respond within 24-48 hours.');
      setQuoteModal(false);
      setQuoteForm(emptyForm);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit request');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEO title="Solutions - AI Solutions" description="Explore our AI services, training programs, events, and industry solutions." />

      <section className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
            <motion.h1 variants={fadeUp} className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">Our Solutions</motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mb-6">Comprehensive AI solutions tailored to transform your business operations.</motion.p>
            <motion.div variants={fadeUp}>
              <button onClick={() => openQuoteModal('')} className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 text-white font-semibold rounded-xl hover:bg-orange-600 transition-all duration-200 cursor-pointer">
                <Send size={18} /> Request a Quotation
              </button>
            </motion.div>
          </motion.div>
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
              <input type="text" placeholder="Search solutions..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-10 w-full sm:w-72" />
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
                    <div className="h-4 bg-gray-100 dark:bg-gray-800 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : solutions.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 dark:text-gray-400 text-lg">No solutions found.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {solutions.map((s, i) => (
                <motion.div key={s._id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  <div className="glass-card overflow-hidden card-hover group h-full flex flex-col">
                    <Link to={`/solutions/${s.slug}`} className="block cursor-pointer">
                      {s.image ? (
                        <div className="h-48 overflow-hidden"><img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" /></div>
                      ) : (
                        <div className="h-48 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/10 flex items-center justify-center">
                          <span className="text-4xl font-bold text-orange-200 dark:text-orange-700">{s.title?.charAt(0)}</span>
                        </div>
                      )}
                    </Link>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-orange-50 dark:bg-orange-900/20 text-orange-600 capitalize">{s.category}</span>
                        {s.level && <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 capitalize">{s.level}</span>}
                      </div>
                      <Link to={`/solutions/${s.slug}`} className="cursor-pointer">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-orange-500 transition-colors">{s.title}</h3>
                      </Link>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 flex-1">{s.shortDescription || s.description}</p>
                      <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100 dark:border-gray-800">
                        {s.duration && <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400"><Clock size={14} /> {s.duration}</span>}
                        <button onClick={() => openQuoteModal(s.title)} className="inline-flex items-center gap-1 text-sm font-semibold text-orange-500 hover:text-orange-600 cursor-pointer transition-colors">
                          Get Quote <ArrowRight size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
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

      {/* Quotation Modal */}
      <AnimatePresence>
        {quoteModal && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setQuoteModal(false)}>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="bg-white dark:bg-gray-900 rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto border border-gray-100 dark:border-gray-800" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-800">
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">Request a Quotation</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Fill in the details below and we will get back to you.</p>
                </div>
                <button onClick={() => setQuoteModal(false)} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"><X size={20} /></button>
              </div>
              <form onSubmit={handleQuoteSubmit} className="p-5 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Full Name *</label>
                    <input value={quoteForm.name} onChange={e => setQuoteForm({ ...quoteForm, name: e.target.value })} className="input-field" required placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Email *</label>
                    <input type="email" value={quoteForm.email} onChange={e => setQuoteForm({ ...quoteForm, email: e.target.value })} className="input-field" required placeholder="john@company.com" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Phone</label>
                    <input value={quoteForm.phone} onChange={e => setQuoteForm({ ...quoteForm, phone: e.target.value })} className="input-field" placeholder="+1 (555) 000-0000" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Company</label>
                    <input value={quoteForm.company} onChange={e => setQuoteForm({ ...quoteForm, company: e.target.value })} className="input-field" placeholder="Company Name" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Solution *</label>
                  {quoteForm.solutionTitle ? (
                    <div className="flex items-center gap-2">
                      <input value={quoteForm.solutionTitle} readOnly className="input-field bg-gray-50 dark:bg-gray-800 flex-1" />
                      <button type="button" onClick={() => { setQuoteForm({ ...quoteForm, solutionTitle: '' }); api.get('/solutions?limit=100&status=published').then(r => setAllSolutions(r.data.data || [])).catch(() => {}); }} className="text-sm text-orange-500 hover:text-orange-600 cursor-pointer whitespace-nowrap">Change</button>
                    </div>
                  ) : (
                    <select value={quoteForm.solutionTitle} onChange={e => setQuoteForm({ ...quoteForm, solutionTitle: e.target.value })} className="input-field" required>
                      <option value="">Select a solution</option>
                      {allSolutions.map(s => <option key={s._id} value={s.title}>{s.title}</option>)}
                    </select>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Requirements *</label>
                  <textarea value={quoteForm.requirements} onChange={e => setQuoteForm({ ...quoteForm, requirements: e.target.value })} rows={4} className="input-field resize-none" required placeholder="Describe your requirements, use case, and expected outcomes..." />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Company Size</label>
                    <select value={quoteForm.companySize} onChange={e => setQuoteForm({ ...quoteForm, companySize: e.target.value })} className="input-field">
                      <option value="">Select size</option>
                      <option value="1-10">1-10 employees</option>
                      <option value="11-50">11-50 employees</option>
                      <option value="51-200">51-200 employees</option>
                      <option value="201-1000">201-1000 employees</option>
                      <option value="1000+">1000+ employees</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Preferred Timeline</label>
                    <select value={quoteForm.timeline} onChange={e => setQuoteForm({ ...quoteForm, timeline: e.target.value })} className="input-field">
                      <option value="">Select timeline</option>
                      <option value="ASAP">ASAP</option>
                      <option value="1 month">Within 1 month</option>
                      <option value="1-3 months">1-3 months</option>
                      <option value="3-6 months">3-6 months</option>
                      <option value="6+ months">6+ months</option>
                    </select>
                  </div>
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button type="button" onClick={() => setQuoteModal(false)} className="btn-secondary text-sm cursor-pointer">Cancel</button>
                  <button type="submit" disabled={submitting} className="btn-primary text-sm cursor-pointer">{submitting ? 'Submitting...' : 'Submit Request'}</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
