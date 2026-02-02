const Library = require('../models/Library');
const Seat = require('../models/Seat');
const Review = require('../models/Review');

// @desc    Get all approved libraries
// @route   GET /api/libraries
// @access  Public
const getLibraries = async (req, res) => {
    try {
        const {
            city,
            pincode,
            search,
            amenities,
            minPrice,
            maxPrice,
            rating,
            page = 1,
            limit = 10,
            sortBy = 'rating.average',
            sortOrder = 'desc'
        } = req.query;

        const query = { isApproved: true, isActive: true };

        // City filter
        if (city) {
            query['address.city'] = { $regex: city, $options: 'i' };
        }

        // Pincode filter
        if (pincode) {
            query['address.pincode'] = pincode;
        }

        // Search by name or description
        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        // Amenities filter
        if (amenities) {
            const amenitiesArray = amenities.split(',');
            query.amenities = { $all: amenitiesArray };
        }

        // Price filter (based on hourly pricing)
        if (minPrice || maxPrice) {
            query['pricing.hourly'] = {};
            if (minPrice) query['pricing.hourly'].$gte = Number(minPrice);
            if (maxPrice) query['pricing.hourly'].$lte = Number(maxPrice);
        }

        // Rating filter
        if (rating) {
            query['rating.average'] = { $gte: Number(rating) };
        }

        // Sorting
        const sort = {};
        sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

        // Pagination
        const skip = (Number(page) - 1) * Number(limit);

        const libraries = await Library.find(query)
            .select('name description address images amenities pricing rating totalSeats availableSeats timings')
            .sort(sort)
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
            message: 'Failed to fetch libraries',
            error: error.message
        });
    }
};

// @desc    Get single library by ID
// @route   GET /api/library/:id
// @access  Public
const getLibraryById = async (req, res) => {
    try {
        const library = await Library.findOne({
            _id: req.params.id,
            isApproved: true,
            isActive: true
        }).populate('ownerId', 'name email phone');

        if (!library) {
            return res.status(404).json({
                success: false,
                message: 'Library not found'
            });
        }

        res.json({
            success: true,
            library
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch library',
            error: error.message
        });
    }
};

// @desc    Get seats for a library
// @route   GET /api/library/:id/seats
// @access  Public
const getLibrarySeats = async (req, res) => {
    try {
        const { type, available, date, startTime, endTime } = req.query;

        const query = {
            libraryId: req.params.id,
            isActive: true
        };

        // Filter by seat type
        if (type) {
            query.type = type;
        }

        // Filter by availability
        if (available === 'true') {
            query.isAvailable = true;
        }

        const seats = await Seat.find(query)
            .select('seatNumber type description amenities pricing floor section isAvailable')
            .sort({ floor: 1, section: 1, seatNumber: 1 });

        // If date and time range provided, check actual availability
        if (date && startTime && endTime) {
            const startDateTime = new Date(`${date}T${startTime}`);
            const endDateTime = new Date(`${date}T${endTime}`);

            const availableSeats = await Promise.all(
                seats.map(async (seat) => {
                    const isAvailable = await seat.isAvailableForSlot(startDateTime, endDateTime);
                    return {
                        ...seat.toObject(),
                        isAvailableForSlot: isAvailable
                    };
                })
            );

            return res.json({
                success: true,
                count: availableSeats.length,
                seats: availableSeats
            });
        }

        res.json({
            success: true,
            count: seats.length,
            seats
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch seats',
            error: error.message
        });
    }
};

// @desc    Get reviews for a library
// @route   GET /api/library/:id/reviews
// @access  Public
const getLibraryReviews = async (req, res) => {
    try {
        const { page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;

        const skip = (Number(page) - 1) * Number(limit);
        const sort = {};
        sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

        const reviews = await Review.find({
            libraryId: req.params.id,
            isActive: true
        })
            .populate('userId', 'name avatar')
            .select('rating title comment aspects createdAt helpfulCount response isVerified')
            .sort(sort)
            .skip(skip)
            .limit(Number(limit));

        const total = await Review.countDocuments({
            libraryId: req.params.id,
            isActive: true
        });

        // Get rating breakdown
        const ratingStats = await Review.aggregate([
            { $match: { libraryId: require('mongoose').Types.ObjectId(req.params.id), isActive: true } },
            {
                $group: {
                    _id: '$rating',
                    count: { $sum: 1 }
                }
            }
        ]);

        const ratingBreakdown = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        ratingStats.forEach(stat => {
            ratingBreakdown[stat._id] = stat.count;
        });

        res.json({
            success: true,
            count: reviews.length,
            total,
            pages: Math.ceil(total / Number(limit)),
            currentPage: Number(page),
            ratingBreakdown,
            reviews
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch reviews',
            error: error.message
        });
    }
};

// @desc    Get nearby libraries (by city/pincode)
// @route   GET /api/libraries/nearby
// @access  Public
const getNearbyLibraries = async (req, res) => {
    try {
        const { city, pincode, limit = 6 } = req.query;

        if (!city && !pincode) {
            return res.status(400).json({
                success: false,
                message: 'Please provide city or pincode'
            });
        }

        const query = { isApproved: true, isActive: true };

        if (pincode) {
            query['address.pincode'] = pincode;
        } else if (city) {
            query['address.city'] = { $regex: city, $options: 'i' };
        }

        const libraries = await Library.find(query)
            .select('name address images pricing rating availableSeats')
            .sort({ 'rating.average': -1 })
            .limit(Number(limit));

        res.json({
            success: true,
            count: libraries.length,
            libraries
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch nearby libraries',
            error: error.message
        });
    }
};

module.exports = {
    getLibraries,
    getLibraryById,
    getLibrarySeats,
    getLibraryReviews,
    getNearbyLibraries
};
