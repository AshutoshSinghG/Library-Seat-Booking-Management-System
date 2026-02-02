const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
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
    bookingId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Booking'
    },
    rating: {
        type: Number,
        required: [true, 'Please add a rating'],
        min: [1, 'Rating must be at least 1'],
        max: [5, 'Rating cannot exceed 5']
    },
    title: {
        type: String,
        maxlength: [100, 'Title cannot exceed 100 characters']
    },
    comment: {
        type: String,
        maxlength: [1000, 'Comment cannot exceed 1000 characters']
    },
    aspects: {
        cleanliness: { type: Number, min: 1, max: 5 },
        ambiance: { type: Number, min: 1, max: 5 },
        facilities: { type: Number, min: 1, max: 5 },
        value: { type: Number, min: 1, max: 5 },
        staff: { type: Number, min: 1, max: 5 }
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    helpfulCount: {
        type: Number,
        default: 0
    },
    response: {
        text: String,
        respondedAt: Date,
        respondedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

// Compound index for one review per user per library
reviewSchema.index({ userId: 1, libraryId: 1 }, { unique: true });

// Update library rating after save
reviewSchema.post('save', async function () {
    await this.constructor.updateLibraryRating(this.libraryId);
});

reviewSchema.post('remove', async function () {
    await this.constructor.updateLibraryRating(this.libraryId);
});

// Static method to calculate and update library rating
reviewSchema.statics.updateLibraryRating = async function (libraryId) {
    const Library = mongoose.model('Library');

    const stats = await this.aggregate([
        { $match: { libraryId: libraryId, isActive: true } },
        {
            $group: {
                _id: '$libraryId',
                averageRating: { $avg: '$rating' },
                count: { $sum: 1 }
            }
        }
    ]);

    if (stats.length > 0) {
        await Library.findByIdAndUpdate(libraryId, {
            'rating.average': Math.round(stats[0].averageRating * 10) / 10,
            'rating.count': stats[0].count
        });
    } else {
        await Library.findByIdAndUpdate(libraryId, {
            'rating.average': 0,
            'rating.count': 0
        });
    }
};

module.exports = mongoose.model('Review', reviewSchema);
