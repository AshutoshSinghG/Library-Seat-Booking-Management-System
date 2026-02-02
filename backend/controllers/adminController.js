const User = require('../models/User');
const Library = require('../models/Library');
const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
const Payout = require('../models/Payout');

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private (Admin)
const getUsers = async (req, res) => {
    try {
        const { role, search, page = 1, limit = 10 } = req.query;

        const query = {};

        if (role) {
            query.role = role;
        }

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } }
            ];
        }

        const skip = (Number(page) - 1) * Number(limit);

        const users = await User.find(query)
            .select('-refreshToken')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(Number(limit));

        const total = await User.countDocuments(query);

        res.json({
            success: true,
            count: users.length,
            total,
            pages: Math.ceil(total / Number(limit)),
            currentPage: Number(page),
            users
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to get users',
            error: error.message
        });
    }
};

// @desc    Get user by ID
// @route   GET /api/admin/user/:id
// @access  Private (Admin)
const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-refreshToken');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.json({
            success: true,
            user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to get user',
            error: error.message
        });
    }
};

// @desc    Update user
// @route   PUT /api/admin/user/:id
// @access  Private (Admin)
const updateUser = async (req, res) => {
    try {
        const { isActive, role, kycStatus, walletBalance } = req.body;

        const user = await User.findByIdAndUpdate(
            req.params.id,
            { isActive, role, kycStatus, walletBalance },
            { new: true, runValidators: true }
        ).select('-refreshToken');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.json({
            success: true,
            message: 'User updated successfully',
            user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update user',
            error: error.message
        });
    }
};

// @desc    Get all libraries (including pending)
// @route   GET /api/admin/libraries
// @access  Private (Admin)
const getLibraries = async (req, res) => {
    try {
        const { status, search, page = 1, limit = 10 } = req.query;

        const query = {};

        if (status) {
            query.approvalStatus = status;
        }

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { 'address.city': { $regex: search, $options: 'i' } }
            ];
        }

        const skip = (Number(page) - 1) * Number(limit);

        const libraries = await Library.find(query)
            .populate('ownerId', 'name email phone kycStatus')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(Number(limit));

        const total = await Library.countDocuments(query);

        res.json({
            success: true,
            count: libraries.length,
            total,
            pages: Math.ceil(total / Number(limit)),
            currentPage: Number(page),
            libraries
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to get libraries',
            error: error.message
        });
    }
};

// @desc    Approve library
// @route   PUT /api/admin/library/approve/:id
// @access  Private (Admin)
const approveLibrary = async (req, res) => {
    try {
        const { action, rejectionReason } = req.body;

        const library = await Library.findById(req.params.id);

        if (!library) {
            return res.status(404).json({
                success: false,
                message: 'Library not found'
            });
        }

        if (action === 'approve') {
            library.isApproved = true;
            library.approvalStatus = 'approved';
            library.rejectionReason = '';
        } else if (action === 'reject') {
            library.isApproved = false;
            library.approvalStatus = 'rejected';
            library.rejectionReason = rejectionReason || 'Application rejected';
        }

        await library.save();

        res.json({
            success: true,
            message: action === 'approve' ? 'Library approved successfully' : 'Library rejected',
            library
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update library status',
            error: error.message
        });
    }
};

// @desc    Get platform analytics
// @route   GET /api/admin/analytics
// @access  Private (Admin)
const getAnalytics = async (req, res) => {
    try {
        const { period = 'month' } = req.query;

        let startDate = new Date();
        switch (period) {
            case 'week':
                startDate.setDate(startDate.getDate() - 7);
                break;
            case 'month':
                startDate.setMonth(startDate.getMonth() - 1);
                break;
            case 'year':
                startDate.setFullYear(startDate.getFullYear() - 1);
                break;
        }

        // User stats
        const totalUsers = await User.countDocuments();
        const totalStudents = await User.countDocuments({ role: 'student' });
        const totalLibrarians = await User.countDocuments({ role: 'librarian' });
        const newUsers = await User.countDocuments({ createdAt: { $gte: startDate } });

        // Library stats
        const totalLibraries = await Library.countDocuments();
        const approvedLibraries = await Library.countDocuments({ isApproved: true });
        const pendingLibraries = await Library.countDocuments({ approvalStatus: 'pending' });

        // Booking stats
        const totalBookings = await Booking.countDocuments();
        const periodBookings = await Booking.countDocuments({ createdAt: { $gte: startDate } });
        const completedBookings = await Booking.countDocuments({
            status: { $in: ['checked_out', 'completed'] },
            createdAt: { $gte: startDate }
        });

        // Revenue stats
        const revenueData = await Payment.aggregate([
            {
                $match: {
                    status: 'completed',
                    type: 'booking',
                    createdAt: { $gte: startDate }
                }
            },
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: '$amount' }
                }
            }
        ]);

        const totalRevenue = revenueData[0]?.totalRevenue || 0;

        // Daily revenue for chart
        const dailyRevenue = await Payment.aggregate([
            {
                $match: {
                    status: 'completed',
                    type: 'booking',
                    createdAt: { $gte: startDate }
                }
            },
            {
                $group: {
                    _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
                    revenue: { $sum: '$amount' },
                    bookings: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        // Top libraries
        const topLibraries = await Booking.aggregate([
            {
                $match: {
                    status: { $in: ['confirmed', 'checked_in', 'checked_out', 'completed'] },
                    createdAt: { $gte: startDate }
                }
            },
            {
                $group: {
                    _id: '$libraryId',
                    bookings: { $sum: 1 },
                    revenue: { $sum: '$amount.total' }
                }
            },
            { $sort: { bookings: -1 } },
            { $limit: 5 },
            {
                $lookup: {
                    from: 'libraries',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'library'
                }
            },
            { $unwind: '$library' },
            {
                $project: {
                    name: '$library.name',
                    city: '$library.address.city',
                    bookings: 1,
                    revenue: 1
                }
            }
        ]);

        res.json({
            success: true,
            period,
            users: {
                total: totalUsers,
                students: totalStudents,
                librarians: totalLibrarians,
                new: newUsers
            },
            libraries: {
                total: totalLibraries,
                approved: approvedLibraries,
                pending: pendingLibraries
            },
            bookings: {
                total: totalBookings,
                period: periodBookings,
                completed: completedBookings
            },
            revenue: {
                total: totalRevenue,
                platformEarnings: Math.round(totalRevenue * 0.10) // 10% platform fee
            },
            charts: {
                dailyRevenue
            },
            topLibraries
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to get analytics',
            error: error.message
        });
    }
};

// @desc    Get pending payouts
// @route   GET /api/admin/payouts
// @access  Private (Admin)
const getPayouts = async (req, res) => {
    try {
        const { status, page = 1, limit = 10 } = req.query;

        const query = {};
        if (status) {
            query.status = status;
        }

        const skip = (Number(page) - 1) * Number(limit);

        const payouts = await Payout.find(query)
            .populate('librarianId', 'name email bankDetails')
            .populate('libraryId', 'name')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(Number(limit));

        const total = await Payout.countDocuments(query);

        res.json({
            success: true,
            count: payouts.length,
            total,
            pages: Math.ceil(total / Number(limit)),
            payouts
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to get payouts',
            error: error.message
        });
    }
};

// @desc    Process payout
// @route   POST /api/admin/payout
// @access  Private (Admin)
const processPayout = async (req, res) => {
    try {
        const { payoutId, transactionId } = req.body;

        const payout = await Payout.findById(payoutId);

        if (!payout) {
            return res.status(404).json({
                success: false,
                message: 'Payout not found'
            });
        }

        if (payout.status !== 'pending') {
            return res.status(400).json({
                success: false,
                message: 'Payout already processed'
            });
        }

        payout.status = 'completed';
        payout.transactionId = transactionId;
        payout.processedAt = new Date();
        payout.processedBy = req.user._id;
        await payout.save();

        res.json({
            success: true,
            message: 'Payout processed successfully',
            payout
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to process payout',
            error: error.message
        });
    }
};

// @desc    Create payout for librarian
// @route   POST /api/admin/payout/create
// @access  Private (Admin)
const createPayout = async (req, res) => {
    try {
        const { librarianId, periodStart, periodEnd } = req.body;

        const library = await Library.findOne({ ownerId: librarianId });

        if (!library) {
            return res.status(404).json({
                success: false,
                message: 'Library not found for this librarian'
            });
        }

        // Get completed bookings in period
        const bookings = await Booking.find({
            libraryId: library._id,
            status: { $in: ['checked_out', 'completed'] },
            createdAt: { $gte: new Date(periodStart), $lte: new Date(periodEnd) }
        });

        const totalAmount = bookings.reduce((sum, b) => sum + b.amount.subtotal, 0);
        const commissionPercentage = 10; // 10% platform commission
        const commissionAmount = Math.round(totalAmount * (commissionPercentage / 100));
        const netAmount = totalAmount - commissionAmount;

        const payout = await Payout.create({
            librarianId,
            libraryId: library._id,
            amount: totalAmount,
            commission: { percentage: commissionPercentage, amount: commissionAmount },
            netAmount,
            periodStart: new Date(periodStart),
            periodEnd: new Date(periodEnd),
            bookingsCount: bookings.length,
            bookingIds: bookings.map(b => b._id),
            status: 'pending'
        });

        res.status(201).json({
            success: true,
            message: 'Payout created successfully',
            payout
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to create payout',
            error: error.message
        });
    }
};

// @desc    Get dashboard stats
// @route   GET /api/admin/dashboard
// @access  Private (Admin)
const getDashboardStats = async (req, res) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const todayBookings = await Booking.countDocuments({
            createdAt: { $gte: today }
        });

        const pendingApprovals = await Library.countDocuments({
            approvalStatus: 'pending'
        });

        const pendingPayouts = await Payout.countDocuments({
            status: 'pending'
        });

        const totalUsers = await User.countDocuments();

        // Today's revenue
        const todayRevenue = await Payment.aggregate([
            {
                $match: {
                    status: 'completed',
                    type: 'booking',
                    createdAt: { $gte: today }
                }
            },
            {
                $group: {
                    _id: null,
                    total: { $sum: '$amount' }
                }
            }
        ]);

        res.json({
            success: true,
            stats: {
                todayBookings,
                pendingApprovals,
                pendingPayouts,
                totalUsers,
                todayRevenue: todayRevenue[0]?.total || 0
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to get dashboard stats',
            error: error.message
        });
    }
};

module.exports = {
    getUsers,
    getUserById,
    updateUser,
    getLibraries,
    approveLibrary,
    getAnalytics,
    getPayouts,
    processPayout,
    createPayout,
    getDashboardStats
};
