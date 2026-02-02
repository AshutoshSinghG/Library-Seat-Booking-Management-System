const express = require('express');
const router = express.Router();
const {
    getUsers,
    getUserById,
    updateUser,
    getLibraries,
    approveLibrary,
    getAnalytics,
    getPayouts,
    processPayout,
    createPayout,
    getDashboardStats
} = require('../controllers/adminController');
const { protect } = require('../middlewares/authMiddleware');
const { isAdmin } = require('../middlewares/roleMiddleware');

// All routes require authentication and admin role
router.use(protect);
router.use(isAdmin);

// Dashboard
router.get('/dashboard', getDashboardStats);

// User management
router.get('/users', getUsers);
router.get('/user/:id', getUserById);
router.put('/user/:id', updateUser);

// Library management
router.get('/libraries', getLibraries);
router.put('/library/approve/:id', approveLibrary);

// Analytics
router.get('/analytics', getAnalytics);

// Payouts
router.get('/payouts', getPayouts);
router.post('/payout', processPayout);
router.post('/payout/create', createPayout);

module.exports = router;
