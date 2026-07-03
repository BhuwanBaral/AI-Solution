import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, FileText, BookOpen, Users, Image, Star, TrendingUp, Calendar, Eye, Activity, ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';
import SEO from '../../components/shared/SEO';
import api from '../../config/api';

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg px-3 py-2">
      <p className="text-xs font-medium text-gray-900 dark:text-white mb-1">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-xs" style={{ color: entry.color }}>{entry.name}: {entry.value}</p>
      ))}
    </div>
  );
};

const ChangeIndicator = ({ value }) => {
  if (value > 0) return <span className="inline-flex items-center gap-0.5 text-xs font-medium text-green-600 dark:text-green-400"><ArrowUpRight size={12} />+{value}%</span>;
  if (value < 0) return <span className="inline-flex items-center gap-0.5 text-xs font-medium text-red-500 dark:text-red-400"><ArrowDownRight size={12} />{value}%</span>;
  return null;
};

const ACTION_COLORS = {
  Created: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  Updated: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  Deleted: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  Replied: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  'Bulk Deleted': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard').then(r => setData(r.data.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const stats = data?.stats;

  const statCards = [
    { label: 'Total Inquiries', value: stats?.totalInquiries || 0, icon: MessageSquare, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/20', change: stats?.monthlyChange, link: '/admin/inquiries' },
    { label: 'This Month', value: stats?.monthlyInquiries || 0, icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/20', sub: `of ${stats?.totalInquiries || 0} total` },
    { label: 'Articles', value: stats?.totalArticles || 0, icon: FileText, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20', sub: `${(stats?.totalViews || 0).toLocaleString()} views`, link: '/admin/articles' },
    { label: 'Case Studies', value: stats?.totalCaseStudies || 0, icon: BookOpen, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20', link: '/admin/case-studies' },
    { label: 'Solutions', value: stats?.totalSolutions || 0, icon: Calendar, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/20', sub: `${stats?.publishedSolutions || 0} published`, link: '/admin/solutions' },
    { label: 'Users', value: stats?.totalUsers || 0, icon: Users, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20', link: '/admin/users' },
    { label: 'Gallery', value: stats?.totalGallery || 0, icon: Image, color: 'text-pink-500', bg: 'bg-pink-50 dark:bg-pink-900/20', link: '/admin/gallery' },
    { label: 'Testimonials', value: stats?.totalTestimonials || 0, icon: Star, color: 'text-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-900/20', link: '/admin/testimonials' },
  ];

  const monthlyData = stats?.monthlyStats?.map(s => ({ name: monthNames[s._id - 1], Inquiries: s.count })) || [];
  const topArticlesData = data?.topArticles?.map(a => ({ name: a.title.length > 22 ? a.title.slice(0, 22) + '...' : a.title, Views: a.views })) || [];

  return (
    <>
      <SEO title="Dashboard - AI Admin" />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Welcome back. Here's what's happening today.</p>
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => <div key={i} className="stat-card animate-pulse"><div className="h-10 bg-gray-100 dark:bg-gray-800 rounded w-16 mb-2" /><div className="h-4 bg-gray-100 dark:bg-gray-800 rounded w-24" /></div>)}
        </div>
      ) : (
        <>
          {/* Stat Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {statCards.map((card, i) => (
              <motion.div key={card.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                {card.link ? (
                  <Link to={card.link} className="stat-card block group hover:shadow-lg hover:border-orange-200 dark:hover:border-orange-800 transition-all duration-200 cursor-pointer h-full">
                    <CardContent card={card} />
                  </Link>
                ) : (
                  <div className="stat-card h-full">
                    <CardContent card={card} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            {/* Monthly Inquiries */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-6 lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white">Inquiries Overview</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Monthly trend for {new Date().getFullYear()}</p>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-50 dark:bg-orange-900/20">
                  <TrendingUp size={14} className="text-orange-500" />
                  <span className="text-xs font-semibold text-orange-600 dark:text-orange-400">{stats?.monthlyInquiries || 0} this month</span>
                </div>
              </div>
              {monthlyData.length > 0 ? (
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={monthlyData}>
                    <defs>
                      <linearGradient id="inquiryGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F97316" stopOpacity={0.25}/>
                        <stop offset="95%" stopColor="#F97316" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-gray-100 dark:text-gray-800" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="Inquiries" stroke="#F97316" strokeWidth={2.5} fill="url(#inquiryGrad)" dot={{ fill: '#F97316', r: 4, strokeWidth: 0 }} activeDot={{ r: 6, strokeWidth: 2, stroke: '#fff' }} />
                  </AreaChart>
                </ResponsiveContainer>
              ) : <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-16">No inquiry data yet</p>}
            </motion.div>

            {/* Top Articles */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="glass-card p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white">Top Articles</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">By views</p>
                </div>
                <Eye size={16} className="text-blue-500" />
              </div>
              {topArticlesData.length > 0 ? (
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={topArticlesData} layout="vertical" margin={{ left: 10, right: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-gray-100 dark:text-gray-800" horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} width={110} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="Views" fill="#3B82F6" radius={[0, 4, 4, 0]} barSize={16} />
                  </BarChart>
                </ResponsiveContainer>
              ) : <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-16">No articles yet</p>}
            </motion.div>
          </div>

          {/* Bottom Row */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Inquiries */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-base font-bold text-gray-900 dark:text-white">Recent Inquiries</h3>
                <Link to="/admin/inquiries" className="text-xs font-medium text-orange-500 hover:text-orange-600 cursor-pointer">View All</Link>
              </div>
              {data?.recentInquiries?.length > 0 ? (
                <div className="space-y-3">
                  {data.recentInquiries.map(inq => (
                    <div key={inq._id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400 text-sm font-bold flex-shrink-0">
                          {inq.name?.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-gray-900 dark:text-white truncate">{inq.name}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 truncate">{inq.subject}</div>
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 text-xs font-medium rounded-full flex-shrink-0 ml-3 ${
                        inq.status === 'unread' ? 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400' :
                        inq.status === 'replied' ? 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400' :
                        inq.status === 'read' ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' :
                        'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                      }`}>{inq.status}</span>
                    </div>
                  ))}
                </div>
              ) : <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-10">No inquiries yet</p>}
            </motion.div>

            {/* Recent Activity */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="glass-card p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-base font-bold text-gray-900 dark:text-white">Recent Activity</h3>
                <Activity size={16} className="text-orange-500" />
              </div>
              {data?.recentActivities?.length > 0 ? (
                <div className="space-y-3">
                  {data.recentActivities.map(act => (
                    <div key={act._id} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                      <div className="w-9 h-9 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400 text-sm font-bold flex-shrink-0">
                        {act.user?.fullName?.charAt(0) || '?'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-gray-900 dark:text-white truncate">
                          <span className="font-medium">{act.user?.fullName || 'System'}</span>
                          {' '}<span className={`inline-block px-1.5 py-0.5 text-xs font-medium rounded ${ACTION_COLORS[act.action] || 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'}`}>{act.action}</span>{' '}
                          <span className="text-gray-500 dark:text-gray-400">{act.entity}</span>
                        </div>
                        <div className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{new Date(act.createdAt).toLocaleString()}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10">
                  <Activity size={32} className="text-gray-300 dark:text-gray-700 mx-auto mb-3" />
                  <p className="text-sm text-gray-500 dark:text-gray-400">No activity yet</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Actions will appear here</p>
                </div>
              )}
            </motion.div>
          </div>
        </>
      )}
    </>
  );
}

function CardContent({ card }) {
  return (
    <>
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center`}>
          <card.icon size={20} className={card.color} />
        </div>
        {card.change !== undefined && card.change !== 0 && <ChangeIndicator value={card.change} />}
      </div>
      <div className="text-2xl font-extrabold text-gray-900 dark:text-white">{card.value}</div>
      <div className="text-sm text-gray-500 dark:text-gray-400">{card.label}</div>
      {card.sub && <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">{card.sub}</div>}
    </>
  );
}
