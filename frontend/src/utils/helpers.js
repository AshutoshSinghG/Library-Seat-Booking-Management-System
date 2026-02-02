export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
};

export const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    }).format(new Date(date));
};

export const formatDateTime = (date) => {
    return new Intl.DateTimeFormat('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(new Date(date));
};

export const formatTime = (date) => {
    return new Intl.DateTimeFormat('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
    }).format(new Date(date));
};

export const getStatusColor = (status) => {
    const colors = {
        pending: 'badge-warning',
        confirmed: 'badge-primary',
        checked_in: 'badge-success',
        checked_out: 'badge-secondary',
        cancelled: 'badge-error',
        refunded: 'badge-secondary',
        expired: 'badge-error',
        no_show: 'badge-error',
        approved: 'badge-success',
        rejected: 'badge-error',
    };
    return colors[status] || 'badge-secondary';
};

export const getStatusText = (status) => {
    const texts = {
        pending: 'Pending',
        confirmed: 'Confirmed',
        checked_in: 'Checked In',
        checked_out: 'Checked Out',
        cancelled: 'Cancelled',
        refunded: 'Refunded',
        expired: 'Expired',
        no_show: 'No Show',
        approved: 'Approved',
        rejected: 'Rejected',
    };
    return texts[status] || status;
};

export const getSeatTypeIcon = (type) => {
    const icons = {
        regular: '💺',
        premium: '🪑',
        cabin: '🏠',
        computer: '🖥️',
        group: '👥',
    };
    return icons[type] || '💺';
};

export const getAmenityIcon = (amenity) => {
    const icons = {
        wifi: '📶',
        ac: '❄️',
        power_outlets: '🔌',
        lockers: '🔐',
        cafeteria: '☕',
        parking: '🅿️',
        water_dispenser: '💧',
        restrooms: '🚻',
        printing: '🖨️',
        cctv: '📹',
        first_aid: '🏥',
        wheelchair_accessible: '♿',
    };
    return icons[amenity] || '✨';
};

export const getAmenityLabel = (amenity) => {
    const labels = {
        wifi: 'WiFi',
        ac: 'Air Conditioning',
        power_outlets: 'Power Outlets',
        lockers: 'Lockers',
        cafeteria: 'Cafeteria',
        parking: 'Parking',
        water_dispenser: 'Water Dispenser',
        restrooms: 'Restrooms',
        printing: 'Printing',
        cctv: 'CCTV',
        first_aid: 'First Aid',
        wheelchair_accessible: 'Wheelchair Accessible',
    };
    return labels[amenity] || amenity;
};

export const truncateText = (text, maxLength = 100) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
};

export const generateStarRating = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return {
        full: fullStars,
        half: hasHalfStar ? 1 : 0,
        empty: emptyStars,
    };
};

export const getTimeSlots = () => {
    const slots = [];
    for (let hour = 6; hour <= 22; hour++) {
        slots.push({
            value: `${hour.toString().padStart(2, '0')}:00`,
            label: `${hour > 12 ? hour - 12 : hour}:00 ${hour >= 12 ? 'PM' : 'AM'}`,
        });
        slots.push({
            value: `${hour.toString().padStart(2, '0')}:30`,
            label: `${hour > 12 ? hour - 12 : hour}:30 ${hour >= 12 ? 'PM' : 'AM'}`,
        });
    }
    return slots;
};

export const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};
