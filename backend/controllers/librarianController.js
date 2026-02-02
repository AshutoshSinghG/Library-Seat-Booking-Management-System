const Library = require('../models/Library');
const Seat = require('../models/Seat');
const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
const User = require('../models/User');

// @desc    Get librarian's library
// @route   GET /api/librarian/library
// @access  Private (Librarian)
const getMyLibrary = async (req, res) => {
    try {
        const library = await Library.findOne({ ownerId: req.user._id });

        if (!library) {
            return res.json({
                success: true,
                library: null,
                message: 'No library found. Create one to get started.'
            });
        }

        res.json({
            success: true,
            library
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to get library',
            error: error.message
        });
    }
};

// @desc    Create library
// @route   POST /api/librarian/library
// @access  Private (Librarian)
const createLibrary = async (req, res) => {
    try {
        // Check if librarian already has a library
        const existingLibrary = await Library.findOne({ ownerId: req.user._id });
        if (existingLibrary) {
            return res.status(400).json({
                success: false,
                message: 'You already have a library. You can only manage one library.'
            });
        }

        const {
            name,
            description,
            address,
            images,
            amenities,
            timings,
            pricing,
            contactPhone,
            contactEmail,
            rules
        } = req.body;

        const library = await Library.create({
            name,
            description,
            address,
            images,
            amenities,
            timings,
            pricing,
            contactPhone,
            contactEmail,
            rules,
            ownerId: req.user._id,
            isApproved: false,
            approvalStatus: 'pending'
        });

        res.status(201).json({
            success: true,
            message: 'Library created successfully. Pending admin approval.',
            library
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to create library',
            error: error.message
        });
    }
};

// @desc    Update library
// @route   PUT /api/librarian/library/:id
// @access  Private (Librarian)
const updateLibrary = async (req, res) => {
    try {
        let library = await Library.findOne({
            _id: req.params.id,
            ownerId: req.user._id
        });

        if (!library) {
            return res.status(404).json({
                success: false,
                message: 'Library not found or you do not own this library'
            });
        }

        const {
            name,
            description,
            address,
            images,
            amenities,
            timings,
            pricing,
            contactPhone,
            contactEmail,
            rules,
            isActive
        } = req.body;

        library = await Library.findByIdAndUpdate(
            req.params.id,
            {
                name,
                description,
                address,
                images,
                amenities,
                timings,
                pricing,
                contactPhone,
                contactEmail,
                rules,
                isActive
            },
            { new: true, runValidators: true }
        );

        res.json({
            success: true,
            message: 'Library updated successfully',
            library
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update library',
            error: error.message
        });
    }
};

// @desc    Get all seats for librarian's library
// @route   GET /api/librarian/seats
// @access  Private (Librarian)
const getSeats = async (req, res) => {
    try {
        const library = await Library.findOne({ ownerId: req.user._id });

        if (!library) {
            return res.status(404).json({
                success: false,
                message: 'You do not have a library'
            });
        }

        const seats = await Seat.find({ libraryId: library._id })
            .sort({ floor: 1, section: 1, seatNumber: 1 });

        res.json({
            success: true,
            count: seats.length,
            seats
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to get seats',
            error: error.message
        });
    }
};

// @desc    Add seat
// @route   POST /api/librarian/seat
// @access  Private (Librarian)
const addSeat = async (req, res) => {
    try {
        const library = await Library.findOne({ ownerId: req.user._id });

        if (!library) {
            return res.status(404).json({
                success: false,
                message: 'You do not have a library'
            });
        }

        const {
            seatNumber,
            type,
            description,
            amenities,
            pricing,
            floor,
            section
        } = req.body;

        const seat = await Seat.create({
            libraryId: library._id,
            seatNumber,
            type,
            description,
            amenities,
            pricing,
            floor,
            section
        });

        // Update library seat count
        await library.updateSeatCount();

        res.status(201).json({
            success: true,
            message: 'Seat added successfully',
            seat
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'Seat number already exists in this library'
            });
        }
        res.status(500).json({
            success: false,
            message: 'Failed to add seat',
            error: error.message
        });
    }
};

// @desc    Update seat
// @route   PUT /api/librarian/seat/:id
// @access  Private (Librarian)
const updateSeat = async (req, res) => {
    try {
        const library = await Library.findOne({ ownerId: req.user._id });

        if (!library) {
            return res.status(404).json({
                success: false,
                message: 'You do not have a library'
            });
        }

        let seat = await Seat.findOne({
            _id: req.params.id,
            libraryId: library._id
        });

        if (!seat) {
            return res.status(404).json({
                success: false,
                message: 'Seat not found'
            });
        }

        const {
            seatNumber,
            type,
            description,
            amenities,
            pricing,
            floor,
            section,
            isAvailable,
            isActive
        } = req.body;

        seat = await Seat.findByIdAndUpdate(
            req.params.id,
            {
                seatNumber,
                type,
                description,
                amenities,
                pricing,
                floor,
                section,
                isAvailable,
                isActive
            },
            { new: true, runValidators: true }
        );

        // Update library seat count
        await library.updateSeatCount();

        res.json({
            success: true,
            message: 'Seat updated successfully',
            seat
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update seat',
            error: error.message
        });
    }
};

// @desc    Delete seat
// @route   DELETE /api/librarian/seat/:id
// @access  Private (Librarian)
const deleteSeat = async (req, res) => {
    try {
        const library = await Library.findOne({ ownerId: req.user._id });

        if (!library) {
            return res.status(404).json({
                success: false,
                message: 'You do not have a library'
            });
        }

        const seat = await Seat.findOne({
            _id: req.params.id,
            libraryId: library._id
        });

        if (!seat) {
            return res.status(404).json({
                success: false,
                message: 'Seat not found'
            });
        }

        // Check for active bookings
        const activeBookings = await Booking.countDocuments({
            seatId: seat._id,
            status: { $in: ['confirmed', 'checked_in'] }
        });

        if (activeBookings > 0) {
            return res.status(400).json({
                success: false,
                message: 'Cannot delete seat with active bookings'
            });
        }

        await seat.deleteOne();
        await library.updateSeatCount();

        res.json({
            success: true,
            message: 'Seat deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to delete seat',
            error: error.message
        });
    }
};

// @desc    Get library bookings
// @route   GET /api/librarian/bookings
// @access  Private (Librarian)
const getBookings = async (req, res) => {
    try {
        const library = await Library.findOne({ ownerId: req.user._id });

        if (!library) {
            return res.status(404).json({
                success: false,
                message: 'You do not have a library'
            });
        }

        const { status, page = 1, limit = 10, date } = req.query;

        const query = { libraryId: library._id };

        if (status) {
            query.status = status;
        }

        if (date) {
            const startOfDay = new Date(date);
            startOfDay.setHours(0, 0, 0, 0);
            const endOfDay = new Date(date);
            endOfDay.setHours(23, 59, 59, 999);

            query.startTime = { $gte: startOfDay, $lte: endOfDay };
        }

        const skip = (Number(page) - 1) * Number(limit);

        const bookings = await Booking.find(query)
            .populate('userId', 'name email phone')
            .populate('seatId', 'seatNumber type')
            .sort({ startTime: -1 })
            .skip(skip)
            .limit(Number(limit));

        const total = await Booking.countDocuments(query);

        res.json({
            success: true,
            count: bookings.length,
            total,
            pages: Math.ceil(total / Number(limit)),
            currentPage: Number(page),
            bookings
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to get bookings',
            error: error.message
        });
    }
};

// @desc    Get today's bookings
// @route   GET /api/librarian/bookings/today
// @access  Private (Librarian)
const getTodayBookings = async (req, res) => {
    try {
        const library = await Library.findOne({ ownerId: req.user._id });

        if (!library) {
            return res.status(404).json({
                success: false,
                message: 'You do not have a library'
            });
        }

        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);

        const bookings = await Booking.find({
            libraryId: library._id,
            startTime: { $gte: startOfDay, $lte: endOfDay },
            status: { $in: ['confirmed', 'checked_in'] }
        })
            .populate('userId', 'name email phone')
            .populate('seatId', 'seatNumber type floor section')
            .sort({ startTime: 1 });

        res.json({
            success: true,
            count: bookings.length,
            bookings
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to get today bookings',
            error: error.message
        });
    }
};

// @desc    Check in booking
// @route   POST /api/librarian/booking/:id/check-in
// @access  Private (Librarian)
const checkInBooking = async (req, res) => {
    try {
        const library = await Library.findOne({ ownerId: req.user._id });

        const booking = await Booking.findOne({
            _id: req.params.id,
            libraryId: library._id,
            status: 'confirmed'
        });

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found or not eligible for check-in'
            });
        }

        booking.status = 'checked_in';
        booking.checkInTime = new Date();
        await booking.save();

        res.json({
            success: true,
            message: 'Check-in successful',
            booking
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to check in',
            error: error.message
        });
    }
};

// @desc    Check out booking
// @route   POST /api/librarian/booking/:id/check-out
// @access  Private (Librarian)
const checkOutBooking = async (req, res) => {
    try {
        const library = await Library.findOne({ ownerId: req.user._id });

        const booking = await Booking.findOne({
            _id: req.params.id,
            libraryId: library._id,
            status: 'checked_in'
        });

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found or not eligible for check-out'
            });
        }

        booking.status = 'checked_out';
        booking.checkOutTime = new Date();
        await booking.save();

        res.json({
            success: true,
            message: 'Check-out successful',
            booking
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to check out',
            error: error.message
        });
    }
};

// @desc    Get earnings
// @route   GET /api/librarian/earnings
// @access  Private (Librarian)
const getEarnings = async (req, res) => {
    try {
        const library = await Library.findOne({ ownerId: req.user._id });

        if (!library) {
            return res.status(404).json({
                success: false,
                message: 'You do not have a library'
            });
        }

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
            default:
                startDate.setMonth(startDate.getMonth() - 1);
        }

        // Get completed bookings
        const bookings = await Booking.find({
            libraryId: library._id,
            status: { $in: ['checked_out', 'completed'] },
            createdAt: { $gte: startDate }
        });

        const totalEarnings = bookings.reduce((sum, booking) => sum + booking.amount.subtotal, 0);
        const platformFees = bookings.reduce((sum, booking) => sum + booking.amount.platformFee, 0);
        const netEarnings = totalEarnings - platformFees;

        // Daily breakdown
        const dailyEarnings = await Booking.aggregate([
            {
                $match: {
                    libraryId: library._id,
                    status: { $in: ['checked_out', 'completed'] },
                    createdAt: { $gte: startDate }
                }
            },
            {
                $group: {
                    _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
                    earnings: { $sum: '$amount.subtotal' },
                    bookings: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        res.json({
            success: true,
            period,
            summary: {
                totalEarnings,
                platformFees,
                netEarnings,
                totalBookings: bookings.length
            },
            dailyEarnings
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to get earnings',
            error: error.message
        });
    }
};

// @desc    Get dashboard stats
// @route   GET /api/librarian/dashboard
// @access  Private (Librarian)
const getDashboardStats = async (req, res) => {
    try {
        const library = await Library.findOne({ ownerId: req.user._id });

        if (!library) {
            return res.json({
                success: true,
                hasLibrary: false,
                message: 'Create a library to see your dashboard'
            });
        }

        // Today's stats
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);

        const todayBookings = await Booking.countDocuments({
            libraryId: library._id,
            startTime: { $gte: startOfDay, $lte: endOfDay },
            status: { $in: ['confirmed', 'checked_in', 'checked_out'] }
        });

        const activeBookings = await Booking.countDocuments({
            libraryId: library._id,
            status: { $in: ['confirmed', 'checked_in'] }
        });

        // This month earnings
        const startOfMonth = new Date();
        startOfMonth.setDate(1);
        startOfMonth.setHours(0, 0, 0, 0);

        const monthlyBookings = await Booking.find({
            libraryId: library._id,
            status: { $in: ['checked_out', 'completed'] },
            createdAt: { $gte: startOfMonth }
        });

        const monthlyEarnings = monthlyBookings.reduce((sum, b) => sum + b.amount.subtotal, 0);

        const totalSeats = await Seat.countDocuments({ libraryId: library._id, isActive: true });
        const availableSeats = await Seat.countDocuments({ libraryId: library._id, isActive: true, isAvailable: true });

        res.json({
            success: true,
            hasLibrary: true,
            library: {
                name: library.name,
                isApproved: library.isApproved,
                approvalStatus: library.approvalStatus,
                rating: library.rating
            },
            stats: {
                todayBookings,
                activeBookings,
                monthlyEarnings,
                totalSeats,
                availableSeats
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

// @desc    Update librarian profile and KYC
// @route   PUT /api/librarian/profile
// @access  Private (Librarian)
const updateProfile = async (req, res) => {
    try {
        const { name, phone, kycDocuments, bankDetails } = req.body;

        const updateData = { name, phone };

        if (kycDocuments) {
            updateData.kycDocuments = kycDocuments;
            updateData.kycStatus = 'submitted';
        }

        if (bankDetails) {
            updateData.bankDetails = bankDetails;
        }

        const user = await User.findByIdAndUpdate(
            req.user._id,
            updateData,
            { new: true, runValidators: true }
        );

        res.json({
            success: true,
            message: 'Profile updated successfully',
            user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update profile',
            error: error.message
        });
    }
};

module.exports = {
    getMyLibrary,
    createLibrary,
    updateLibrary,
    getSeats,
    addSeat,
    updateSeat,
    deleteSeat,
    getBookings,
    getTodayBookings,
    checkInBooking,
    checkOutBooking,
    getEarnings,
    getDashboardStats,
    updateProfile
};
