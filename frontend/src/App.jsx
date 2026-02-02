import React, { useState, createContext, useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import './index.css';

// Simple Auth Context without API calls for now

const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const isAuthenticated = !!user;

    const login = (userData) => {
        setUser(userData);
        return { success: true, user: userData };
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

// Simple Navbar
const Navbar = () => {
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();

    return (
        <nav style={{
            background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
            padding: '1rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}>
            <Link to="/" style={{ color: 'white', fontSize: '1.5rem', fontWeight: 'bold', textDecoration: 'none' }}>
                📚 LibraryHub
            </Link>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
                <Link to="/libraries" style={{ color: 'white', textDecoration: 'none' }}>Libraries</Link>
                {isAuthenticated ? (
                    <>
                        <span style={{ color: '#bfdbfe' }}>Hi, {user?.name}</span>
                        <button
                            onClick={() => { logout(); navigate('/'); }}
                            style={{
                                background: 'rgba(255,255,255,0.2)',
                                color: 'white',
                                border: 'none',
                                padding: '0.5rem 1rem',
                                borderRadius: '0.5rem',
                                cursor: 'pointer'
                            }}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link>
                        <Link to="/register" style={{
                            background: 'white',
                            color: '#2563eb',
                            padding: '0.5rem 1rem',
                            borderRadius: '0.5rem',
                            textDecoration: 'none',
                            fontWeight: '500'
                        }}>Get Started</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

// Home Page
const Home = () => {
    const [searchCity, setSearchCity] = useState('');
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchCity.trim()) {
            navigate(`/libraries?city=${encodeURIComponent(searchCity)}`);
        }
    };

    return (
        <div>
            {/* Hero Section */}
            <section style={{
                background: 'linear-gradient(135deg, #2563eb, #1d4ed8, #a21caf)',
                color: 'white',
                padding: '6rem 2rem',
                textAlign: 'center'
            }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: 'bold' }}>
                    Find Your Perfect <span style={{ color: '#f0abfc' }}>Study Spot</span>
                </h1>
                <p style={{ fontSize: '1.25rem', marginBottom: '2rem', opacity: 0.9 }}>
                    Discover, book, and study at the best libraries near you
                </p>

                {/* Search Bar */}
                <form onSubmit={handleSearch} style={{
                    maxWidth: '600px',
                    margin: '0 auto',
                    display: 'flex',
                    gap: '0.5rem',
                    background: 'white',
                    padding: '0.5rem',
                    borderRadius: '1rem',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.2)'
                }}>
                    <input
                        type="text"
                        value={searchCity}
                        onChange={(e) => setSearchCity(e.target.value)}
                        placeholder="Enter city or pincode..."
                        style={{
                            flex: 1,
                            padding: '1rem',
                            border: 'none',
                            fontSize: '1rem',
                            outline: 'none',
                            borderRadius: '0.5rem'
                        }}
                    />
                    <button type="submit" style={{
                        background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                        color: 'white',
                        padding: '1rem 2rem',
                        border: 'none',
                        borderRadius: '0.5rem',
                        fontWeight: '500',
                        cursor: 'pointer'
                    }}>
                        🔍 Search
                    </button>
                </form>

                {/* Stats */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '4rem',
                    marginTop: '3rem'
                }}>
                    <div>
                        <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>500+</p>
                        <p style={{ opacity: 0.8 }}>Libraries</p>
                    </div>
                    <div>
                        <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>50K+</p>
                        <p style={{ opacity: 0.8 }}>Students</p>
                    </div>
                    <div>
                        <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>100+</p>
                        <p style={{ opacity: 0.8 }}>Cities</p>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section style={{ padding: '5rem 2rem', background: '#f9fafb' }}>
                <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '1rem' }}>Why Choose LibraryHub?</h2>
                <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '3rem' }}>
                    Everything you need for a perfect study experience
                </p>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem',
                    maxWidth: '1200px',
                    margin: '0 auto'
                }}>
                    {[
                        { icon: '🔍', title: 'Find Nearby Libraries', desc: 'Search by city or location' },
                        { icon: '⏰', title: 'Real-time Availability', desc: 'See live seat availability' },
                        { icon: '🔒', title: 'Secure Booking', desc: 'Safe payments with Razorpay' },
                        { icon: '💳', title: 'Flexible Pricing', desc: 'Hourly, daily, or monthly plans' }
                    ].map((feature, i) => (
                        <div key={i} style={{
                            background: 'white',
                            padding: '2rem',
                            borderRadius: '1rem',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                            transition: 'transform 0.2s, box-shadow 0.2s',
                            cursor: 'pointer'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-4px)';
                                e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
                            }}
                        >
                            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{feature.icon}</div>
                            <h3 style={{ marginBottom: '0.5rem', color: '#0f172a' }}>{feature.title}</h3>
                            <p style={{ color: '#64748b', fontSize: '0.9rem' }}>{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section style={{
                background: 'linear-gradient(135deg, #2563eb, #c026d3)',
                padding: '5rem 2rem',
                textAlign: 'center',
                color: 'white'
            }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Ready to Find Your Perfect Study Spot?</h2>
                <p style={{ marginBottom: '2rem', opacity: 0.9 }}>Join thousands of students</p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <Link to="/libraries" style={{
                        background: 'white',
                        color: '#2563eb',
                        padding: '1rem 2rem',
                        borderRadius: '0.5rem',
                        textDecoration: 'none',
                        fontWeight: '500'
                    }}>Browse Libraries</Link>
                    {!isAuthenticated && (
                        <Link to="/register" style={{
                            background: 'transparent',
                            color: 'white',
                            padding: '1rem 2rem',
                            borderRadius: '0.5rem',
                            border: '2px solid white',
                            textDecoration: 'none',
                            fontWeight: '500'
                        }}>Get Started Free</Link>
                    )}
                </div>
            </section>

            {/* Footer */}
            <footer style={{
                background: '#0f172a',
                color: '#94a3b8',
                padding: '3rem 2rem',
                textAlign: 'center'
            }}>
                <p style={{ marginBottom: '1rem', fontSize: '1.25rem', color: 'white' }}>📚 LibraryHub</p>
                <p>Find your perfect study spot</p>
                <p style={{ marginTop: '2rem', fontSize: '0.875rem' }}>© 2024 LibraryHub. All rights reserved.</p>
            </footer>
        </div>
    );
};

// Login Page
const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simple mock login
        login({ name: email.split('@')[0], email, role: 'student' });
        navigate('/student/dashboard');
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #eff6ff, #fdf4ff)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
        }}>
            <div style={{
                background: 'white',
                padding: '3rem',
                borderRadius: '1.5rem',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                width: '100%',
                maxWidth: '400px'
            }}>
                <h1 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>Welcome Back</h1>
                <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '2rem' }}>Sign in to your account</p>

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem 1rem',
                                border: '1px solid #e2e8f0',
                                borderRadius: '0.5rem',
                                fontSize: '1rem'
                            }}
                        />
                    </div>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem 1rem',
                                border: '1px solid #e2e8f0',
                                borderRadius: '0.5rem',
                                fontSize: '1rem'
                            }}
                        />
                    </div>
                    <button type="submit" style={{
                        width: '100%',
                        background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                        color: 'white',
                        padding: '0.875rem',
                        border: 'none',
                        borderRadius: '0.5rem',
                        fontSize: '1rem',
                        fontWeight: '500',
                        cursor: 'pointer'
                    }}>
                        Sign In
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#64748b' }}>
                    Don't have an account? <Link to="/register" style={{ color: '#2563eb' }}>Sign Up</Link>
                </p>
                <Link to="/" style={{ display: 'block', textAlign: 'center', marginTop: '1rem', color: '#64748b' }}>
                    ← Back to Home
                </Link>
            </div>
        </div>
    );
};

// Register Page
const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'student' });
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        login({ name: formData.name, email: formData.email, role: formData.role });
        navigate(`/${formData.role}/dashboard`);
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #eff6ff, #fdf4ff)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
        }}>
            <div style={{
                background: 'white',
                padding: '3rem',
                borderRadius: '1.5rem',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                width: '100%',
                maxWidth: '400px'
            }}>
                <h1 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>Create Account</h1>
                <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '2rem' }}>Join LibraryHub today</p>

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Full Name</label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Enter your name"
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem 1rem',
                                border: '1px solid #e2e8f0',
                                borderRadius: '0.5rem',
                                fontSize: '1rem'
                            }}
                        />
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email</label>
                        <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="Enter your email"
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem 1rem',
                                border: '1px solid #e2e8f0',
                                borderRadius: '0.5rem',
                                fontSize: '1rem'
                            }}
                        />
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Password</label>
                        <input
                            type="password"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            placeholder="Create a password"
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem 1rem',
                                border: '1px solid #e2e8f0',
                                borderRadius: '0.5rem',
                                fontSize: '1rem'
                            }}
                        />
                    </div>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>I am a...</label>
                        <select
                            value={formData.role}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            style={{
                                width: '100%',
                                padding: '0.75rem 1rem',
                                border: '1px solid #e2e8f0',
                                borderRadius: '0.5rem',
                                fontSize: '1rem',
                                background: 'white'
                            }}
                        >
                            <option value="student">Student</option>
                            <option value="librarian">Librarian</option>
                        </select>
                    </div>
                    <button type="submit" style={{
                        width: '100%',
                        background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                        color: 'white',
                        padding: '0.875rem',
                        border: 'none',
                        borderRadius: '0.5rem',
                        fontSize: '1rem',
                        fontWeight: '500',
                        cursor: 'pointer'
                    }}>
                        Create Account
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#64748b' }}>
                    Already have an account? <Link to="/login" style={{ color: '#2563eb' }}>Sign In</Link>
                </p>
                <Link to="/" style={{ display: 'block', textAlign: 'center', marginTop: '1rem', color: '#64748b' }}>
                    ← Back to Home
                </Link>
            </div>
        </div>
    );
};

// Libraries Page
const LibrariesPage = () => (
    <div style={{ padding: '3rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ marginBottom: '1rem' }}>Browse Libraries</h1>
        <p style={{ color: '#64748b', marginBottom: '2rem' }}>Search and explore libraries in your area</p>
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem'
        }}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} style={{
                    background: 'white',
                    borderRadius: '1rem',
                    overflow: 'hidden',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}>
                    <div style={{ height: '150px', background: `linear-gradient(135deg, #${i}563eb, #${i}d4ed8)` }}></div>
                    <div style={{ padding: '1.5rem' }}>
                        <h3 style={{ marginBottom: '0.5rem' }}>Library {i}</h3>
                        <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '1rem' }}>📍 Mumbai, Maharashtra</p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ color: '#2563eb', fontWeight: '600' }}>₹50/hour</span>
                            <button style={{
                                background: '#2563eb',
                                color: 'white',
                                padding: '0.5rem 1rem',
                                border: 'none',
                                borderRadius: '0.5rem',
                                cursor: 'pointer'
                            }}>Book Now</button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

// Student Dashboard
const StudentDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            {/* Sidebar */}
            <div style={{
                width: '250px',
                background: 'white',
                borderRight: '1px solid #e2e8f0',
                padding: '1.5rem'
            }}>
                <h2 style={{ marginBottom: '2rem', color: '#2563eb' }}>📚 LibraryHub</h2>
                <nav>
                    {['Dashboard', 'Search Libraries', 'My Bookings', 'Wallet', 'Profile'].map((item, i) => (
                        <div key={i} style={{
                            padding: '0.75rem 1rem',
                            marginBottom: '0.5rem',
                            borderRadius: '0.5rem',
                            cursor: 'pointer',
                            background: i === 0 ? '#eff6ff' : 'transparent',
                            color: i === 0 ? '#2563eb' : '#64748b'
                        }}>
                            {item}
                        </div>
                    ))}
                    <div
                        onClick={() => { logout(); navigate('/'); }}
                        style={{
                            padding: '0.75rem 1rem',
                            marginTop: '2rem',
                            borderRadius: '0.5rem',
                            cursor: 'pointer',
                            color: '#ef4444'
                        }}
                    >
                        Logout
                    </div>
                </nav>
            </div>

            {/* Main Content */}
            <div style={{ flex: 1, background: '#f9fafb', padding: '2rem' }}>
                <h1 style={{ marginBottom: '0.5rem' }}>Welcome back, {user?.name || 'Student'}! 👋</h1>
                <p style={{ color: '#64748b', marginBottom: '2rem' }}>Here's your study overview</p>

                {/* Stats */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '1.5rem',
                    marginBottom: '2rem'
                }}>
                    {[
                        { label: 'Active Bookings', value: '2', color: '#2563eb' },
                        { label: 'Hours This Month', value: '48', color: '#22c55e' },
                        { label: 'Wallet Balance', value: '₹1,250', color: '#f59e0b' },
                        { label: 'Total Spent', value: '₹3,500', color: '#a21caf' }
                    ].map((stat, i) => (
                        <div key={i} style={{
                            background: 'white',
                            padding: '1.5rem',
                            borderRadius: '1rem',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                        }}>
                            <p style={{ color: '#64748b', fontSize: '0.875rem' }}>{stat.label}</p>
                            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: stat.color }}>{stat.value}</p>
                        </div>
                    ))}
                </div>

                {/* Recent Bookings */}
                <div style={{
                    background: 'white',
                    borderRadius: '1rem',
                    padding: '1.5rem',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}>
                    <h2 style={{ marginBottom: '1rem' }}>Recent Bookings</h2>
                    <div style={{
                        display: 'grid',
                        gap: '1rem'
                    }}>
                        {[
                            { library: 'City Central Library', date: 'Today, 2:00 PM - 6:00 PM', status: 'Active' },
                            { library: 'Knowledge Hub', date: 'Tomorrow, 9:00 AM - 1:00 PM', status: 'Upcoming' },
                            { library: 'Study Zone', date: 'Jan 25, 10:00 AM - 2:00 PM', status: 'Completed' }
                        ].map((booking, i) => (
                            <div key={i} style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '1rem',
                                background: '#f9fafb',
                                borderRadius: '0.5rem'
                            }}>
                                <div>
                                    <p style={{ fontWeight: '500' }}>{booking.library}</p>
                                    <p style={{ fontSize: '0.875rem', color: '#64748b' }}>{booking.date}</p>
                                </div>
                                <span style={{
                                    padding: '0.25rem 0.75rem',
                                    borderRadius: '9999px',
                                    fontSize: '0.75rem',
                                    fontWeight: '500',
                                    background: booking.status === 'Active' ? '#dcfce7' : booking.status === 'Upcoming' ? '#dbeafe' : '#f1f5f9',
                                    color: booking.status === 'Active' ? '#15803d' : booking.status === 'Upcoming' ? '#1d4ed8' : '#64748b'
                                }}>
                                    {booking.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

// Librarian Dashboard
const LibrarianDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            <div style={{
                width: '250px',
                background: 'white',
                borderRight: '1px solid #e2e8f0',
                padding: '1.5rem'
            }}>
                <h2 style={{ marginBottom: '2rem', color: '#2563eb' }}>📚 LibraryHub</h2>
                <nav>
                    {['Dashboard', 'My Library', 'Manage Seats', 'Bookings', 'Earnings'].map((item, i) => (
                        <div key={i} style={{
                            padding: '0.75rem 1rem',
                            marginBottom: '0.5rem',
                            borderRadius: '0.5rem',
                            cursor: 'pointer',
                            background: i === 0 ? '#eff6ff' : 'transparent',
                            color: i === 0 ? '#2563eb' : '#64748b'
                        }}>
                            {item}
                        </div>
                    ))}
                    <div
                        onClick={() => { logout(); navigate('/'); }}
                        style={{ padding: '0.75rem 1rem', marginTop: '2rem', borderRadius: '0.5rem', cursor: 'pointer', color: '#ef4444' }}
                    >
                        Logout
                    </div>
                </nav>
            </div>

            <div style={{ flex: 1, background: '#f9fafb', padding: '2rem' }}>
                <h1 style={{ marginBottom: '2rem' }}>Librarian Dashboard</h1>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                    {[
                        { label: 'Total Seats', value: '50', color: '#2563eb' },
                        { label: 'Active Bookings', value: '32', color: '#22c55e' },
                        { label: 'Today\'s Earnings', value: '₹2,500', color: '#f59e0b' },
                        { label: 'Total Earnings', value: '₹45,000', color: '#a21caf' }
                    ].map((stat, i) => (
                        <div key={i} style={{
                            background: 'white',
                            padding: '1.5rem',
                            borderRadius: '1rem',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                        }}>
                            <p style={{ color: '#64748b', fontSize: '0.875rem' }}>{stat.label}</p>
                            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: stat.color }}>{stat.value}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Admin Dashboard
const AdminDashboard = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            <div style={{
                width: '250px',
                background: 'white',
                borderRight: '1px solid #e2e8f0',
                padding: '1.5rem'
            }}>
                <h2 style={{ marginBottom: '2rem', color: '#2563eb' }}>📚 Admin Panel</h2>
                <nav>
                    {['Dashboard', 'Users', 'Libraries', 'Analytics', 'Payouts'].map((item, i) => (
                        <div key={i} style={{
                            padding: '0.75rem 1rem',
                            marginBottom: '0.5rem',
                            borderRadius: '0.5rem',
                            cursor: 'pointer',
                            background: i === 0 ? '#eff6ff' : 'transparent',
                            color: i === 0 ? '#2563eb' : '#64748b'
                        }}>
                            {item}
                        </div>
                    ))}
                    <div
                        onClick={() => { logout(); navigate('/'); }}
                        style={{ padding: '0.75rem 1rem', marginTop: '2rem', borderRadius: '0.5rem', cursor: 'pointer', color: '#ef4444' }}
                    >
                        Logout
                    </div>
                </nav>
            </div>

            <div style={{ flex: 1, background: '#f9fafb', padding: '2rem' }}>
                <h1 style={{ marginBottom: '2rem' }}>Admin Dashboard</h1>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                    {[
                        { label: 'Total Users', value: '5,234', color: '#2563eb' },
                        { label: 'Total Libraries', value: '128', color: '#22c55e' },
                        { label: 'Total Revenue', value: '₹2.5L', color: '#f59e0b' },
                        { label: 'Pending Payouts', value: '₹45K', color: '#ef4444' }
                    ].map((stat, i) => (
                        <div key={i} style={{
                            background: 'white',
                            padding: '1.5rem',
                            borderRadius: '1rem',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                        }}>
                            <p style={{ color: '#64748b', fontSize: '0.875rem' }}>{stat.label}</p>
                            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: stat.color }}>{stat.value}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Layout wrapper for public pages
const PublicLayout = ({ children }) => (
    <div>
        <Navbar />
        {children}
    </div>
);

// Main App
function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Toaster position="top-right" />
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
                    <Route path="/libraries" element={<PublicLayout><LibrariesPage /></PublicLayout>} />

                    {/* Auth Routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Dashboard Routes */}
                    <Route path="/student/dashboard" element={<StudentDashboard />} />
                    <Route path="/librarian/dashboard" element={<LibrarianDashboard />} />
                    <Route path="/admin/dashboard" element={<AdminDashboard />} />

                    {/* Catch all */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
