import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Eye, Reply, Trash2, X, Building2, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import SEO from '../../components/shared/SEO';
import Pagination from '../../components/shared/Pagination';
import api from '../../config/api';

export default function Quotations() {
  const [quotations, setQuotations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [selected, setSelected] = useState([]);
  const [viewQuote, setViewQuote] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [replying, setReplying] = useState(false);

  const fetchQuotations = () => {
    setLoading(true);
    api.get(`/quotations?page=${page}&limit=10&search=${encodeURIComponent(search)}&status=${status}`)
      .then(r => { setQuotations(r.data.data); setPagination(r.data.pagination); })
      .catch(() => toast.error('Failed to load quotations'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchQuotations(); }, [page, search, status]);
  useEffect(() => { setPage(1); }, [search, status]);

  const toggleSelect = (id) => setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  const selectAll = () => setSelected(selected.length === quotations.length ? [] : quotations.map(q => q._id));

  const handleReply = async () => {
    if (!replyText.trim()) return;
    setReplying(true);
    try {
      await api.put(`/quotations/${viewQuote._id}/reply`, { reply: replyText });
      toast.success('Reply sent!');
      setViewQuote(null); setReplyText('');
      fetchQuotations();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to send reply'); }
    finally { setReplying(false); }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try { await api.put(`/quotations/${id}/status`, { status: newStatus }); toast.success('Updated'); fetchQuotations(); }
    catch { toast.error('Failed'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this quotation?')) return;
    try { await api.delete(`/quotations/${id}`); toast.success('Deleted'); fetchQuotations(); }
    catch { toast.error('Failed'); }
  };

  const handleBulkDelete = async () => {
    if (!confirm(`Delete ${selected.length} quotations?`)) return;
    try { await api.post('/quotations/bulk-delete', { ids: selected }); toast.success('Deleted'); setSelected([]); fetchQuotations(); }
    catch { toast.error('Failed'); }
  };

  const statusColors = { unread: 'bg-red-50 text-red-600 dark:bg-red-900/20', read: 'bg-blue-50 text-blue-600 dark:bg-blue-900/20', replied: 'bg-green-50 text-green-600 dark:bg-green-900/20', archived: 'bg-gray-100 text-gray-600 dark:bg-gray-800' };

  return (
    <>
      <SEO title="Quotations - Admin" />
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div><h1 className="text-2xl font-bold text-gray-900 dark:text-white">Quotations</h1><p className="text-sm text-gray-500 dark:text-gray-400">{pagination.total || 0} total requests</p></div>
        <div className="flex flex-wrap gap-2">
          {selected.length > 0 && <button onClick={handleBulkDelete} className="btn-danger text-sm px-3 py-2"><Trash2 size={16} /> Delete ({selected.length})</button>}
        </div>
      </div>

      <div className="glass-card p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1"><Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="text" placeholder="Search by name, email, company, solution..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-10" /></div>
        <select value={status} onChange={e => setStatus(e.target.value)} className="input-field w-full sm:w-40"><option value="">All Status</option><option value="unread">Unread</option><option value="read">Read</option><option value="replied">Replied</option><option value="archived">Archived</option></select>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-gray-100 dark:border-gray-800">
              <th className="p-3 text-left"><input type="checkbox" onChange={selectAll} checked={selected.length === quotations.length && quotations.length > 0} className="rounded" /></th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white">Reference</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white">Name</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white hidden md:table-cell">Solution</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white hidden lg:table-cell">Company</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white">Status</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white hidden lg:table-cell">Date</th>
              <th className="p-3 text-right font-semibold text-gray-900 dark:text-white">Actions</th>
            </tr></thead>
            <tbody>
              {loading ? [...Array(5)].map((_, i) => <tr key={i} className="border-b border-gray-50 dark:border-gray-800/50">{[...Array(8)].map((_, j) => <td key={j} className="p-3"><div className="h-4 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" /></td>)}</tr>) :
              quotations.length === 0 ? <tr><td colSpan={8} className="p-10 text-center text-gray-500 dark:text-gray-400">No quotations found</td></tr> :
              quotations.map(q => (
                <tr key={q._id} className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/30">
                  <td className="p-3"><input type="checkbox" checked={selected.includes(q._id)} onChange={() => toggleSelect(q._id)} className="rounded" /></td>
                  <td className="p-3 font-mono text-xs text-orange-500">{q.referenceNumber}</td>
                  <td className="p-3 font-medium text-gray-900 dark:text-white">{q.name}</td>
                  <td className="p-3 text-gray-600 dark:text-gray-400 hidden md:table-cell">{q.solutionTitle}</td>
                  <td className="p-3 text-gray-500 dark:text-gray-400 hidden lg:table-cell">{q.company || '—'}</td>
                  <td className="p-3"><span className={`px-2 py-0.5 text-xs font-medium rounded-full capitalize ${statusColors[q.status] || ''}`}>{q.status}</span></td>
                  <td className="p-3 text-gray-500 dark:text-gray-400 hidden lg:table-cell">{new Date(q.createdAt).toLocaleDateString()}</td>
                  <td className="p-3">
                    <div className="flex justify-end gap-1">
                      <button onClick={() => setViewQuote(q)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 cursor-pointer"><Eye size={16} /></button>
                      {q.status !== 'replied' && <button onClick={() => { setViewQuote(q); setReplyText(''); }} className="p-1.5 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20 text-green-600 cursor-pointer"><Reply size={16} /></button>}
                      <button onClick={() => handleDelete(q._id)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 cursor-pointer"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {pagination.pages > 1 && <div className="mt-4 flex justify-center"><Pagination page={page} totalPages={pagination.pages} onPageChange={setPage} /></div>}

      {/* Detail Modal */}
      {viewQuote && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setViewQuote(null)}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-gray-900 rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto border border-gray-100 dark:border-gray-800" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-800">
              <h3 className="font-bold text-gray-900 dark:text-white">Quotation Details</h3>
              <button onClick={() => setViewQuote(null)} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"><X size={20} /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-gray-500 dark:text-gray-400">Reference:</span> <span className="font-mono text-orange-500">{viewQuote.referenceNumber}</span></div>
                <div><span className="text-gray-500 dark:text-gray-400">Status:</span> <span className={`ml-1 px-2 py-0.5 text-xs rounded-full capitalize ${statusColors[viewQuote.status]}`}>{viewQuote.status}</span></div>
                <div><span className="text-gray-500 dark:text-gray-400">Name:</span> <span className="font-medium">{viewQuote.name}</span></div>
                <div><span className="text-gray-500 dark:text-gray-400">Email:</span> <span>{viewQuote.email}</span></div>
                {viewQuote.phone && <div><span className="text-gray-500 dark:text-gray-400">Phone:</span> <span>{viewQuote.phone}</span></div>}
                {viewQuote.company && <div className="flex items-center gap-1"><span className="text-gray-500 dark:text-gray-400">Company:</span> <span className="flex items-center gap-1 font-medium"><Building2 size={12} /> {viewQuote.company}</span></div>}
                {viewQuote.companySize && <div><span className="text-gray-500 dark:text-gray-400">Size:</span> <span>{viewQuote.companySize}</span></div>}
                {viewQuote.timeline && <div className="flex items-center gap-1"><span className="text-gray-500 dark:text-gray-400">Timeline:</span> <span className="flex items-center gap-1"><Clock size={12} /> {viewQuote.timeline}</span></div>}
                <div><span className="text-gray-500 dark:text-gray-400">Date:</span> <span>{new Date(viewQuote.createdAt).toLocaleString()}</span></div>
              </div>
              <div><span className="text-sm text-gray-500 dark:text-gray-400">Solution:</span><p className="font-medium text-gray-900 dark:text-white">{viewQuote.solutionTitle}</p></div>
              <div><span className="text-sm text-gray-500 dark:text-gray-400">Requirements:</span><p className="text-gray-700 dark:text-gray-300 mt-1 whitespace-pre-line">{viewQuote.requirements}</p></div>
              {viewQuote.adminReply && <div className="p-3 rounded-xl bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800"><span className="text-sm font-medium text-green-700">Your Reply:</span><p className="text-sm text-green-800 dark:text-green-300 mt-1 whitespace-pre-line">{viewQuote.adminReply}</p></div>}

              {viewQuote.status !== 'replied' && (
                <div className="pt-3 border-t border-gray-100 dark:border-gray-800">
                  <textarea value={replyText} onChange={e => setReplyText(e.target.value)} rows={3} placeholder="Type your reply with quotation details..." className="input-field mb-3 resize-none" />
                  <div className="flex gap-2">
                    <button onClick={handleReply} disabled={replying || !replyText.trim()} className="btn-primary text-sm cursor-pointer">{replying ? 'Sending...' : 'Send Reply'}</button>
                    {viewQuote.status === 'unread' && <button onClick={() => { handleStatusUpdate(viewQuote._id, 'read'); setViewQuote(null); }} className="btn-secondary text-sm cursor-pointer">Mark as Read</button>}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
