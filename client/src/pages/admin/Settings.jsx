import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, User } from 'lucide-react';
import toast from 'react-hot-toast';
import SEO from '../../components/shared/SEO';
import api from '../../config/api';
import { useAuth } from '../../contexts/AuthContext';

export default function Settings() {
  const { user, updateUser } = useAuth();
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [profileForm, setProfileForm] = useState({ fullName: user?.fullName || user?.name || '', companyEmail: user?.companyEmail || user?.email || '' });
  const [passwordErrors, setPasswordErrors] = useState({});
  const [profileErrors, setProfileErrors] = useState({});
  const [changingPassword, setChangingPassword] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);

  const validatePassword = () => {
    const errs = {};
    if (!passwordForm.currentPassword) errs.currentPassword = 'Current password is required';
    if (!passwordForm.newPassword) errs.newPassword = 'New password is required';
    else if (passwordForm.newPassword.length < 6) errs.newPassword = 'Must be at least 6 characters';
    if (passwordForm.newPassword !== passwordForm.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    setPasswordErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!validatePassword()) return;
    setChangingPassword(true);
    try {
      await api.put('/auth/change-password', { currentPassword: passwordForm.currentPassword, newPassword: passwordForm.newPassword });
      toast.success('Password changed successfully');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to change password'); }
    finally { setChangingPassword(false); }
  };

  const validateProfile = () => {
    const errs = {};
    if (!profileForm.fullName.trim()) errs.fullName = 'Full name is required';
    if (!profileForm.companyEmail.trim()) errs.companyEmail = 'Email is required';
    setProfileErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!validateProfile()) return;
    setSavingProfile(true);
    try {
      const { data } = await api.put('/auth/profile', profileForm);
      updateUser(data.data || { ...user, ...profileForm });
      toast.success('Profile updated');
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to update profile'); }
    finally { setSavingProfile(false); }
  };

  return (
    <>
      <SEO title="Settings - AI Admin" />
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Manage your account settings</p>
      </div>

      <div className="max-w-2xl space-y-6">
        {/* Profile Section */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-500">
              <User size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Profile</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Update your personal information</p>
            </div>
          </div>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Full Name *</label>
              <input value={profileForm.fullName} onChange={e => setProfileForm({ ...profileForm, fullName: e.target.value })} className="input-field" required />
              {profileErrors.fullName && <p className="text-xs text-red-500 mt-1">{profileErrors.fullName}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Company Email *</label>
              <input type="email" value={profileForm.companyEmail} onChange={e => setProfileForm({ ...profileForm, companyEmail: e.target.value })} className="input-field" required />
              {profileErrors.companyEmail && <p className="text-xs text-red-500 mt-1">{profileErrors.companyEmail}</p>}
            </div>
            <div className="flex justify-end pt-2">
              <button type="submit" disabled={savingProfile} className="btn-primary text-sm cursor-pointer">{savingProfile ? 'Saving...' : 'Save Profile'}</button>
            </div>
          </form>
        </motion.div>

        {/* Password Section */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center text-red-600">
              <Lock size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Change Password</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Update your password regularly for security</p>
            </div>
          </div>
          <form onSubmit={handleChangePassword} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Current Password *</label>
              <input type="password" value={passwordForm.currentPassword} onChange={e => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })} className="input-field" required />
              {passwordErrors.currentPassword && <p className="text-xs text-red-500 mt-1">{passwordErrors.currentPassword}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">New Password *</label>
              <input type="password" value={passwordForm.newPassword} onChange={e => setPasswordForm({ ...passwordForm, newPassword: e.target.value })} className="input-field" placeholder="Min 6 characters" required />
              {passwordErrors.newPassword && <p className="text-xs text-red-500 mt-1">{passwordErrors.newPassword}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Confirm New Password *</label>
              <input type="password" value={passwordForm.confirmPassword} onChange={e => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })} className="input-field" required />
              {passwordErrors.confirmPassword && <p className="text-xs text-red-500 mt-1">{passwordErrors.confirmPassword}</p>}
            </div>
            <div className="flex justify-end pt-2">
              <button type="submit" disabled={changingPassword} className="btn-danger text-sm cursor-pointer">{changingPassword ? 'Changing...' : 'Change Password'}</button>
            </div>
          </form>
        </motion.div>

        {/* Account Info Section */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600">
              <span className="text-lg font-bold">{user?.role?.charAt(0)?.toUpperCase()}</span>
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Account Info</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Your account details</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div><p className="text-gray-500 dark:text-gray-400">Username</p><p className="font-medium text-gray-900 dark:text-white">{user?.username || '—'}</p></div>
            <div><p className="text-gray-500 dark:text-gray-400">Role</p><p className="font-medium text-gray-900 dark:text-white capitalize">{user?.role || '—'}</p></div>
            <div><p className="text-gray-500 dark:text-gray-400">Status</p><p className="font-medium"><span className="px-2 py-0.5 text-xs font-medium rounded-full bg-green-50 text-green-600 dark:bg-green-900/20">Active</span></p></div>
            <div><p className="text-gray-500 dark:text-gray-400">Email</p><p className="font-medium text-gray-900 dark:text-white">{user?.companyEmail || user?.email || '—'}</p></div>
          </div>
        </motion.div>
      </div>
    </>
  );
}
