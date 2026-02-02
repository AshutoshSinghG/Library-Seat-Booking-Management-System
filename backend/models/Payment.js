const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    bookingId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Booking'
    },
    amount: {
        type: Number,
        required: true,
        min: 0
    },
    currency: {
        type: String,
        default: 'INR'
    },
    method: {
        type: String,
        enum: ['razorpay', 'wallet', 'upi', 'card', 'netbanking'],
        required: true
    },
    type: {
        type: String,
        enum: ['booking', 'extension', 'wallet_recharge', 'refund', 'payout'],
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'processing', 'completed', 'failed', 'refunded'],
        default: 'pending'
    },
    razorpayOrderId: String,
    razorpayPaymentId: String,
    razorpaySignature: String,
    walletTransactionType: {
        type: String,
        enum: ['credit', 'debit']
    },
    description: String,
    metadata: {
        libraryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Library' },
        seatId: { type: mongoose.Schema.Types.ObjectId, ref: 'Seat' }
    },
    refundId: String,
    refundAmount: { type: Number, default: 0 },
    refundedAt: Date,
    failureReason: String
}, {
    timestamps: true
});

// Indexes
paymentSchema.index({ userId: 1, createdAt: -1 });
paymentSchema.index({ bookingId: 1 });
paymentSchema.index({ razorpayOrderId: 1 });
paymentSchema.index({ status: 1 });

module.exports = mongoose.model('Payment', paymentSchema);
