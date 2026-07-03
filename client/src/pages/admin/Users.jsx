import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Edit, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import SEO from '../../components/shared/SEO';
import Pagination from '../../components/shared/Pagination';
import api from '../../config/api';
import { useAuth } from '../../contexts/AuthContext';

const roleBadge = {
  admin: 'bg-orange-50 text-orange-500 dark:bg-orange-900/20',
  editor: 'bg-blue-50 text-blue-500 dark:bg-blue-900/20',
  viewer: 'bg-gray-100 text-gray-600 dark:bg-gray-800',
};

const emptyForm = { username: '', fullName: '', personalEmail: '', companyEmail: '', role: 'editor', password: '' };

export default function Users() {
  const { user: currentUser } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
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
    if (roleFilter) params.set('role', roleFilter);
    if (statusFilter) params.set('status', statusFilter);
    api.get(`/users?${params}`).then(r => { setItems(r.data.data || r.data.users || []); setPagination(r.data.pagination || {}); }).catch(() => toast.error('Failed to load users')).finally(() => setLoading(false));
  };

  useEffect(() => { fetchItems(); }, [page, search, roleFilter, statusFilter]);
  useEffect(() => { setPage(1); }, [search, roleFilter, statusFilter]);

  const openCreate = () => { setForm(emptyForm); setEditId(null); setModal(true); };
  const openEdit = (item) => {
    setForm({ username: item.username || '', fullName: item.fullName || item.name || '', personalEmail: item.personalEmail || '', companyEmail: item.companyEmail || item.email || '', role: item.role || 'editor', password: '' });
    setEditId(item._id); setModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form };
      if (!payload.password) delete payload.password;
      if (editId) { await api.put(`/users/${editId}`, payload); toast.success('Updated!'); }
      else { await api.post('/users', payload); toast.success('Created!'); }
      setModal(false); fetchItems();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    const target = items.find(u => u._id === deleteId);
    if (target?.role === 'admin') {
      const adminCount = items.filter(u => u.role === 'admin').length;
      if (adminCount <= 1) { toast.error('Cannot delete the last admin user'); setDeleteId(null); return; }
    }
    try { await api.delete(`/users/${deleteId}`); toast.success('Deleted'); setDeleteId(null); fetchItems(); }
    catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  return (
    <>
      <SEO title="Users - AI Admin" />
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div><h1 className="text-2xl font-bold text-gray-900 dark:text-white">Users</h1><p className="text-sm text-gray-500 dark:text-gray-400">{pagination.total || 0} total users</p></div>
        <button onClick={openCreate} className="btn-primary text-sm cursor-pointer"><Plus size={18} /> Add User</button>
      </div>

      <div className="glass-card p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1"><Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="text" placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-10" /></div>
        <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)} className="input-field w-full sm:w-32 cursor-pointer"><option value="">All Roles</option><option value="admin">Admin</option><option value="editor">Editor</option><option value="viewer">Viewer</option></select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="input-field w-full sm:w-32 cursor-pointer"><option value="">All Status</option><option value="active">Active</option><option value="inactive">Inactive</option></select>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-gray-100 dark:border-gray-800">
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white">Username</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white hidden md:table-cell">Full Name</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white hidden md:table-cell">Email</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white">Role</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white hidden lg:table-cell">Status</th>
              <th className="p-3 text-left font-semibold text-gray-900 dark:text-white hidden lg:table-cell">Last Login</th>
              <th className="p-3 text-right font-semibold text-gray-900 dark:text-white">Actions</th>
            </tr></thead>
            <tbody>
              {loading ? [...Array(5)].map((_, i) => <tr key={i} className="border-b border-gray-50 dark:border-gray-800/50">{[...Array(7)].map((_, j) => <td key={j} className="p-3"><div className="h-4 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" /></td>)}</tr>) :
              items.length === 0 ? <tr><td colSpan={7} className="p-10 text-center text-gray-500 dark:text-gray-400">No users found</td></tr> :
              items.map(item => (
                <tr key={item._id} className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/30">
                  <td className="p-3 font-medium text-gray-900 dark:text-white">{item.username}</td>
                  <td className="p-3 text-gray-500 dark:text-gray-400 hidden md:table-cell">{item.fullName || item.name || '—'}</td>
                  <td className="p-3 text-gray-500 dark:text-gray-400 hidden md:table-cell">{item.companyEmail || item.email}</td>
                  <td className="p-3"><span className={`px-2 py-0.5 text-xs font-medium rounded-full capitalize ${roleBadge[item.role] || roleBadge.viewer}`}>{item.role}</span></td>
                  <td className="p-3 hidden lg:table-cell"><span className={`px-2 py-0.5 text-xs font-medium rounded-full ${item.isActive !== false ? 'bg-green-50 text-green-600 dark:bg-green-900/20' : 'bg-gray-100 text-gray-600 dark:bg-gray-800'}`}>{item.isActive !== false ? 'Active' : 'Inactive'}</span></td>
                  <td className="p-3 text-gray-500 dark:text-gray-400 hidden lg:table-cell text-xs">{item.lastLogin ? new Date(item.lastLogin).toLocaleString() : '—'}</td>
                  <td className="p-3">
                    <div className="flex justify-end gap-1">
                      <button onClick={() => openEdit(item)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 cursor-pointer"><Edit size={16} /></button>
                      {item._id !== currentUser?._id && <button onClick={() => setDeleteId(item._id)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 cursor-pointer"><Trash2 size={16} /></button>}
                    </div>
                  </td>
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
              <h3 className="font-bold text-gray-900 dark:text-white">{editId ? 'Edit' : 'Create'} User</h3>
              <button onClick={() => setModal(false)} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div><label className="block text-sm font-medium mb-1">Username *</label><input value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} className="input-field" required /></div>
              <div><label className="block text-sm font-medium mb-1">Full Name *</label><input value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} className="input-field" required /></div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-1">Personal Email</label><input type="email" value={form.personalEmail} onChange={e => setForm({ ...form, personalEmail: e.target.value })} className="input-field" /></div>
                <div><label className="block text-sm font-medium mb-1">Company Email *</label><input type="email" value={form.companyEmail} onChange={e => setForm({ ...form, companyEmail: e.target.value })} className="input-field" required /></div>
              </div>
              <div><label className="block text-sm font-medium mb-1">Role</label><select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} className="input-field cursor-pointer"><option value="admin">Admin</option><option value="editor">Editor</option><option value="viewer">Viewer</option></select></div>
              <div><label className="block text-sm font-medium mb-1">{editId ? 'New Password (leave blank to keep)' : 'Password *'}</label><input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} className="input-field" placeholder={editId ? '••••••••' : 'Min 6 characters'} {...(!editId && { required: true })} /></div>
              <div className="flex justify-end gap-3 pt-2"><button type="button" onClick={() => setModal(false)} className="btn-secondary text-sm cursor-pointer">Cancel</button><button type="submit" disabled={saving} className="btn-primary text-sm cursor-pointer">{saving ? 'Saving...' : 'Save'}</button></div>
            </form>
          </motion.div>
        </div>
      )}

      {deleteId && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setDeleteId(null)}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-gray-900 rounded-2xl max-w-sm w-full border border-gray-100 dark:border-gray-800 p-6" onClick={e => e.stopPropagation()}>
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">Delete User</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Are you sure you want to delete this user? This action cannot be undone.</p>
            <div className="flex justify-end gap-3"><button onClick={() => setDeleteId(null)} className="btn-secondary text-sm cursor-pointer">Cancel</button><button onClick={handleDelete} className="btn-danger text-sm cursor-pointer">Delete</button></div>
          </motion.div>
        </div>
      )}
    </>
  );
}
