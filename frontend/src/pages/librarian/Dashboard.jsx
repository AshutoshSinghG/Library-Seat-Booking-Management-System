import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { librarianService } from '../../services/dataService';
import { formatCurrency } from '../../utils/helpers';
import { FiBook, FiGrid, FiCalendar, FiDollarSign, FiUsers, FiTrendingUp, FiAlertCircle } from 'react-icons/fi';

const LibrarianDashboard = () => {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        try {
            const response = await librarianService.getDashboard();
            if (response.success) {
                setDashboard(response);
            }
        } catch (error) {
            console.error('Error fetching dashboard:', error);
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

    if (!dashboard?.hasLibrary) {
        return (
            <div className="flex flex-col items-center justify-center h-96 text-center">
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mb-6">
                    <FiBook className="w-10 h-10 text-primary-600" />
                </div>
                <h2 className="text-2xl font-bold text-secondary-900 mb-2">Create Your Library</h2>
                <p className="text-secondary-600 mb-6 max-w-md">
                    You haven't added a library yet. Create your library to start receiving bookings and earning.
                </p>
                <Link to="/librarian/library/create" className="btn-primary">
                    Add Your Library
                </Link>
            </div>
        );
    }

    const { library, stats } = dashboard;

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-secondary-900">
                        {library.name}
                    </h1>
                    <div className="flex items-center gap-3 mt-2">
                        {library.isApproved ? (
                            <span className="badge badge-success">✓ Approved</span>
                        ) : (
                            <span className="badge badge-warning">⏳ {library.approvalStatus}</span>
                        )}
                        <span className="text-secondary-500">⭐ {library.rating?.average || 0} ({library.rating?.count || 0} reviews)</span>
                    </div>
                </div>
                <Link to="/librarian/library" className="btn-secondary">
                    Manage Library
                </Link>
            </div>

            {/* Approval Warning */}
            {!library.isApproved && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-start gap-3">
                    <FiAlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div>
                        <h3 className="font-semibold text-yellow-800">Library Pending Approval</h3>
                        <p className="text-yellow-700 text-sm">
                            Your library is being reviewed by our team. You'll be notified once approved to start accepting bookings.
                        </p>
                    </div>
                </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                <div className="stat-card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="stat-label">Today's Bookings</p>
                            <p className="stat-value">{stats?.todayBookings || 0}</p>
                        </div>
                        <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                            <FiCalendar className="w-6 h-6 text-primary-600" />
                        </div>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="stat-label">Active Bookings</p>
                            <p className="stat-value">{stats?.activeBookings || 0}</p>
                        </div>
                        <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                            <FiUsers className="w-6 h-6 text-green-600" />
                        </div>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="stat-label">Monthly Earnings</p>
                            <p className="stat-value text-green-600">{formatCurrency(stats?.monthlyEarnings || 0)}</p>
                        </div>
                        <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                            <FiDollarSign className="w-6 h-6 text-green-600" />
                        </div>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="stat-label">Total Seats</p>
                            <p className="stat-value">{stats?.totalSeats || 0}</p>
                        </div>
                        <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center">
                            <FiGrid className="w-6 h-6 text-accent-600" />
                        </div>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="stat-label">Available Seats</p>
                            <p className="stat-value text-primary-600">{stats?.availableSeats || 0}</p>
                        </div>
                        <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                            <FiTrendingUp className="w-6 h-6 text-primary-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <Link to="/librarian/bookings/today" className="card-hover group">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center group-hover:bg-primary-600 transition-colors">
                            <FiCalendar className="w-6 h-6 text-primary-600 group-hover:text-white transition-colors" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-secondary-900">Today's Bookings</h3>
                            <p className="text-sm text-secondary-600">Manage check-ins</p>
                        </div>
                    </div>
                </Link>

                <Link to="/librarian/seats" className="card-hover group">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center group-hover:bg-green-600 transition-colors">
                            <FiGrid className="w-6 h-6 text-green-600 group-hover:text-white transition-colors" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-secondary-900">Manage Seats</h3>
                            <p className="text-sm text-secondary-600">Add or edit seats</p>
                        </div>
                    </div>
                </Link>

                <Link to="/librarian/earnings" className="card-hover group">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center group-hover:bg-accent-600 transition-colors">
                            <FiDollarSign className="w-6 h-6 text-accent-600 group-hover:text-white transition-colors" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-secondary-900">Earnings</h3>
                            <p className="text-sm text-secondary-600">View revenue</p>
                        </div>
                    </div>
                </Link>

                <Link to="/librarian/library" className="card-hover group">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center group-hover:bg-yellow-600 transition-colors">
                            <FiBook className="w-6 h-6 text-yellow-600 group-hover:text-white transition-colors" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-secondary-900">Library Details</h3>
                            <p className="text-sm text-secondary-600">Edit information</p>
                        </div>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default LibrarianDashboard;
