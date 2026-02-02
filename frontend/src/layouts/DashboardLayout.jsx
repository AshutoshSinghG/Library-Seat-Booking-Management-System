import { Outlet, Navigate } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiX, FiBell, FiSearch } from 'react-icons/fi';
import { useState } from 'react';

const DashboardLayout = ({ requiredRole }) => {
    const { user, isAuthenticated, loading } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="spinner"></div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (requiredRole && user?.role !== requiredRole) {
        return <Navigate to={`/${user?.role}/dashboard`} replace />;
    }

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar - Desktop */}
            <Sidebar role={user?.role} />

            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-40 lg:hidden">
                    <div
                        className="fixed inset-0 bg-black/50"
                        onClick={() => setSidebarOpen(false)}
                    />
                    <div className="fixed inset-y-0 left-0 w-64 bg-white shadow-lg z-50">
                        <div className="p-4 flex justify-end">
                            <button onClick={() => setSidebarOpen(false)}>
                                <FiX className="w-6 h-6 text-secondary-600" />
                            </button>
                        </div>
                        <Sidebar role={user?.role} />
                    </div>
                </div>
            )}

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Top Header */}
                <header className="bg-white border-b border-secondary-200 sticky top-0 z-30">
                    <div className="flex items-center justify-between px-4 lg:px-8 h-16">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => setSidebarOpen(true)}
                                className="lg:hidden p-2 rounded-xl hover:bg-secondary-100"
                            >
                                <FiMenu className="w-6 h-6 text-secondary-600" />
                            </button>

                            <div className="hidden sm:flex items-center gap-2 bg-secondary-100 rounded-xl px-4 py-2">
                                <FiSearch className="w-5 h-5 text-secondary-400" />
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    className="bg-transparent border-none outline-none text-secondary-700 placeholder-secondary-400 w-40 lg:w-64"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <button className="relative p-2 rounded-xl hover:bg-secondary-100">
                                <FiBell className="w-6 h-6 text-secondary-600" />
                                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                            </button>

                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                                    <span className="text-white font-medium">
                                        {user?.name?.charAt(0).toUpperCase()}
                                    </span>
                                </div>
                                <div className="hidden sm:block">
                                    <p className="text-sm font-medium text-secondary-900">{user?.name}</p>
                                    <p className="text-xs text-secondary-500 capitalize">{user?.role}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-4 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
