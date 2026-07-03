import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Edit, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import SEO from '../../components/shared/SEO';
import Pagination from '../../components/shared/Pagination';
import api from '../../config/api';

const categoryOptions = [
  { value: '', label: 'All Categories' },
  { value: 'events', label: 'Events' },
  { value: 'activities', label: 'Activities' },
  { value: 'team', label: 'Team' },
  { value: 'office', label: 'Office' },
  { value: 'projects', label: 'Projects' },
  { value: 'other', label: 'Other' },
];

const emptyForm = { title: '', imageUrl: '', description: '', category: 'events', isActive: true, order: 0 };

export default function Gallery() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const fetchItems = () => {
    setLoading(true);
    const params = new URLSearchParams({ page, limit: 12, search });
    if (catFilter) params.set('category', catFilter);
    api.get(`/gallery?${params}`).then(r => { setItems(r.data.data || r.data.gallery || []); setPagination(r.data.pagination || {}); }).catch(() => toast.error('Failed to load gallery')).finally(() => setLoading(false));
  };

  useEffect(() => { fetchItems(); }, [page, search, catFilter]);
  useEffect(() => { setPage(1); }, [search, catFilter]);

  const openCreate = () => { setForm(emptyForm); setEditId(null); setModal(true); };
  const openEdit = (item) => {
    setForm({ title: item.title || '', imageUrl: item.imageUrl || item.image || '', description: item.description || '', category: item.category || 'other', isActive: item.isActive ?? true, order: item.order || 0 });
    setEditId(item._id); setModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editId) { await api.put(`/gallery/${editId}`, form); toast.success('Updated!'); }
      else { await api.post('/gallery', form); toast.success('Created!'); }
      setModal(false); fetchItems();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try { await api.delete(`/gallery/${deleteId}`); toast.success('Deleted'); setDeleteId(null); fetchItems(); }
    catch { toast.error('Failed'); }
  };

  return (
    <>
      <SEO title="Gallery - AI Admin" />
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div><h1 className="text-2xl font-bold text-gray-900 dark:text-white">Gallery</h1><p className="text-sm text-gray-500 dark:text-gray-400">{pagination.total || 0} images</p></div>
        <button onClick={openCreate} className="btn-primary text-sm cursor-pointer"><Plus size={18} /> Add Image</button>
      </div>

      <div className="glass-card p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1"><Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="text" placeholder="Search gallery..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-10" /></div>
        <select value={catFilter} onChange={e => setCatFilter(e.target.value)} className="input-field w-full sm:w-40 cursor-pointer">{categoryOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}</select>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => <div key={i} className="glass-card animate-pulse"><div className="aspect-square bg-gray-100 dark:bg-gray-800 rounded-t-2xl" /><div className="p-3"><div className="h-4 bg-gray-100 dark:bg-gray-800 rounded w-2/3 mb-2" /><div className="h-3 bg-gray-100 dark:bg-gray-800 rounded w-1/3" /></div></div>)}
        </div>
      ) : items.length === 0 ? (
        <div className="glass-card p-10 text-center text-gray-500 dark:text-gray-400">No gallery items found</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map(item => (
            <motion.div key={item._id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-card overflow-hidden group">
              <div className="aspect-square relative">
                <img src={item.imageUrl || item.image} alt={item.title} className="w-full h-full object-cover" onError={e => { e.target.src = ''; e.target.alt = 'No image'; }} />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(item)} className="p-2 rounded-lg bg-white/90 text-gray-700 hover:bg-white cursor-pointer"><Edit size={16} /></button>
                    <button onClick={() => setDeleteId(item._id)} className="p-2 rounded-lg bg-white/90 text-red-600 hover:bg-white cursor-pointer"><Trash2 size={16} /></button>
                  </div>
                </div>
              </div>
              <div className="p-3">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{item.title}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{item.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {pagination.pages > 1 && <div className="mt-4 flex justify-center"><Pagination page={page} totalPages={pagination.pages} onPageChange={setPage} /></div>}

      {modal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setModal(false)}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-gray-900 rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto border border-gray-100 dark:border-gray-800" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-800">
              <h3 className="font-bold text-gray-900 dark:text-white">{editId ? 'Edit' : 'Create'} Gallery Item</h3>
              <button onClick={() => setModal(false)} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div><label className="block text-sm font-medium mb-1">Title *</label><input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="input-field" required /></div>
              <div><label className="block text-sm font-medium mb-1">Image URL *</label><input value={form.imageUrl} onChange={e => setForm({ ...form, imageUrl: e.target.value })} className="input-field" placeholder="https://..." required /></div>
              {form.imageUrl && <div className="flex justify-center"><img src={form.imageUrl} alt="Preview" className="max-h-48 rounded-xl object-cover" onError={e => { e.target.style.display = 'none'; }} /></div>}
              <div><label className="block text-sm font-medium mb-1">Description</label><textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} className="input-field resize-none" /></div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-1">Category</label><select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="input-field cursor-pointer">{categoryOptions.filter(o => o.value).map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}</select></div>
                <div><label className="block text-sm font-medium mb-1">Display Order</label><input type="number" value={form.order} onChange={e => setForm({ ...form, order: Number(e.target.value) })} className="input-field" /></div>
              </div>
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.isActive} onChange={e => setForm({ ...form, isActive: e.target.checked })} className="w-4 h-4 rounded border-gray-300 text-orange-500 cursor-pointer" /><span className="text-sm text-gray-700 dark:text-gray-300">Active</span></label>
              <div className="flex justify-end gap-3 pt-2"><button type="button" onClick={() => setModal(false)} className="btn-secondary text-sm cursor-pointer">Cancel</button><button type="submit" disabled={saving} className="btn-primary text-sm cursor-pointer">{saving ? 'Saving...' : 'Save'}</button></div>
            </form>
          </motion.div>
        </div>
      )}

      {deleteId && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setDeleteId(null)}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-gray-900 rounded-2xl max-w-sm w-full border border-gray-100 dark:border-gray-800 p-6" onClick={e => e.stopPropagation()}>
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">Delete Gallery Item</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Are you sure you want to delete this gallery item? This action cannot be undone.</p>
            <div className="flex justify-end gap-3"><button onClick={() => setDeleteId(null)} className="btn-secondary text-sm cursor-pointer">Cancel</button><button onClick={handleDelete} className="btn-danger text-sm cursor-pointer">Delete</button></div>
          </motion.div>
        </div>
      )}
    </>
  );
}
