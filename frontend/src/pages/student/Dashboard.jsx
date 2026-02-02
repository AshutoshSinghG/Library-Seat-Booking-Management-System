import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { studentService } from '../../services/dataService';
import { formatCurrency, formatDateTime, getStatusColor, getStatusText } from '../../utils/helpers';
import { FiCalendar, FiCreditCard, FiSearch, FiClock, FiMapPin } from 'react-icons/fi';
import toast from 'react-hot-toast';

const StudentDashboard = () => {
    const { user } = useAuth();
    const [activeBookings, setActiveBookings] = useState([]);
    const [wallet, setWallet] = useState({ balance: 0, transactions: [] });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const [bookingsRes, walletRes] = await Promise.all([
                studentService.getActiveBookings(),
                studentService.getWallet(),
            ]);

            if (bookingsRes.success) setActiveBookings(bookingsRes.bookings);
            if (walletRes.success) setWallet(walletRes);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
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
            {/* Welcome Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-secondary-900">
                        Welcome back, {user?.name?.split(' ')[0]}! 👋
                    </h1>
                    <p className="text-secondary-600 mt-1">
                        Here's what's happening with your bookings
                    </p>
                </div>
                <Link to="/libraries" className="btn-primary gap-2">
                    <FiSearch className="w-5 h-5" />
                    Find Libraries
                </Link>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="stat-card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="stat-label">Wallet Balance</p>
                            <p className="stat-value text-primary-600">{formatCurrency(wallet.balance)}</p>
                        </div>
                        <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                            <FiCreditCard className="w-6 h-6 text-primary-600" />
                        </div>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="stat-label">Active Bookings</p>
                            <p className="stat-value">{activeBookings.length}</p>
                        </div>
                        <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                            <FiCalendar className="w-6 h-6 text-green-600" />
                        </div>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="stat-label">Hours Studied</p>
                            <p className="stat-value">128</p>
                        </div>
                        <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center">
                            <FiClock className="w-6 h-6 text-accent-600" />
                        </div>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="stat-label">Libraries Visited</p>
                            <p className="stat-value">5</p>
                        </div>
                        <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                            <FiMapPin className="w-6 h-6 text-yellow-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Active Bookings */}
            <div className="card">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-secondary-900">Active Bookings</h2>
                    <Link to="/student/bookings" className="text-primary-600 text-sm font-medium hover:underline">
                        View All
                    </Link>
                </div>

                {activeBookings.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <FiCalendar className="w-8 h-8 text-secondary-400" />
                        </div>
                        <p className="text-secondary-600 mb-4">No active bookings</p>
                        <Link to="/libraries" className="btn-primary">Book a Seat</Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {activeBookings.slice(0, 3).map((booking) => (
                            <div key={booking._id} className="flex flex-col md:flex-row md:items-center gap-4 p-4 bg-secondary-50 rounded-xl">
                                <div className="flex-shrink-0">
                                    {booking.libraryId?.images?.[0] ? (
                                        <img
                                            src={booking.libraryId.images[0]}
                                            alt={booking.libraryId.name}
                                            className="w-20 h-20 rounded-xl object-cover"
                                        />
                                    ) : (
                                        <div className="w-20 h-20 bg-primary-100 rounded-xl flex items-center justify-center">
                                            <FiMapPin className="w-8 h-8 text-primary-600" />
                                        </div>
                                    )}
                                </div>

                                <div className="flex-1">
                                    <h3 className="font-semibold text-secondary-900">{booking.libraryId?.name}</h3>
                                    <p className="text-sm text-secondary-600">
                                        Seat: {booking.seatId?.seatNumber} ({booking.seatId?.type})
                                    </p>
                                    <p className="text-sm text-secondary-500">
                                        {formatDateTime(booking.startTime)} - {formatDateTime(booking.endTime)}
                                    </p>
                                </div>

                                <div className="flex items-center gap-4">
                                    <span className={`badge ${getStatusColor(booking.status)}`}>
                                        {getStatusText(booking.status)}
                                    </span>
                                    <Link
                                        to={`/student/bookings/${booking._id}`}
                                        className="btn-secondary btn-sm"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Quick Actions */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <Link to="/libraries" className="card-hover group">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center group-hover:bg-primary-600 transition-colors">
                            <FiSearch className="w-6 h-6 text-primary-600 group-hover:text-white transition-colors" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-secondary-900">Find Libraries</h3>
                            <p className="text-sm text-secondary-600">Search and book seats</p>
                        </div>
                    </div>
                </Link>

                <Link to="/student/bookings" className="card-hover group">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center group-hover:bg-green-600 transition-colors">
                            <FiCalendar className="w-6 h-6 text-green-600 group-hover:text-white transition-colors" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-secondary-900">My Bookings</h3>
                            <p className="text-sm text-secondary-600">View booking history</p>
                        </div>
                    </div>
                </Link>

                <Link to="/student/wallet" className="card-hover group">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center group-hover:bg-accent-600 transition-colors">
                            <FiCreditCard className="w-6 h-6 text-accent-600 group-hover:text-white transition-colors" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-secondary-900">Wallet</h3>
                            <p className="text-sm text-secondary-600">Manage payments</p>
                        </div>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default StudentDashboard;
