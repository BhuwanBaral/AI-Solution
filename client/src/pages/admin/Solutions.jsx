import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Edit, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import SEO from '../../components/shared/SEO';
import Pagination from '../../components/shared/Pagination';
import api from '../../config/api';

const emptyForm = { title: '', category: 'service', description: '', shortDescription: '', features: '', benefits: '', technologies: '', duration: '', level: 'all', eventDate: '', location: '', status: 'draft' };

export default function AdminSolutions() {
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

  const fetchItems = () => {
    setLoading(true);
    const params = new URLSearchParams({ page, limit: 10, search });
    if (catFilter) params.set('category', catFilter);
    params.set('status', '');
    api.get(`/solutions?${params}`).then(r => { setItems(r.data.data); setPagination(r.data.pagination); }).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetchItems(); }, [page, search, catFilter]);
  useEffect(() => { setPage(1); }, [search, catFilter]);

  const openCreate = () => { setForm(emptyForm); setEditId(null); setModal(true); };
  const openEdit = (item) => {
    setForm({ ...item, features: item.features?.join(', ') || '', benefits: item.benefits?.join(', ') || '', technologies: item.technologies?.join(', ') || '', eventDate: item.eventDate ? item.eventDate.split('T')[0] : '' });
    setEditId(item._id); setModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const data = { ...form, features: form.features ? form.features.split(',').map(s => s.trim()).filter(Boolean) : [], benefits: form.benefits ? form.benefits.split(',').map(s => s.trim()).filter(Boolean) : [], technologies: form.technologies ? form.technologies.split(',').map(s => s.trim()).filter(Boolean) : [] };
    try {
      if (editId) { await api.put(`/solutions/${editId}`, data); toast.success('Updated!'); }
      else { await api.post('/solutions', data); toast.success('Created!'); }
      setModal(false); fetchItems();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this solution?')) return;
    try { await api.delete(`/solutions/${id}`); toast.success('Deleted'); fetchItems(); }
    catch { toast.error('Failed'); }
  };

  return (
    <>
      <SEO title="Solutions - Admin" />
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div><h1 className="text-2xl font-bold text-gray-900 dark:text-white">Solutions</h1><p className="text-sm text-gray-500 dark:text-gray-400">{pagination.total || 0} total</p></div>
        <button onClick={openCreate} className="btn-primary text-sm"><Plus size={18} /> Add Solution</button>
      </div>

      <div className="glass-card p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1"><Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-10" /></div>
        <select value={catFilter} onChange={e => setCatFilter(e.target.value)} className="input-field w-full sm:w-40"><option value="">All Categories</option><option value="service">Services</option><option value="training">Trainings</option><option value="event">Events</option><option value="industry">Industries</option></select>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-gray-100 dark:border-gray-800">
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white">Title</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white hidden md:table-cell">Category</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white">Status</th>
              <th className="p-3 text-right font-semibold text-gray-900 dark:text-white">Actions</th>
            </tr></thead>
            <tbody>
              {loading ? [...Array(5)].map((_, i) => <tr key={i} className="border-b border-gray-50 dark:border-gray-800/50">{[...Array(4)].map((_, j) => <td key={j} className="p-3"><div className="h-4 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" /></td>)}</tr>) :
              items.length === 0 ? <tr><td colSpan={4} className="p-10 text-center text-gray-500 dark:text-gray-400">No solutions found</td></tr> :
              items.map(item => (
                <tr key={item._id} className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/30">
                  <td className="p-3 font-medium text-gray-900 dark:text-white">{item.title}</td>
                  <td className="p-3 text-gray-500 dark:text-gray-400 hidden md:table-cell capitalize">{item.category}</td>
                  <td className="p-3"><span className={`px-2 py-0.5 text-xs font-medium rounded-full ${item.status === 'published' ? 'bg-green-50 text-green-600 dark:bg-green-900/20' : 'bg-yellow-50 text-yellow-600 dark:bg-yellow-900/20'}`}>{item.status}</span></td>
                  <td className="p-3"><div className="flex justify-end gap-1"><button onClick={() => openEdit(item)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 cursor-pointer"><Edit size={16} /></button><button onClick={() => handleDelete(item._id)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 cursor-pointer"><Trash2 size={16} /></button></div></td>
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
              <h3 className="font-bold text-gray-900 dark:text-white">{editId ? 'Edit' : 'Create'} Solution</h3>
              <button onClick={() => setModal(false)} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-1">Title *</label><input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="input-field" required /></div>
                <div><label className="block text-sm font-medium mb-1">Category *</label><select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="input-field"><option value="service">Service</option><option value="training">Training</option><option value="event">Event</option><option value="industry">Industry</option></select></div>
              </div>
              <div><label className="block text-sm font-medium mb-1">Short Description</label><input value={form.shortDescription} onChange={e => setForm({ ...form, shortDescription: e.target.value })} className="input-field" maxLength={200} /></div>
              <div><label className="block text-sm font-medium mb-1">Description *</label><textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={4} className="input-field resize-none" required /></div>
              <div><label className="block text-sm font-medium mb-1">Features (comma-separated)</label><input value={form.features} onChange={e => setForm({ ...form, features: e.target.value })} className="input-field" placeholder="AI Analytics, NLP, Computer Vision" /></div>
              <div><label className="block text-sm font-medium mb-1">Benefits (comma-separated)</label><input value={form.benefits} onChange={e => setForm({ ...form, benefits: e.target.value })} className="input-field" placeholder="Save time, Reduce costs" /></div>
              <div><label className="block text-sm font-medium mb-1">Technologies (comma-separated)</label><input value={form.technologies} onChange={e => setForm({ ...form, technologies: e.target.value })} className="input-field" placeholder="Python, TensorFlow, React" /></div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-1">Duration</label><input value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} className="input-field" placeholder="8 weeks" /></div>
                <div><label className="block text-sm font-medium mb-1">Level</label><select value={form.level} onChange={e => setForm({ ...form, level: e.target.value })} className="input-field"><option value="all">All</option><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select></div>
              </div>
              {form.category === 'event' && <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-1">Event Date</label><input type="date" value={form.eventDate} onChange={e => setForm({ ...form, eventDate: e.target.value })} className="input-field" /></div>
                <div><label className="block text-sm font-medium mb-1">Location</label><input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} className="input-field" /></div>
              </div>}
              <div><label className="block text-sm font-medium mb-1">Status</label><select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} className="input-field"><option value="draft">Draft</option><option value="published">Published</option></select></div>
              <div className="flex justify-end gap-3 pt-2"><button type="button" onClick={() => setModal(false)} className="btn-secondary text-sm">Cancel</button><button type="submit" disabled={saving} className="btn-primary text-sm">{saving ? 'Saving...' : 'Save'}</button></div>
            </form>
          </motion.div>
        </div>
      )}
    </>
  );
}
