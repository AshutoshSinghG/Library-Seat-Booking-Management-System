import { Link, useLocation } from 'react-router-dom';
import {
    FiHome, FiSearch, FiCalendar, FiCreditCard,
    FiUser, FiHeart, FiBook, FiSettings,
    FiGrid, FiMapPin, FiList, FiDollarSign,
    FiUsers, FiPieChart, FiCheckSquare, FiPercent
} from 'react-icons/fi';

const studentLinks = [
    { to: '/student/dashboard', label: 'Dashboard', icon: FiHome },
    { to: '/student/search', label: 'Find Libraries', icon: FiSearch },
    { to: '/student/bookings', label: 'My Bookings', icon: FiCalendar },
    { to: '/student/wallet', label: 'Wallet', icon: FiCreditCard },
    { to: '/student/favorites', label: 'Favorites', icon: FiHeart },
    { to: '/student/profile', label: 'Profile', icon: FiUser },
];

const librarianLinks = [
    { to: '/librarian/dashboard', label: 'Dashboard', icon: FiHome },
    { to: '/librarian/library', label: 'My Library', icon: FiBook },
    { to: '/librarian/seats', label: 'Manage Seats', icon: FiGrid },
    { to: '/librarian/bookings', label: 'Bookings', icon: FiCalendar },
    { to: '/librarian/earnings', label: 'Earnings', icon: FiDollarSign },
    { to: '/librarian/profile', label: 'Profile & KYC', icon: FiUser },
];

const adminLinks = [
    { to: '/admin/dashboard', label: 'Dashboard', icon: FiHome },
    { to: '/admin/users', label: 'Users', icon: FiUsers },
    { to: '/admin/libraries', label: 'Libraries', icon: FiBook },
    { to: '/admin/analytics', label: 'Analytics', icon: FiPieChart },
    { to: '/admin/payouts', label: 'Payouts', icon: FiDollarSign },
    { to: '/admin/settings', label: 'Settings', icon: FiSettings },
];

const Sidebar = ({ role }) => {
    const location = useLocation();

    const getLinks = () => {
        switch (role) {
            case 'student': return studentLinks;
            case 'librarian': return librarianLinks;
            case 'admin': return adminLinks;
            default: return [];
        }
    };

    const links = getLinks();

    return (
        <aside className="w-64 min-h-screen bg-white border-r border-secondary-200 hidden lg:block">
            <div className="p-6">
                <Link to="/" className="flex items-center gap-2 mb-8">
                    <div className="w-10 h-10 bg-gradient-to-r from-primary-600 to-accent-600 rounded-xl flex items-center justify-center">
                        <FiBook className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xl font-bold gradient-text">LibraryHub</span>
                </Link>

                <nav className="space-y-1">
                    {links.map((link) => {
                        const Icon = link.icon;
                        const isActive = location.pathname === link.to;

                        return (
                            <Link
                                key={link.to}
                                to={link.to}
                                className={isActive ? 'sidebar-link-active' : 'sidebar-link'}
                            >
                                <Icon className="w-5 h-5" />
                                <span>{link.label}</span>
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-secondary-200">
                <div className="glass rounded-xl p-4 text-center">
                    <p className="text-sm text-secondary-600">Need Help?</p>
                    <Link to="/help" className="text-primary-600 text-sm font-medium hover:underline">
                        Contact Support
                    </Link>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
