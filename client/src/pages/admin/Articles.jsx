import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Edit, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import SEO from '../../components/shared/SEO';
import Pagination from '../../components/shared/Pagination';
import api from '../../config/api';

const emptyForm = { title: '', content: '', summary: '', tags: '', readingTime: '', status: 'draft', imageUrl: '' };

export default function Articles() {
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
    api.get(`/articles?${params}`).then(r => { setItems(r.data.data || r.data.articles || []); setPagination(r.data.pagination || {}); }).catch(() => toast.error('Failed to load articles')).finally(() => setLoading(false));
  };

  useEffect(() => { fetchItems(); }, [page, search]);
  useEffect(() => { setPage(1); }, [search]);

  const openCreate = () => { setForm(emptyForm); setEditId(null); setModal(true); };
  const openEdit = (item) => {
    setForm({ title: item.title || '', content: item.content || '', summary: item.summary || '', tags: Array.isArray(item.tags) ? item.tags.join(', ') : (item.tags || ''), readingTime: item.readingTime || '', status: item.status || 'draft', imageUrl: item.imageUrl || item.image || '' });
    setEditId(item._id); setModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const data = { ...form, tags: form.tags ? form.tags.split(',').map(s => s.trim()).filter(Boolean) : [], readingTime: form.readingTime ? Number(form.readingTime) : undefined };
    try {
      if (editId) { await api.put(`/articles/${editId}`, data); toast.success('Updated!'); }
      else { await api.post('/articles', data); toast.success('Created!'); }
      setModal(false); fetchItems();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try { await api.delete(`/articles/${deleteId}`); toast.success('Deleted'); setDeleteId(null); fetchItems(); }
    catch { toast.error('Failed'); }
  };

  return (
    <>
      <SEO title="Articles - AI Admin" />
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div><h1 className="text-2xl font-bold text-gray-900 dark:text-white">Articles</h1><p className="text-sm text-gray-500 dark:text-gray-400">{pagination.total || 0} total articles</p></div>
        <button onClick={openCreate} className="btn-primary text-sm cursor-pointer"><Plus size={18} /> Add Article</button>
      </div>

      <div className="glass-card p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1"><Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="text" placeholder="Search articles..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-10" /></div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-gray-100 dark:border-gray-800">
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white">Title</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white hidden md:table-cell">Author</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white">Status</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white hidden lg:table-cell">Views</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white hidden md:table-cell">Date</th>
              <th className="p-3 text-right font-semibold text-gray-900 dark:text-white">Actions</th>
            </tr></thead>
            <tbody>
              {loading ? [...Array(5)].map((_, i) => <tr key={i} className="border-b border-gray-50 dark:border-gray-800/50">{[...Array(6)].map((_, j) => <td key={j} className="p-3"><div className="h-4 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" /></td>)}</tr>) :
              items.length === 0 ? <tr><td colSpan={6} className="p-10 text-center text-gray-500 dark:text-gray-400">No articles found</td></tr> :
              items.map(item => (
                <tr key={item._id} className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/30">
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      {item.imageUrl && <img src={item.imageUrl} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />}
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">{item.title}</div>
                        {item.tags && <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{Array.isArray(item.tags) ? item.tags.slice(0, 3).join(', ') : item.tags}</div>}
                      </div>
                    </div>
                  </td>
                  <td className="p-3 text-gray-500 dark:text-gray-400 hidden md:table-cell">{item.author?.fullName || (typeof item.author === 'string' ? item.author : '—')}</td>
                  <td className="p-3"><span className={`px-2 py-0.5 text-xs font-medium rounded-full ${item.status === 'published' ? 'bg-green-50 text-green-600 dark:bg-green-900/20' : 'bg-yellow-50 text-yellow-600 dark:bg-yellow-900/20'}`}>{item.status}</span></td>
                  <td className="p-3 text-gray-500 dark:text-gray-400 hidden lg:table-cell">{item.views || 0}</td>
                  <td className="p-3 text-gray-500 dark:text-gray-400 hidden md:table-cell">{new Date(item.createdAt).toLocaleDateString()}</td>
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
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-gray-900 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto border border-gray-100 dark:border-gray-800" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-800">
              <h3 className="font-bold text-gray-900 dark:text-white">{editId ? 'Edit' : 'Create'} Article</h3>
              <button onClick={() => setModal(false)} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div><label className="block text-sm font-medium mb-1">Title *</label><input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="input-field" required /></div>
              <div><label className="block text-sm font-medium mb-1">Image URL</label><input value={form.imageUrl} onChange={e => setForm({ ...form, imageUrl: e.target.value })} className="input-field" placeholder="https://..." /></div>
              {form.imageUrl && <div className="flex justify-center"><img src={form.imageUrl} alt="Preview" className="max-h-40 rounded-xl object-cover" onError={e => { e.target.style.display = 'none'; }} /></div>}
              <div><label className="block text-sm font-medium mb-1">Summary</label><input value={form.summary} onChange={e => setForm({ ...form, summary: e.target.value })} className="input-field" maxLength={200} /></div>
              <div><label className="block text-sm font-medium mb-1">Content *</label><textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} rows={8} className="input-field resize-none" required /></div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-1">Tags (comma-separated)</label><input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} className="input-field" placeholder="AI, Machine Learning" /></div>
                <div><label className="block text-sm font-medium mb-1">Reading Time (min)</label><input type="number" value={form.readingTime} onChange={e => setForm({ ...form, readingTime: e.target.value })} className="input-field" placeholder="5" /></div>
              </div>
              <div><label className="block text-sm font-medium mb-1">Status</label><select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} className="input-field"><option value="draft">Draft</option><option value="published">Published</option></select></div>
              <div className="flex justify-end gap-3 pt-2"><button type="button" onClick={() => setModal(false)} className="btn-secondary text-sm cursor-pointer">Cancel</button><button type="submit" disabled={saving} className="btn-primary text-sm cursor-pointer">{saving ? 'Saving...' : 'Save'}</button></div>
            </form>
          </motion.div>
        </div>
      )}

      {deleteId && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setDeleteId(null)}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-gray-900 rounded-2xl max-w-sm w-full border border-gray-100 dark:border-gray-800 p-6" onClick={e => e.stopPropagation()}>
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">Delete Article</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Are you sure you want to delete this article? This action cannot be undone.</p>
            <div className="flex justify-end gap-3"><button onClick={() => setDeleteId(null)} className="btn-secondary text-sm cursor-pointer">Cancel</button><button onClick={handleDelete} className="btn-danger text-sm cursor-pointer">Delete</button></div>
          </motion.div>
        </div>
      )}
    </>
  );
}
