const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    libraryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Library',
        required: true
    },
    seatId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Seat',
        required: true
    },
    bookingType: {
        type: String,
        enum: ['hourly', 'daily', 'weekly', 'monthly'],
        required: true
    },
    startTime: {
        type: Date,
        required: true
    },
    endTime: {
        type: Date,
        required: true
    },
    duration: {
        value: { type: Number, required: true },
        unit: { type: String, enum: ['hours', 'days', 'weeks', 'months'] }
    },
    amount: {
        subtotal: { type: Number, required: true },
        discount: { type: Number, default: 0 },
        platformFee: { type: Number, default: 0 },
        gst: { type: Number, default: 0 },
        total: { type: Number, required: true }
    },
    status: {
        type: String,
        enum: [
            'pending',       // Awaiting payment
            'confirmed',     // Payment done, booking confirmed
            'checked_in',    // Student has checked in
            'checked_out',   // Session completed
            'cancelled',     // Cancelled by user
            'refunded',      // Refund processed
            'expired',       // Time passed without check-in
            'no_show'        // User didn't show up
        ],
        default: 'pending'
    },
    paymentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Payment'
    },
    checkInTime: Date,
    checkOutTime: Date,
    cancelledAt: Date,
    cancellationReason: String,
    refundAmount: {
        type: Number,
        default: 0
    },
    notes: String,
    isExtended: {
        type: Boolean,
        default: false
    },
    originalEndTime: Date,
    extensionPaymentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Payment'
    }
}, {
    timestamps: true
});

// Indexes
bookingSchema.index({ userId: 1, status: 1 });
bookingSchema.index({ libraryId: 1, status: 1 });
bookingSchema.index({ seatId: 1, startTime: 1, endTime: 1 });
bookingSchema.index({ createdAt: -1 });

// Virtual for booking duration in hours
bookingSchema.virtual('durationHours').get(function () {
    return Math.ceil((this.endTime - this.startTime) / (1000 * 60 * 60));
});

// Check if booking can be cancelled
bookingSchema.methods.canBeCancelled = function () {
    if (['cancelled', 'refunded', 'checked_out', 'expired'].includes(this.status)) {
        return false;
    }
    // Can cancel if more than 2 hours before start time
    const hoursUntilStart = (new Date(this.startTime) - new Date()) / (1000 * 60 * 60);
    return hoursUntilStart > 2;
};

// Calculate refund amount based on cancellation policy
bookingSchema.methods.calculateRefund = function () {
    const hoursUntilStart = (new Date(this.startTime) - new Date()) / (1000 * 60 * 60);

    if (hoursUntilStart > 24) {
        return this.amount.total; // Full refund
    } else if (hoursUntilStart > 12) {
        return this.amount.total * 0.75; // 75% refund
    } else if (hoursUntilStart > 2) {
        return this.amount.total * 0.50; // 50% refund
    }
    return 0; // No refund
};

module.exports = mongoose.model('Booking', bookingSchema);
