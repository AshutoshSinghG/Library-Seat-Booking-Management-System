import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    FiSearch, FiMapPin, FiArrowRight, FiStar, FiClock,
    FiShield, FiCreditCard, FiUsers, FiBook, FiCheck,
    FiChevronDown
} from 'react-icons/fi';

const Home = () => {
    const [searchCity, setSearchCity] = useState('');
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchCity.trim()) {
            navigate(`/libraries?city=${encodeURIComponent(searchCity)}`);
        }
    };

    const features = [
        {
            icon: FiSearch,
            title: 'Find Nearby Libraries',
            description: 'Search libraries by city, pincode, or location. Filter by amenities and pricing.'
        },
        {
            icon: FiClock,
            title: 'Real-time Availability',
            description: 'See live seat availability and book instantly. No more waiting in lines.'
        },
        {
            icon: FiShield,
            title: 'Secure Booking',
            description: 'Safe payments with Razorpay. Instant confirmation and easy cancellations.'
        },
        {
            icon: FiCreditCard,
            title: 'Flexible Pricing',
            description: 'Choose hourly, daily, weekly, or monthly plans. Wallet support for quick payments.'
        },
    ];

    const howItWorks = [
        {
            step: 1,
            title: 'Search & Explore',
            description: 'Enter your city or area to find libraries near you'
        },
        {
            step: 2,
            title: 'Choose & Book',
            description: 'Select your preferred seat and time slot'
        },
        {
            step: 3,
            title: 'Study & Succeed',
            description: 'Check in at the library and start studying'
        },
    ];

    const testimonials = [
        {
            name: 'Priya Sharma',
            role: 'UPSC Aspirant',
            image: 'PS',
            content: 'LibraryHub made finding a quiet study space so easy. The AC cabins are perfect for long study sessions!'
        },
        {
            name: 'Rahul Verma',
            role: 'CA Student',
            image: 'RV',
            content: 'I love the flexibility of hourly booking. Pay only for what you use. Highly recommended!'
        },
        {
            name: 'Sneha Patel',
            role: 'Engineering Student',
            image: 'SP',
            content: 'Great amenities and the booking process is super smooth. Found my regular study spot here!'
        },
    ];

    const faqs = [
        {
            question: 'How do I book a seat?',
            answer: 'Simply search for libraries in your area, select a seat and time slot, and complete the payment. You\'ll receive instant confirmation.'
        },
        {
            question: 'Can I cancel my booking?',
            answer: 'Yes, you can cancel your booking. Full refund if cancelled 24 hours before, 75% if 12 hours before, and 50% if 2 hours before.'
        },
        {
            question: 'What payment methods are accepted?',
            answer: 'We accept all major payment methods via Razorpay including UPI, credit/debit cards, net banking, and wallets.'
        },
        {
            question: 'How do I list my library?',
            answer: 'Register as a librarian, add your library details, and submit for approval. Once approved, you can start accepting bookings.'
        },
    ];

    const [openFaq, setOpenFaq] = useState(null);

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-accent-700 text-white overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-white/10 to-transparent"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                            Find Your Perfect <span className="text-accent-300">Study Spot</span>
                        </h1>
                        <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
                            Discover, book, and study at the best libraries near you. Real-time seat availability, instant booking, and flexible pricing.
                        </p>

                        {/* Search Bar */}
                        <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
                            <div className="flex flex-col sm:flex-row gap-3 bg-white rounded-2xl p-2 shadow-2xl">
                                <div className="flex-1 flex items-center gap-3 px-4">
                                    <FiMapPin className="w-6 h-6 text-secondary-400" />
                                    <input
                                        type="text"
                                        value={searchCity}
                                        onChange={(e) => setSearchCity(e.target.value)}
                                        placeholder="Enter city or pincode..."
                                        className="w-full py-3 text-secondary-800 placeholder-secondary-400 outline-none text-lg"
                                    />
                                </div>
                                <button type="submit" className="btn-primary btn-lg gap-2">
                                    <FiSearch className="w-5 h-5" />
                                    Search Libraries
                                </button>
                            </div>
                        </form>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto mt-12">
                            <div>
                                <p className="text-3xl font-bold">500+</p>
                                <p className="text-primary-200">Libraries</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold">50K+</p>
                                <p className="text-primary-200">Students</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold">100+</p>
                                <p className="text-primary-200">Cities</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Wave Divider */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#f8fafc" />
                    </svg>
                </div>
            </section >

            {/* How It Works */}
            < section className="py-20 bg-gray-50" >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="section-title">How It Works</h2>
                        <p className="section-subtitle mx-auto">Book your study seat in 3 simple steps</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {howItWorks.map((item, index) => (
                            <div key={index} className="relative text-center">
                                <div className="w-20 h-20 bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6 shadow-lg">
                                    {item.step}
                                </div>
                                <h3 className="text-xl font-semibold text-secondary-900 mb-3">{item.title}</h3>
                                <p className="text-secondary-600">{item.description}</p>

                                {index < howItWorks.length - 1 && (
                                    <FiArrowRight className="hidden md:block absolute top-10 -right-4 w-8 h-8 text-secondary-300" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section >

            {/* Features */}
            < section className="py-20" >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="section-title">Why Choose LibraryHub?</h2>
                        <p className="section-subtitle mx-auto">Everything you need for a perfect study experience</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <div key={index} className="card-hover group">
                                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-600 transition-colors">
                                    <feature.icon className="w-7 h-7 text-primary-600 group-hover:text-white transition-colors" />
                                </div>
                                <h3 className="text-lg font-semibold text-secondary-900 mb-2">{feature.title}</h3>
                                <p className="text-secondary-600 text-sm">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section >

            {/* Testimonials */}
            < section className="py-20 bg-gradient-to-br from-primary-50 to-accent-50" >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="section-title">What Students Say</h2>
                        <p className="section-subtitle mx-auto">Trusted by thousands of students across India</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="card">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-semibold">
                                        {testimonial.image}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-secondary-900">{testimonial.name}</p>
                                        <p className="text-sm text-secondary-500">{testimonial.role}</p>
                                    </div>
                                </div>
                                <div className="flex gap-1 mb-3">
                                    {[...Array(5)].map((_, i) => (
                                        <FiStar key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>
                                <p className="text-secondary-600 italic">"{testimonial.content}"</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section >

            {/* FAQ */}
            < section className="py-20" >
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="section-title">Frequently Asked Questions</h2>
                        <p className="section-subtitle mx-auto">Got questions? We've got answers</p>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div key={index} className="card cursor-pointer" onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                                <div className="flex items-center justify-between">
                                    <h3 className="font-semibold text-secondary-900">{faq.question}</h3>
                                    <FiChevronDown className={`w-5 h-5 text-secondary-400 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
                                </div>
                                {openFaq === index && (
                                    <p className="mt-4 text-secondary-600">{faq.answer}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section >

            {/* CTA */}
            < section className="py-20 bg-gradient-to-r from-primary-600 to-accent-600" >
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Ready to Find Your Perfect Study Spot?
                    </h2>
                    <p className="text-xl text-primary-100 mb-8">
                        Join thousands of students who have found their ideal library
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/libraries" className="btn bg-white text-primary-600 hover:bg-primary-50 btn-lg">
                            Browse Libraries
                        </Link>
                        {!isAuthenticated && (
                            <Link to="/register" className="btn border-2 border-white text-white hover:bg-white/10 btn-lg">
                                Get Started Free
                            </Link>
                        )}
                    </div>
                </div>
            </section >
        </div >
    );
};

export default Home;
