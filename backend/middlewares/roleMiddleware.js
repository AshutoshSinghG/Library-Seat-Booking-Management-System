// Role-based access control middleware
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Not authorized'
            });
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `Role '${req.user.role}' is not authorized to access this route`
            });
        }

        next();
    };
};

// Specific role middlewares for cleaner route definitions
const isStudent = authorize('student');
const isLibrarian = authorize('librarian');
const isAdmin = authorize('admin');
const isLibrarianOrAdmin = authorize('librarian', 'admin');

module.exports = {
    authorize,
    isStudent,
    isLibrarian,
    isAdmin,
    isLibrarianOrAdmin
};
