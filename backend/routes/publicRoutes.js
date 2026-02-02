const express = require('express');
const router = express.Router();
const {
    getLibraries,
    getLibraryById,
    getLibrarySeats,
    getLibraryReviews,
    getNearbyLibraries
} = require('../controllers/libraryController');

// Public library routes
router.get('/libraries', getLibraries);
router.get('/libraries/nearby', getNearbyLibraries);
router.get('/library/:id', getLibraryById);
router.get('/library/:id/seats', getLibrarySeats);
router.get('/library/:id/reviews', getLibraryReviews);

module.exports = router;
