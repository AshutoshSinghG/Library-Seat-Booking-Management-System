import { Link } from 'react-router-dom';
import { FiBook, FiMail, FiPhone, FiMapPin, FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi';

const Footer = () => {
    return (
        <footer className="bg-secondary-900 text-secondary-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div>
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
                                <FiBook className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold text-white">LibraryHub</span>
                        </Link>
                        <p className="text-sm leading-relaxed">
                            Find and book your perfect study spot. We connect students with the best libraries in their city.
                        </p>
                        <div className="flex items-center gap-4 mt-6">
                            <a href="#" className="p-2 bg-secondary-800 rounded-lg hover:bg-primary-600 transition-colors">
                                <FiFacebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-secondary-800 rounded-lg hover:bg-primary-600 transition-colors">
                                <FiTwitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-secondary-800 rounded-lg hover:bg-primary-600 transition-colors">
                                <FiInstagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-secondary-800 rounded-lg hover:bg-primary-600 transition-colors">
                                <FiLinkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/libraries" className="hover:text-primary-400 transition-colors">
                                    Find Libraries
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="hover:text-primary-400 transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link to="/register?role=librarian" className="hover:text-primary-400 transition-colors">
                                    List Your Library
                                </Link>
                            </li>
                            <li>
                                <Link to="/faq" className="hover:text-primary-400 transition-colors">
                                    FAQs
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Support</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/help" className="hover:text-primary-400 transition-colors">
                                    Help Center
                                </Link>
                            </li>
                            <li>
                                <Link to="/terms" className="hover:text-primary-400 transition-colors">
                                    Terms of Service
                                </Link>
                            </li>
                            <li>
                                <Link to="/privacy" className="hover:text-primary-400 transition-colors">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link to="/refund" className="hover:text-primary-400 transition-colors">
                                    Refund Policy
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Contact Us</h4>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <FiMapPin className="w-5 h-5 mt-0.5 text-primary-400" />
                                <span className="text-sm">123 Library Street, Tech City, India - 400001</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FiPhone className="w-5 h-5 text-primary-400" />
                                <span className="text-sm">+91 12345 67890</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FiMail className="w-5 h-5 text-primary-400" />
                                <span className="text-sm">support@libraryhub.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-secondary-800 mt-10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm">
                        © {new Date().getFullYear()} LibraryHub. All rights reserved.
                    </p>
                    <p className="text-sm">
                        Made with ❤️ in India
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
