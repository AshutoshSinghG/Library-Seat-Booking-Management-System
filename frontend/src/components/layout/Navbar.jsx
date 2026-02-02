import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiMenu, FiX, FiUser, FiLogOut, FiBook, FiHome } from 'react-icons/fi';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    const getDashboardLink = () => {
        if (!user) return '/';
        switch (user.role) {
            case 'student': return '/student/dashboard';
            case 'librarian': return '/librarian/dashboard';
            case 'admin': return '/admin/dashboard';
            default: return '/';
        }
    };

    return (
        <nav className="bg-white shadow-soft sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-gradient-to-r from-primary-600 to-accent-600 rounded-xl flex items-center justify-center">
                                <FiBook className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold gradient-text hidden sm:block">
                                LibraryHub
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-6">
                        <Link to="/" className="text-secondary-600 hover:text-primary-600 font-medium">
                            Home
                        </Link>
                        <Link to="/libraries" className="text-secondary-600 hover:text-primary-600 font-medium">
                            Libraries
                        </Link>
                        <Link to="/about" className="text-secondary-600 hover:text-primary-600 font-medium">
                            About
                        </Link>

                        {isAuthenticated ? (
                            <div className="relative">
                                <button
                                    onClick={() => setShowDropdown(!showDropdown)}
                                    className="flex items-center gap-2 p-2 rounded-xl hover:bg-secondary-100 transition-colors"
                                >
                                    <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                                        <span className="text-white text-sm font-medium">
                                            {user?.name?.charAt(0).toUpperCase()}
                                        </span>
                                    </div>
                                    <span className="text-secondary-700 font-medium hidden lg:block">
                                        {user?.name}
                                    </span>
                                </button>

                                {showDropdown && (
                                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-secondary-200 py-2">
                                        <div className="px-4 py-2 border-b border-secondary-200">
                                            <p className="text-sm font-medium text-secondary-900">{user?.name}</p>
                                            <p className="text-xs text-secondary-500">{user?.email}</p>
                                            <span className="badge badge-primary mt-1 capitalize">{user?.role}</span>
                                        </div>
                                        <Link
                                            to={getDashboardLink()}
                                            className="flex items-center gap-2 px-4 py-2 text-secondary-700 hover:bg-secondary-100"
                                            onClick={() => setShowDropdown(false)}
                                        >
                                            <FiHome className="w-4 h-4" />
                                            Dashboard
                                        </Link>
                                        <Link
                                            to={`/${user?.role}/profile`}
                                            className="flex items-center gap-2 px-4 py-2 text-secondary-700 hover:bg-secondary-100"
                                            onClick={() => setShowDropdown(false)}
                                        >
                                            <FiUser className="w-4 h-4" />
                                            Profile
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50"
                                        >
                                            <FiLogOut className="w-4 h-4" />
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link to="/login" className="text-secondary-600 hover:text-primary-600 font-medium">
                                    Login
                                </Link>
                                <Link to="/register" className="btn-primary btn-sm">
                                    Get Started
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 rounded-xl text-secondary-600 hover:bg-secondary-100"
                        >
                            {isOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-secondary-200">
                    <div className="px-4 py-4 space-y-3">
                        <Link
                            to="/"
                            className="block py-2 text-secondary-600 hover:text-primary-600 font-medium"
                            onClick={() => setIsOpen(false)}
                        >
                            Home
                        </Link>
                        <Link
                            to="/libraries"
                            className="block py-2 text-secondary-600 hover:text-primary-600 font-medium"
                            onClick={() => setIsOpen(false)}
                        >
                            Libraries
                        </Link>
                        <Link
                            to="/about"
                            className="block py-2 text-secondary-600 hover:text-primary-600 font-medium"
                            onClick={() => setIsOpen(false)}
                        >
                            About
                        </Link>

                        {isAuthenticated ? (
                            <>
                                <div className="pt-2 border-t border-secondary-200">
                                    <Link
                                        to={getDashboardLink()}
                                        className="block py-2 text-secondary-600 hover:text-primary-600 font-medium"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        Dashboard
                                    </Link>
                                    <button
                                        onClick={() => { handleLogout(); setIsOpen(false); }}
                                        className="w-full text-left py-2 text-red-600 font-medium"
                                    >
                                        Logout
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="pt-2 border-t border-secondary-200 space-y-2">
                                <Link
                                    to="/login"
                                    className="block w-full py-2 text-center btn-secondary"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="block w-full py-2 text-center btn-primary"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Get Started
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
