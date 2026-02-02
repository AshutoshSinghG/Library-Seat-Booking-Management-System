const mongoose = require('mongoose');

const librarySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a library name'],
        trim: true,
        maxlength: [100, 'Name cannot exceed 100 characters']
    },
    description: {
        type: String,
        maxlength: [1000, 'Description cannot exceed 1000 characters']
    },
    address: {
        street: {
            type: String,
            required: [true, 'Please add street address']
        },
        city: {
            type: String,
            required: [true, 'Please add city']
        },
        state: {
            type: String,
            required: [true, 'Please add state']
        },
        pincode: {
            type: String,
            required: [true, 'Please add pincode'],
            match: [/^\d{6}$/, 'Please add a valid 6-digit pincode']
        },
        landmark: String
    },
    location: {
        type: {
            type: String,
            enum: ['Point'],
            default: 'Point'
        },
        coordinates: {
            type: [Number],
            default: [0, 0]
        }
    },
    ownerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    images: [{
        type: String
    }],
    amenities: [{
        type: String,
        enum: [
            'wifi',
            'ac',
            'power_outlets',
            'lockers',
            'cafeteria',
            'parking',
            'water_dispenser',
            'restrooms',
            'printing',
            'cctv',
            'first_aid',
            'wheelchair_accessible'
        ]
    }],
    timings: {
        monday: { open: String, close: String, isClosed: { type: Boolean, default: false } },
        tuesday: { open: String, close: String, isClosed: { type: Boolean, default: false } },
        wednesday: { open: String, close: String, isClosed: { type: Boolean, default: false } },
        thursday: { open: String, close: String, isClosed: { type: Boolean, default: false } },
        friday: { open: String, close: String, isClosed: { type: Boolean, default: false } },
        saturday: { open: String, close: String, isClosed: { type: Boolean, default: false } },
        sunday: { open: String, close: String, isClosed: { type: Boolean, default: true } }
    },
    pricing: {
        hourly: { type: Number, default: 0 },
        daily: { type: Number, default: 0 },
        weekly: { type: Number, default: 0 },
        monthly: { type: Number, default: 0 }
    },
    totalSeats: {
        type: Number,
        default: 0
    },
    availableSeats: {
        type: Number,
        default: 0
    },
    rating: {
        average: { type: Number, default: 0, min: 0, max: 5 },
        count: { type: Number, default: 0 }
    },
    isApproved: {
        type: Boolean,
        default: false
    },
    approvalStatus: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending'
    },
    rejectionReason: String,
    isActive: {
        type: Boolean,
        default: true
    },
    contactPhone: {
        type: String,
        match: [/^[6-9]\d{9}$/, 'Please add a valid phone number']
    },
    contactEmail: {
        type: String,
        match: [/^\S+@\S+\.\S+$/, 'Please add a valid email']
    },
    rules: [{
        type: String
    }]
}, {
    timestamps: true
});

// Index for geospatial queries
librarySchema.index({ location: '2dsphere' });

// Index for search
librarySchema.index({ name: 'text', 'address.city': 'text' });

// Update available seats count
librarySchema.methods.updateSeatCount = async function () {
    const Seat = mongoose.model('Seat');
    const totalSeats = await Seat.countDocuments({ libraryId: this._id });
    const availableSeats = await Seat.countDocuments({ libraryId: this._id, isAvailable: true });

    this.totalSeats = totalSeats;
    this.availableSeats = availableSeats;
    await this.save();
};

module.exports = mongoose.model('Library', librarySchema);
