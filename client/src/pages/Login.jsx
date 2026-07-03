import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';
import api from '../config/api';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '', captchaText: '' });
  const [loading, setLoading] = useState(false);
  const [captchaSession, setCaptchaSession] = useState('');
  const [captchaDisplay, setCaptchaDisplay] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const generateCaptcha = useCallback(async () => {
    try {
      const { data } = await api.post('/captcha/generate');
      if (data.success) {
        setCaptchaSession(data.data.sessionId);
        setCaptchaDisplay(data.data.text);
      }
    } catch {}
  }, []);

  useEffect(() => { generateCaptcha(); }, [generateCaptcha]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.captchaText.trim()) { toast.error('Please enter the CAPTCHA'); return; }
    setLoading(true);
    try {
      const captchaRes = await api.post('/captcha/validate', { sessionId: captchaSession, text: form.captchaText });
      if (!captchaRes.data.success) { toast.error(captchaRes.data.message); generateCaptcha(); setForm({ ...form, captchaText: '' }); setLoading(false); return; }
    } catch { toast.error('CAPTCHA verification failed'); generateCaptcha(); setForm({ ...form, captchaText: '' }); setLoading(false); return; }
    try {
      const data = await login(form.email, form.password);
      toast.success('Welcome back!');
      navigate(data.data.role === 'admin' || data.data.role === 'editor' ? '/admin' : '/');
    } catch (err) { toast.error(err.response?.data?.message || 'Invalid credentials'); generateCaptcha(); setForm({ ...form, captchaText: '' }); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-950">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50/40 via-transparent to-blue-50/20" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative w-full max-w-md">
        <div className="glass-card p-8">
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-4 cursor-pointer">
              <div className="w-11 h-11 rounded-xl gradient-bg flex items-center justify-center"><span className="text-white font-bold text-base tracking-tight">AI</span></div>
            </Link>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Welcome Back</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">Sign in to your admin account</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="input-field pl-10" required />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="password" placeholder="••••••••" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} className="input-field pl-10" required />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">CAPTCHA</label>
              <div className="flex items-center gap-3 mb-2">
                <div className="flex-1 bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-3 text-center font-mono text-xl font-bold tracking-[0.3em] text-gray-800 dark:text-gray-200 select-none border border-gray-200 dark:border-gray-700">
                  {captchaDisplay || '...'}
                </div>
                <button type="button" onClick={() => { generateCaptcha(); setForm({ ...form, captchaText: '' }); }} className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors border border-gray-200 dark:border-gray-700 cursor-pointer"><RefreshCw size={18} /></button>
              </div>
              <input type="text" placeholder="Enter the text above (case insensitive)" value={form.captchaText} onChange={e => setForm({ ...form, captchaText: e.target.value })} className="input-field" required />
            </div>
            <div className="flex items-center justify-between text-sm">
              <span />
              <span className="text-gray-400 dark:text-gray-500 text-sm">Contact admin to reset password</span>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full cursor-pointer">
              {loading ? 'Signing in...' : <>Sign In <ArrowRight size={18} /></>}
            </button>
          </form>
          <p className="text-center mt-6 text-sm text-gray-500 dark:text-gray-400">
            Don't have an account? <Link to="/register" className="text-orange-500 hover:text-orange-600 font-medium cursor-pointer">Sign up</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
