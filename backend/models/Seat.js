const mongoose = require('mongoose');

const seatSchema = new mongoose.Schema({
    libraryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Library',
        required: true
    },
    seatNumber: {
        type: String,
        required: [true, 'Please add a seat number'],
        trim: true
    },
    type: {
        type: String,
        enum: ['regular', 'premium', 'cabin', 'computer', 'group'],
        default: 'regular'
    },
    description: {
        type: String,
        maxlength: [200, 'Description cannot exceed 200 characters']
    },
    amenities: [{
        type: String,
        enum: ['power_outlet', 'table_lamp', 'locker', 'computer', 'monitor', 'headphones']
    }],
    pricing: {
        hourly: { type: Number, required: true, min: 0 },
        daily: { type: Number, min: 0 },
        weekly: { type: Number, min: 0 },
        monthly: { type: Number, min: 0 }
    },
    floor: {
        type: Number,
        default: 0
    },
    section: {
        type: String,
        default: 'A'
    },
    isAvailable: {
        type: Boolean,
        default: true
    },
    isActive: {
        type: Boolean,
        default: true
    },
    currentBooking: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Booking'
    }
}, {
    timestamps: true
});

// Compound index for unique seat number per library
seatSchema.index({ libraryId: 1, seatNumber: 1 }, { unique: true });

// Check if seat is available for a time slot
seatSchema.methods.isAvailableForSlot = async function (startTime, endTime) {
    const Booking = mongoose.model('Booking');

    const conflictingBooking = await Booking.findOne({
        seatId: this._id,
        status: { $in: ['confirmed', 'checked_in'] },
        $or: [
            {
                startTime: { $lt: new Date(endTime) },
                endTime: { $gt: new Date(startTime) }
            }
        ]
    });

    return !conflictingBooking;
};

module.exports = mongoose.model('Seat', seatSchema);
