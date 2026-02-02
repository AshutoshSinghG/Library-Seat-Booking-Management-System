const User = require('../models/User');
const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
const Seat = require('../models/Seat');
const Library = require('../models/Library');
const Review = require('../models/Review');
const Razorpay = require('razorpay');
const crypto = require('crypto');

// Initialize Razorpay
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

// @desc    Get student profile
// @route   GET /api/student/profile
// @access  Private (Student)
const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        res.json({
            success: true,
            user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to get profile',
            error: error.message
        });
    }
};

// @desc    Update student profile
// @route   PUT /api/student/profile
// @access  Private (Student)
const updateProfile = async (req, res) => {
    try {
        const { name, phone, avatar } = req.body;

        const user = await User.findByIdAndUpdate(
            req.user._id,
            { name, phone, avatar },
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

// @desc    Get student bookings
// @route   GET /api/student/bookings
// @access  Private (Student)
const getBookings = async (req, res) => {
    try {
        const { status, page = 1, limit = 10 } = req.query;

        const query = { userId: req.user._id };
        if (status) {
            query.status = status;
        }

        const skip = (Number(page) - 1) * Number(limit);

        const bookings = await Booking.find(query)
            .populate('libraryId', 'name address images')
            .populate('seatId', 'seatNumber type')
            .sort({ createdAt: -1 })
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

// @desc    Get active bookings
// @route   GET /api/student/bookings/active
// @access  Private (Student)
const getActiveBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({
            userId: req.user._id,
            status: { $in: ['confirmed', 'checked_in'] },
            endTime: { $gte: new Date() }
        })
            .populate('libraryId', 'name address images contactPhone')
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
            message: 'Failed to get active bookings',
            error: error.message
        });
    }
};

// @desc    Book a seat
// @route   POST /api/student/book-seat
// @access  Private (Student)
const bookSeat = async (req, res) => {
    try {
        const {
            libraryId,
            seatId,
            bookingType,
            startTime,
            endTime,
            paymentMethod = 'razorpay'
        } = req.body;

        // Validate inputs
        if (!libraryId || !seatId || !startTime || !endTime || !bookingType) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields'
            });
        }

        // Check library
        const library = await Library.findById(libraryId);
        if (!library || !library.isApproved) {
            return res.status(404).json({
                success: false,
                message: 'Library not found or not approved'
            });
        }

        // Check seat
        const seat = await Seat.findById(seatId);
        if (!seat || seat.libraryId.toString() !== libraryId) {
            return res.status(404).json({
                success: false,
                message: 'Seat not found'
            });
        }

        // Check availability
        const isAvailable = await seat.isAvailableForSlot(startTime, endTime);
        if (!isAvailable) {
            return res.status(400).json({
                success: false,
                message: 'Seat is not available for the selected time slot'
            });
        }

        // Calculate amount
        const start = new Date(startTime);
        const end = new Date(endTime);
        const hours = Math.ceil((end - start) / (1000 * 60 * 60));

        let subtotal = 0;
        let durationValue = hours;
        let durationUnit = 'hours';

        switch (bookingType) {
            case 'hourly':
                subtotal = seat.pricing.hourly * hours;
                break;
            case 'daily':
                const days = Math.ceil(hours / 24);
                subtotal = seat.pricing.daily * days;
                durationValue = days;
                durationUnit = 'days';
                break;
            case 'weekly':
                const weeks = Math.ceil(hours / (24 * 7));
                subtotal = seat.pricing.weekly * weeks;
                durationValue = weeks;
                durationUnit = 'weeks';
                break;
            case 'monthly':
                const months = Math.ceil(hours / (24 * 30));
                subtotal = seat.pricing.monthly * months;
                durationValue = months;
                durationUnit = 'months';
                break;
            default:
                subtotal = seat.pricing.hourly * hours;
        }

        const platformFee = Math.round(subtotal * 0.05); // 5% platform fee
        const gst = Math.round((subtotal + platformFee) * 0.18); // 18% GST
        const total = subtotal + platformFee + gst;

        // Create booking
        const booking = await Booking.create({
            userId: req.user._id,
            libraryId,
            seatId,
            bookingType,
            startTime: start,
            endTime: end,
            duration: { value: durationValue, unit: durationUnit },
            amount: { subtotal, platformFee, gst, total },
            status: 'pending'
        });

        // Handle payment
        if (paymentMethod === 'wallet') {
            const user = await User.findById(req.user._id);
            if (user.walletBalance >= total) {
                // Deduct from wallet
                user.walletBalance -= total;
                await user.save();

                // Create payment record
                const payment = await Payment.create({
                    userId: req.user._id,
                    bookingId: booking._id,
                    amount: total,
                    method: 'wallet',
                    type: 'booking',
                    status: 'completed',
                    walletTransactionType: 'debit'
                });

                // Update booking
                booking.status = 'confirmed';
                booking.paymentId = payment._id;
                await booking.save();

                return res.status(201).json({
                    success: true,
                    message: 'Booking confirmed successfully',
                    booking,
                    paymentMethod: 'wallet'
                });
            } else {
                return res.status(400).json({
                    success: false,
                    message: 'Insufficient wallet balance'
                });
            }
        }

        // Create Razorpay order
        const razorpayOrder = await razorpay.orders.create({
            amount: total * 100, // Amount in paise
            currency: 'INR',
            receipt: `booking_${booking._id}`,
            notes: {
                bookingId: booking._id.toString(),
                userId: req.user._id.toString()
            }
        });

        // Create payment record
        const payment = await Payment.create({
            userId: req.user._id,
            bookingId: booking._id,
            amount: total,
            method: 'razorpay',
            type: 'booking',
            status: 'pending',
            razorpayOrderId: razorpayOrder.id,
            metadata: { libraryId, seatId }
        });

        booking.paymentId = payment._id;
        await booking.save();

        res.status(201).json({
            success: true,
            message: 'Booking created, please complete payment',
            booking,
            order: {
                id: razorpayOrder.id,
                amount: razorpayOrder.amount,
                currency: razorpayOrder.currency
            },
            key: process.env.RAZORPAY_KEY_ID
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to create booking',
            error: error.message
        });
    }
};

// @desc    Verify payment
// @route   POST /api/student/verify-payment
// @access  Private (Student)
const verifyPayment = async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            bookingId
        } = req.body;

        // Verify signature
        const sign = razorpay_order_id + '|' + razorpay_payment_id;
        const expectedSign = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(sign)
            .digest('hex');

        if (razorpay_signature !== expectedSign) {
            return res.status(400).json({
                success: false,
                message: 'Invalid payment signature'
            });
        }

        // Update payment
        const payment = await Payment.findOneAndUpdate(
            { razorpayOrderId: razorpay_order_id },
            {
                razorpayPaymentId: razorpay_payment_id,
                razorpaySignature: razorpay_signature,
                status: 'completed'
            },
            { new: true }
        );

        // Update booking
        const booking = await Booking.findByIdAndUpdate(
            bookingId,
            { status: 'confirmed' },
            { new: true }
        ).populate('libraryId', 'name address')
            .populate('seatId', 'seatNumber type');

        res.json({
            success: true,
            message: 'Payment verified and booking confirmed',
            booking
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Payment verification failed',
            error: error.message
        });
    }
};

// @desc    Cancel booking
// @route   POST /api/student/cancel-booking
// @access  Private (Student)
const cancelBooking = async (req, res) => {
    try {
        const { bookingId, reason } = req.body;

        const booking = await Booking.findOne({
            _id: bookingId,
            userId: req.user._id
        });

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        if (!booking.canBeCancelled()) {
            return res.status(400).json({
                success: false,
                message: 'This booking cannot be cancelled'
            });
        }

        // Calculate refund
        const refundAmount = booking.calculateRefund();

        // Update booking
        booking.status = 'cancelled';
        booking.cancelledAt = new Date();
        booking.cancellationReason = reason;
        booking.refundAmount = refundAmount;
        await booking.save();

        // Add refund to wallet
        if (refundAmount > 0) {
            const user = await User.findById(req.user._id);
            user.walletBalance += refundAmount;
            await user.save();

            // Create refund payment record
            await Payment.create({
                userId: req.user._id,
                bookingId: booking._id,
                amount: refundAmount,
                method: 'wallet',
                type: 'refund',
                status: 'completed',
                walletTransactionType: 'credit',
                description: `Refund for cancelled booking`
            });
        }

        res.json({
            success: true,
            message: refundAmount > 0
                ? `Booking cancelled. ₹${refundAmount} refunded to wallet`
                : 'Booking cancelled. No refund applicable',
            refundAmount,
            booking
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to cancel booking',
            error: error.message
        });
    }
};

// @desc    Get payment history
// @route   GET /api/student/payments
// @access  Private (Student)
const getPayments = async (req, res) => {
    try {
        const { page = 1, limit = 10, type } = req.query;

        const query = { userId: req.user._id };
        if (type) {
            query.type = type;
        }

        const skip = (Number(page) - 1) * Number(limit);

        const payments = await Payment.find(query)
            .populate('bookingId', 'libraryId seatId startTime endTime')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(Number(limit));

        const total = await Payment.countDocuments(query);

        res.json({
            success: true,
            count: payments.length,
            total,
            pages: Math.ceil(total / Number(limit)),
            payments
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to get payments',
            error: error.message
        });
    }
};

// @desc    Get wallet balance and transactions
// @route   GET /api/student/wallet
// @access  Private (Student)
const getWallet = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('walletBalance');

        const transactions = await Payment.find({
            userId: req.user._id,
            method: 'wallet'
        })
            .select('amount walletTransactionType description createdAt')
            .sort({ createdAt: -1 })
            .limit(20);

        res.json({
            success: true,
            balance: user.walletBalance,
            transactions
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to get wallet',
            error: error.message
        });
    }
};

// @desc    Add review for a library
// @route   POST /api/student/review
// @access  Private (Student)
const addReview = async (req, res) => {
    try {
        const { libraryId, rating, title, comment, aspects } = req.body;

        // Check if user has a completed booking at this library
        const hasBooking = await Booking.findOne({
            userId: req.user._id,
            libraryId,
            status: { $in: ['checked_out', 'completed'] }
        });

        // Create review
        const review = await Review.create({
            userId: req.user._id,
            libraryId,
            bookingId: hasBooking?._id,
            rating,
            title,
            comment,
            aspects,
            isVerified: !!hasBooking
        });

        await review.populate('userId', 'name avatar');

        res.status(201).json({
            success: true,
            message: 'Review added successfully',
            review
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'You have already reviewed this library'
            });
        }
        res.status(500).json({
            success: false,
            message: 'Failed to add review',
            error: error.message
        });
    }
};

module.exports = {
    getProfile,
    updateProfile,
    getBookings,
    getActiveBookings,
    bookSeat,
    verifyPayment,
    cancelBooking,
    getPayments,
    getWallet,
    addReview
};
