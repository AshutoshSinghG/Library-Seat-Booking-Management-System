import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services/dataService';
import { formatCurrency } from '../../utils/helpers';
import { FiUsers, FiBook, FiDollarSign, FiCalendar, FiTrendingUp, FiAlertCircle, FiClock } from 'react-icons/fi';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AdminDashboard = () => {
    const [dashboard, setDashboard] = useState(null);
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [dashRes, analyticsRes] = await Promise.all([
                adminService.getDashboard(),
                adminService.getAnalytics({ period: 'month' }),
            ]);

            if (dashRes.success) setDashboard(dashRes.stats);
            if (analyticsRes.success) setAnalytics(analyticsRes);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-secondary-900">
                        Admin Dashboard
                    </h1>
                    <p className="text-secondary-600 mt-1">
                        Platform overview and management
                    </p>
                </div>
                <div className="flex gap-3">
                    <Link to="/admin/libraries?status=pending" className="btn-secondary gap-2">
                        <FiAlertCircle className="w-5 h-5" />
                        Pending Approvals ({dashboard?.pendingApprovals || 0})
                    </Link>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                <div className="stat-card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="stat-label">Total Users</p>
                            <p className="stat-value">{analytics?.users?.total || 0}</p>
                        </div>
                        <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                            <FiUsers className="w-6 h-6 text-primary-600" />
                        </div>
                    </div>
                    <p className="stat-change-positive">+{analytics?.users?.new || 0} this month</p>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="stat-label">Libraries</p>
                            <p className="stat-value">{analytics?.libraries?.approved || 0}</p>
                        </div>
                        <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                            <FiBook className="w-6 h-6 text-green-600" />
                        </div>
                    </div>
                    <p className="text-xs text-secondary-500 mt-2">{analytics?.libraries?.pending || 0} pending</p>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="stat-label">Today's Bookings</p>
                            <p className="stat-value">{dashboard?.todayBookings || 0}</p>
                        </div>
                        <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center">
                            <FiCalendar className="w-6 h-6 text-accent-600" />
                        </div>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="stat-label">Today's Revenue</p>
                            <p className="stat-value text-green-600">{formatCurrency(dashboard?.todayRevenue || 0)}</p>
                        </div>
                        <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                            <FiDollarSign className="w-6 h-6 text-green-600" />
                        </div>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="stat-label">Pending Payouts</p>
                            <p className="stat-value text-yellow-600">{dashboard?.pendingPayouts || 0}</p>
                        </div>
                        <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                            <FiClock className="w-6 h-6 text-yellow-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Revenue Chart */}
            <div className="card">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-secondary-900">Revenue Overview</h2>
                    <div className="flex gap-4 text-sm">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-primary-500 rounded-full"></div>
                            <span className="text-secondary-600">Revenue</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <span className="text-secondary-600">Bookings</span>
                        </div>
                    </div>
                </div>

                <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={analytics?.charts?.dailyRevenue || []}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="_id" stroke="#64748b" fontSize={12} />
                            <YAxis stroke="#64748b" fontSize={12} />
                            <Tooltip
                                contentStyle={{
                                    background: 'white',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '12px',
                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                }}
                            />
                            <Area
                                type="monotone"
                                dataKey="revenue"
                                stroke="#3b82f6"
                                fill="url(#colorRevenue)"
                                strokeWidth={2}
                            />
                            <defs>
                                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Summary Cards Row */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* Top Libraries */}
                <div className="card">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-semibold text-secondary-900">Top Libraries</h2>
                        <Link to="/admin/libraries" className="text-primary-600 text-sm font-medium hover:underline">
                            View All
                        </Link>
                    </div>

                    <div className="space-y-4">
                        {(analytics?.topLibraries || []).slice(0, 5).map((lib, index) => (
                            <div key={lib._id} className="flex items-center gap-4">
                                <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 font-semibold">
                                    {index + 1}
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium text-secondary-900">{lib.name}</p>
                                    <p className="text-sm text-secondary-500">{lib.city}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-semibold text-secondary-900">{lib.bookings} bookings</p>
                                    <p className="text-sm text-green-600">{formatCurrency(lib.revenue)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="card">
                    <h2 className="text-xl font-semibold text-secondary-900 mb-6">Quick Actions</h2>

                    <div className="grid grid-cols-2 gap-4">
                        <Link to="/admin/users" className="card-hover p-4 bg-secondary-50 rounded-xl">
                            <FiUsers className="w-8 h-8 text-primary-600 mb-3" />
                            <p className="font-medium text-secondary-900">Manage Users</p>
                            <p className="text-sm text-secondary-500">{analytics?.users?.total} users</p>
                        </Link>

                        <Link to="/admin/libraries?status=pending" className="card-hover p-4 bg-secondary-50 rounded-xl">
                            <FiBook className="w-8 h-8 text-green-600 mb-3" />
                            <p className="font-medium text-secondary-900">Approve Libraries</p>
                            <p className="text-sm text-secondary-500">{analytics?.libraries?.pending} pending</p>
                        </Link>

                        <Link to="/admin/payouts" className="card-hover p-4 bg-secondary-50 rounded-xl">
                            <FiDollarSign className="w-8 h-8 text-accent-600 mb-3" />
                            <p className="font-medium text-secondary-900">Process Payouts</p>
                            <p className="text-sm text-secondary-500">{dashboard?.pendingPayouts} pending</p>
                        </Link>

                        <Link to="/admin/analytics" className="card-hover p-4 bg-secondary-50 rounded-xl">
                            <FiTrendingUp className="w-8 h-8 text-yellow-600 mb-3" />
                            <p className="font-medium text-secondary-900">Analytics</p>
                            <p className="text-sm text-secondary-500">View reports</p>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
