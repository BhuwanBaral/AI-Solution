import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Eye, Trash2, X, Star, CheckCircle, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import SEO from '../../components/shared/SEO';
import Pagination from '../../components/shared/Pagination';
import api from '../../config/api';

export default function AdminFeedbacks() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [viewFeedback, setViewFeedback] = useState(null);

  const fetchFeedbacks = () => {
    setLoading(true);
    api.get(`/feedbacks?page=${page}&limit=10&search=${encodeURIComponent(search)}&status=${status}`)
      .then(r => { setFeedbacks(r.data.data); setPagination(r.data.pagination); })
      .catch(() => toast.error('Failed to load feedbacks'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchFeedbacks(); }, [page, search, status]);
  useEffect(() => { setPage(1); }, [search, status]);

  const handleStatusUpdate = async (id, newStatus) => {
    try { await api.put(`/feedbacks/${id}/status`, { status: newStatus }); toast.success('Updated'); fetchFeedbacks(); }
    catch { toast.error('Failed'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this feedback?')) return;
    try { await api.delete(`/feedbacks/${id}`); toast.success('Deleted'); fetchFeedbacks(); setViewFeedback(null); }
    catch { toast.error('Failed'); }
  };

  const statusColors = { approved: 'bg-green-50 text-green-600 dark:bg-green-900/20', pending: 'bg-yellow-50 text-yellow-600 dark:bg-yellow-900/20', rejected: 'bg-red-50 text-red-600 dark:bg-red-900/20' };

  return (
    <>
      <SEO title="Feedbacks - Admin" />
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div><h1 className="text-2xl font-bold text-gray-900 dark:text-white">Feedbacks</h1><p className="text-sm text-gray-500 dark:text-gray-400">{pagination.total || 0} total reviews</p></div>
      </div>

      <div className="glass-card p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1"><Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="text" placeholder="Search by name, email, solution, quotation..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-10" /></div>
        <select value={status} onChange={e => setStatus(e.target.value)} className="input-field w-full sm:w-40"><option value="">All Status</option><option value="approved">Approved</option><option value="pending">Pending</option><option value="rejected">Rejected</option></select>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-gray-100 dark:border-gray-800">
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white">Name</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white hidden md:table-cell">Solution</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white">Rating</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white hidden lg:table-cell">Quotation</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white">Status</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white hidden lg:table-cell">Date</th>
              <th className="p-3 text-right font-semibold text-gray-900 dark:text-white">Actions</th>
            </tr></thead>
            <tbody>
              {loading ? [...Array(5)].map((_, i) => <tr key={i} className="border-b border-gray-50 dark:border-gray-800/50">{[...Array(7)].map((_, j) => <td key={j} className="p-3"><div className="h-4 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" /></td>)}</tr>) :
              feedbacks.length === 0 ? <tr><td colSpan={7} className="p-10 text-center text-gray-500 dark:text-gray-400">No feedbacks found</td></tr> :
              feedbacks.map(fb => (
                <tr key={fb._id} className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/30">
                  <td className="p-3 font-medium text-gray-900 dark:text-white">{fb.name}</td>
                  <td className="p-3 text-gray-600 dark:text-gray-400 hidden md:table-cell">{fb.solutionTitle}</td>
                  <td className="p-3">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map(s => <Star key={s} size={12} className={s <= fb.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300 dark:text-gray-600'} />)}
                    </div>
                  </td>
                  <td className="p-3 font-mono text-xs text-orange-500 hidden lg:table-cell">{fb.quotationRef}</td>
                  <td className="p-3"><span className={`px-2 py-0.5 text-xs font-medium rounded-full capitalize ${statusColors[fb.status] || ''}`}>{fb.status}</span></td>
                  <td className="p-3 text-gray-500 dark:text-gray-400 hidden lg:table-cell">{new Date(fb.createdAt).toLocaleDateString()}</td>
                  <td className="p-3">
                    <div className="flex justify-end gap-1">
                      <button onClick={() => setViewFeedback(fb)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 cursor-pointer"><Eye size={16} /></button>
                      {fb.status === 'pending' && <button onClick={() => handleStatusUpdate(fb._id, 'approved')} className="p-1.5 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20 text-green-600 cursor-pointer"><CheckCircle size={16} /></button>}
                      {fb.status !== 'rejected' && <button onClick={() => handleStatusUpdate(fb._id, 'rejected')} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 cursor-pointer"><XCircle size={16} /></button>}
                      <button onClick={() => handleDelete(fb._id)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 cursor-pointer"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {pagination.pages > 1 && <div className="mt-4 flex justify-center"><Pagination page={page} totalPages={pagination.pages} onPageChange={setPage} /></div>}

      {viewFeedback && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setViewFeedback(null)}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-gray-900 rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto border border-gray-100 dark:border-gray-800" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-800">
              <h3 className="font-bold text-gray-900 dark:text-white">Feedback Details</h3>
              <button onClick={() => setViewFeedback(null)} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"><X size={20} /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-gray-500 dark:text-gray-400">Name:</span> <span className="font-medium">{viewFeedback.name}</span></div>
                <div><span className="text-gray-500 dark:text-gray-400">Email:</span> <span>{viewFeedback.email}</span></div>
                <div><span className="text-gray-500 dark:text-gray-400">Solution:</span> <span className="font-medium text-orange-500">{viewFeedback.solutionTitle}</span></div>
                <div><span className="text-gray-500 dark:text-gray-400">Quotation:</span> <span className="font-mono text-xs">{viewFeedback.quotationRef}</span></div>
                <div><span className="text-gray-500 dark:text-gray-400">Status:</span> <span className={`ml-1 px-2 py-0.5 text-xs rounded-full capitalize ${statusColors[viewFeedback.status]}`}>{viewFeedback.status}</span></div>
                <div><span className="text-gray-500 dark:text-gray-400">Date:</span> <span>{new Date(viewFeedback.createdAt).toLocaleString()}</span></div>
              </div>
              <div>
                <span className="text-sm text-gray-500 dark:text-gray-400">Rating:</span>
                <div className="flex gap-1 mt-1">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} size={20} className={s <= viewFeedback.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300 dark:text-gray-600'} />)}
                </div>
              </div>
              <div><span className="text-sm text-gray-500 dark:text-gray-400">Comment:</span><p className="text-gray-700 dark:text-gray-300 mt-1 whitespace-pre-line">{viewFeedback.comment}</p></div>
              <div className="flex gap-2 pt-3 border-t border-gray-100 dark:border-gray-800">
                {viewFeedback.status !== 'approved' && <button onClick={() => { handleStatusUpdate(viewFeedback._id, 'approved'); setViewFeedback(null); }} className="btn-primary text-sm cursor-pointer"><CheckCircle size={16} /> Approve</button>}
                {viewFeedback.status !== 'rejected' && <button onClick={() => { handleStatusUpdate(viewFeedback._id, 'rejected'); setViewFeedback(null); }} className="btn-secondary text-sm cursor-pointer"><XCircle size={16} /> Reject</button>}
                <button onClick={() => handleDelete(viewFeedback._id)} className="btn-danger text-sm cursor-pointer"><Trash2 size={16} /> Delete</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
