import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Edit, Trash2, X, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import SEO from '../../components/shared/SEO';
import Pagination from '../../components/shared/Pagination';
import api from '../../config/api';

const emptyForm = { clientName: '', position: '', company: '', rating: 5, content: '', isActive: true, order: 0 };

function StarRating({ rating, onChange, readonly = false }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(star => (
        <button key={star} type="button" disabled={readonly} onClick={() => onChange?.(star)} onMouseEnter={() => !readonly && setHover(star)} onMouseLeave={() => !readonly && setHover(0)} className={`${readonly ? 'cursor-default' : 'cursor-pointer'}`}>
          <Star size={18} className={`${star <= (hover || rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`} />
        </button>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const fetchItems = () => {
    setLoading(true);
    const params = new URLSearchParams({ page, limit: 10, search });
    api.get(`/testimonials?${params}`).then(r => { setItems(r.data.data || r.data.testimonials || []); setPagination(r.data.pagination || {}); }).catch(() => toast.error('Failed to load testimonials')).finally(() => setLoading(false));
  };

  useEffect(() => { fetchItems(); }, [page, search]);
  useEffect(() => { setPage(1); }, [search]);

  const openCreate = () => { setForm(emptyForm); setEditId(null); setModal(true); };
  const openEdit = (item) => {
    setForm({ clientName: item.clientName || '', position: item.position || '', company: item.company || '', rating: item.rating || 5, content: item.content || '', isActive: item.isActive ?? true, order: item.order || 0 });
    setEditId(item._id); setModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editId) { await api.put(`/testimonials/${editId}`, form); toast.success('Updated!'); }
      else { await api.post('/testimonials', form); toast.success('Created!'); }
      setModal(false); fetchItems();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try { await api.delete(`/testimonials/${deleteId}`); toast.success('Deleted'); setDeleteId(null); fetchItems(); }
    catch { toast.error('Failed'); }
  };

  return (
    <>
      <SEO title="Testimonials - AI Admin" />
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div><h1 className="text-2xl font-bold text-gray-900 dark:text-white">Testimonials</h1><p className="text-sm text-gray-500 dark:text-gray-400">{pagination.total || 0} total testimonials</p></div>
        <button onClick={openCreate} className="btn-primary text-sm cursor-pointer"><Plus size={18} /> Add Testimonial</button>
      </div>

      <div className="glass-card p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1"><Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="text" placeholder="Search testimonials..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-10" /></div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-gray-100 dark:border-gray-800">
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white">Client Name</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white hidden md:table-cell">Company</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white">Rating</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white">Active</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white hidden md:table-cell">Order</th>
              <th className="p-3 text-right font-semibold text-gray-900 dark:text-white">Actions</th>
            </tr></thead>
            <tbody>
              {loading ? [...Array(5)].map((_, i) => <tr key={i} className="border-b border-gray-50 dark:border-gray-800/50">{[...Array(6)].map((_, j) => <td key={j} className="p-3"><div className="h-4 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" /></td>)}</tr>) :
              items.length === 0 ? <tr><td colSpan={6} className="p-10 text-center text-gray-500 dark:text-gray-400">No testimonials found</td></tr> :
              items.map(item => (
                <tr key={item._id} className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/30">
                  <td className="p-3">
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">{item.clientName}</div>
                      {item.position && <div className="text-xs text-gray-500 dark:text-gray-400">{item.position}</div>}
                    </div>
                  </td>
                  <td className="p-3 text-gray-500 dark:text-gray-400 hidden md:table-cell">{item.company || '—'}</td>
                  <td className="p-3"><StarRating rating={item.rating} readonly /></td>
                  <td className="p-3"><span className={`px-2 py-0.5 text-xs font-medium rounded-full ${item.isActive ? 'bg-green-50 text-green-600 dark:bg-green-900/20' : 'bg-gray-100 text-gray-600 dark:bg-gray-800'}`}>{item.isActive ? 'Active' : 'Inactive'}</span></td>
                  <td className="p-3 text-gray-500 dark:text-gray-400 hidden md:table-cell">{item.order || 0}</td>
                  <td className="p-3"><div className="flex justify-end gap-1"><button onClick={() => openEdit(item)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 cursor-pointer"><Edit size={16} /></button><button onClick={() => setDeleteId(item._id)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 cursor-pointer"><Trash2 size={16} /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {pagination.pages > 1 && <div className="mt-4 flex justify-center"><Pagination page={page} totalPages={pagination.pages} onPageChange={setPage} /></div>}

      {modal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setModal(false)}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-gray-900 rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto border border-gray-100 dark:border-gray-800" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-800">
              <h3 className="font-bold text-gray-900 dark:text-white">{editId ? 'Edit' : 'Create'} Testimonial</h3>
              <button onClick={() => setModal(false)} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div><label className="block text-sm font-medium mb-1">Client Name *</label><input value={form.clientName} onChange={e => setForm({ ...form, clientName: e.target.value })} className="input-field" required /></div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-1">Position</label><input value={form.position} onChange={e => setForm({ ...form, position: e.target.value })} className="input-field" placeholder="CTO, CEO..." /></div>
                <div><label className="block text-sm font-medium mb-1">Company</label><input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} className="input-field" /></div>
              </div>
              <div><label className="block text-sm font-medium mb-1">Rating</label><StarRating rating={form.rating} onChange={r => setForm({ ...form, rating: r })} /></div>
              <div><label className="block text-sm font-medium mb-1">Content *</label><textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} rows={4} className="input-field resize-none" required /></div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-1">Display Order</label><input type="number" value={form.order} onChange={e => setForm({ ...form, order: Number(e.target.value) })} className="input-field" /></div>
                <div className="flex items-end pb-1"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.isActive} onChange={e => setForm({ ...form, isActive: e.target.checked })} className="w-4 h-4 rounded border-gray-300 text-orange-500 cursor-pointer" /><span className="text-sm text-gray-700 dark:text-gray-300">Active</span></label></div>
              </div>
              <div className="flex justify-end gap-3 pt-2"><button type="button" onClick={() => setModal(false)} className="btn-secondary text-sm cursor-pointer">Cancel</button><button type="submit" disabled={saving} className="btn-primary text-sm cursor-pointer">{saving ? 'Saving...' : 'Save'}</button></div>
            </form>
          </motion.div>
        </div>
      )}

      {deleteId && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setDeleteId(null)}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-gray-900 rounded-2xl max-w-sm w-full border border-gray-100 dark:border-gray-800 p-6" onClick={e => e.stopPropagation()}>
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">Delete Testimonial</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Are you sure you want to delete this testimonial? This action cannot be undone.</p>
            <div className="flex justify-end gap-3"><button onClick={() => setDeleteId(null)} className="btn-secondary text-sm cursor-pointer">Cancel</button><button onClick={handleDelete} className="btn-danger text-sm cursor-pointer">Delete</button></div>
          </motion.div>
        </div>
      )}
    </>
  );
}
