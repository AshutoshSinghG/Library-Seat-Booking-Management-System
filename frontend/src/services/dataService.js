import api from './api';

export const libraryService = {
    // Public endpoints
    getLibraries: async (params) => {
        const response = await api.get('/libraries', { params });
        return response.data;
    },

    getNearbyLibraries: async (params) => {
        const response = await api.get('/libraries/nearby', { params });
        return response.data;
    },

    getLibraryById: async (id) => {
        const response = await api.get(`/library/${id}`);
        return response.data;
    },

    getLibrarySeats: async (id, params) => {
        const response = await api.get(`/library/${id}/seats`, { params });
        return response.data;
    },

    getLibraryReviews: async (id, params) => {
        const response = await api.get(`/library/${id}/reviews`, { params });
        return response.data;
    },
};

export const studentService = {
    getProfile: async () => {
        const response = await api.get('/student/profile');
        return response.data;
    },

    updateProfile: async (data) => {
        const response = await api.put('/student/profile', data);
        return response.data;
    },

    getBookings: async (params) => {
        const response = await api.get('/student/bookings', { params });
        return response.data;
    },

    getActiveBookings: async () => {
        const response = await api.get('/student/bookings/active');
        return response.data;
    },

    bookSeat: async (data) => {
        const response = await api.post('/student/book-seat', data);
        return response.data;
    },

    verifyPayment: async (data) => {
        const response = await api.post('/student/verify-payment', data);
        return response.data;
    },

    cancelBooking: async (data) => {
        const response = await api.post('/student/cancel-booking', data);
        return response.data;
    },

    getPayments: async (params) => {
        const response = await api.get('/student/payments', { params });
        return response.data;
    },

    getWallet: async () => {
        const response = await api.get('/student/wallet');
        return response.data;
    },

    addReview: async (data) => {
        const response = await api.post('/student/review', data);
        return response.data;
    },
};

export const librarianService = {
    getDashboard: async () => {
        const response = await api.get('/librarian/dashboard');
        return response.data;
    },

    getMyLibrary: async () => {
        const response = await api.get('/librarian/library');
        return response.data;
    },

    createLibrary: async (data) => {
        const response = await api.post('/librarian/library', data);
        return response.data;
    },

    updateLibrary: async (id, data) => {
        const response = await api.put(`/librarian/library/${id}`, data);
        return response.data;
    },

    getSeats: async () => {
        const response = await api.get('/librarian/seats');
        return response.data;
    },

    addSeat: async (data) => {
        const response = await api.post('/librarian/seat', data);
        return response.data;
    },

    updateSeat: async (id, data) => {
        const response = await api.put(`/librarian/seat/${id}`, data);
        return response.data;
    },

    deleteSeat: async (id) => {
        const response = await api.delete(`/librarian/seat/${id}`);
        return response.data;
    },

    getBookings: async (params) => {
        const response = await api.get('/librarian/bookings', { params });
        return response.data;
    },

    getTodayBookings: async () => {
        const response = await api.get('/librarian/bookings/today');
        return response.data;
    },

    checkIn: async (id) => {
        const response = await api.post(`/librarian/booking/${id}/check-in`);
        return response.data;
    },

    checkOut: async (id) => {
        const response = await api.post(`/librarian/booking/${id}/check-out`);
        return response.data;
    },

    getEarnings: async (params) => {
        const response = await api.get('/librarian/earnings', { params });
        return response.data;
    },

    updateProfile: async (data) => {
        const response = await api.put('/librarian/profile', data);
        return response.data;
    },
};

export const adminService = {
    getDashboard: async () => {
        const response = await api.get('/admin/dashboard');
        return response.data;
    },

    getUsers: async (params) => {
        const response = await api.get('/admin/users', { params });
        return response.data;
    },

    getUserById: async (id) => {
        const response = await api.get(`/admin/user/${id}`);
        return response.data;
    },

    updateUser: async (id, data) => {
        const response = await api.put(`/admin/user/${id}`, data);
        return response.data;
    },

    getLibraries: async (params) => {
        const response = await api.get('/admin/libraries', { params });
        return response.data;
    },

    approveLibrary: async (id, data) => {
        const response = await api.put(`/admin/library/approve/${id}`, data);
        return response.data;
    },

    getAnalytics: async (params) => {
        const response = await api.get('/admin/analytics', { params });
        return response.data;
    },

    getPayouts: async (params) => {
        const response = await api.get('/admin/payouts', { params });
        return response.data;
    },

    processPayout: async (data) => {
        const response = await api.post('/admin/payout', data);
        return response.data;
    },

    createPayout: async (data) => {
        const response = await api.post('/admin/payout/create', data);
        return response.data;
    },
};
