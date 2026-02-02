const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/studentController');
const { protect } = require('../middlewares/authMiddleware');
const { isStudent } = require('../middlewares/roleMiddleware');

// All routes require authentication and student role
router.use(protect);
router.use(isStudent);

// Profile
router.get('/profile', getProfile);
router.put('/profile', updateProfile);

// Bookings
router.get('/bookings', getBookings);
router.get('/bookings/active', getActiveBookings);
router.post('/book-seat', bookSeat);
router.post('/verify-payment', verifyPayment);
router.post('/cancel-booking', cancelBooking);

// Payments & Wallet
router.get('/payments', getPayments);
router.get('/wallet', getWallet);

// Reviews
router.post('/review', addReview);

module.exports = router;
