const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/librarianController');
const { protect } = require('../middlewares/authMiddleware');
const { isLibrarian } = require('../middlewares/roleMiddleware');

// All routes require authentication and librarian role
router.use(protect);
router.use(isLibrarian);

// Dashboard
router.get('/dashboard', getDashboardStats);

// Library management
router.get('/library', getMyLibrary);
router.post('/library', createLibrary);
router.put('/library/:id', updateLibrary);

// Seat management
router.get('/seats', getSeats);
router.post('/seat', addSeat);
router.put('/seat/:id', updateSeat);
router.delete('/seat/:id', deleteSeat);

// Bookings
router.get('/bookings', getBookings);
router.get('/bookings/today', getTodayBookings);
router.post('/booking/:id/check-in', checkInBooking);
router.post('/booking/:id/check-out', checkOutBooking);

// Earnings
router.get('/earnings', getEarnings);

// Profile
router.put('/profile', updateProfile);

module.exports = router;
