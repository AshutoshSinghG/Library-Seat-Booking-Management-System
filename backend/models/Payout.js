const mongoose = require('mongoose');

const payoutSchema = new mongoose.Schema({
    librarianId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    libraryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Library',
        required: true
    },
    amount: {
        type: Number,
        required: true,
        min: 0
    },
    commission: {
        percentage: { type: Number, default: 10 },
        amount: { type: Number, default: 0 }
    },
    netAmount: {
        type: Number,
        required: true
    },
    periodStart: {
        type: Date,
        required: true
    },
    periodEnd: {
        type: Date,
        required: true
    },
    bookingsCount: {
        type: Number,
        default: 0
    },
    bookingIds: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Booking'
    }],
    status: {
        type: String,
        enum: ['pending', 'processing', 'completed', 'failed'],
        default: 'pending'
    },
    paymentMethod: {
        type: String,
        enum: ['bank_transfer', 'upi', 'cheque'],
        default: 'bank_transfer'
    },
    bankDetails: {
        accountNumber: String,
        ifscCode: String,
        accountHolderName: String
    },
    transactionId: String,
    processedAt: Date,
    processedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    notes: String,
    failureReason: String
}, {
    timestamps: true
});

// Indexes
payoutSchema.index({ librarianId: 1, status: 1 });
payoutSchema.index({ createdAt: -1 });
payoutSchema.index({ status: 1 });

module.exports = mongoose.model('Payout', payoutSchema);
