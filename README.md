# Library Seat Booking - MERN Stack Application

A production-ready Library Seat Booking / Finder SaaS application built with the MERN stack.

## 🚀 Features

### For Students
- Search and browse libraries by location
- Real-time seat availability
- Book seats with flexible pricing (hourly/daily/monthly)
- Secure payments via Razorpay
- View booking history and manage bookings
- Wallet support for quick payments

### For Librarians
- Create and manage library listings
- Add and configure seats with custom pricing
- Track bookings and check-ins
- View earnings and analytics
- Manage profile and KYC

### For Admins
- Full platform management
- Approve/reject library listings
- View comprehensive analytics
- Process payouts to librarians
- User management

## 🛠️ Tech Stack

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication (Access + Refresh tokens)
- bcrypt for password hashing
- HTTP-only cookies

### Frontend
- React.js (Vite)
- Tailwind CSS
- React Router DOM
- Axios
- Recharts (Analytics)
- React Hot Toast

### Payments
- Razorpay integration

## 📁 Project Structure

```
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── publicController.js
│   │   ├── studentController.js
│   │   ├── librarianController.js
│   │   └── adminController.js
│   ├── middlewares/
│   │   ├── authMiddleware.js
│   │   └── roleMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Library.js
│   │   ├── Seat.js
│   │   ├── Booking.js
│   │   ├── Payment.js
│   │   ├── Review.js
│   │   └── Payout.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── publicRoutes.js
│   │   ├── studentRoutes.js
│   │   ├── librarianRoutes.js
│   │   └── adminRoutes.js
│   ├── utils/
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── layout/
    │   ├── context/
    │   ├── hooks/
    │   ├── layouts/
    │   ├── pages/
    │   │   ├── public/
    │   │   ├── student/
    │   │   ├── librarian/
    │   │   └── admin/
    │   ├── services/
    │   ├── utils/
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env
    ├── package.json
    └── tailwind.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/library-seat-booking
JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret
JWT_ACCESS_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_SECRET=your_razorpay_secret
CLIENT_URL=http://localhost:5173
```

Start the server:

```bash
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY_ID=your_razorpay_key
```

Start the development server:

```bash
npm run dev
```

## 📚 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/logout` | Logout user |
| POST | `/api/auth/refresh` | Refresh tokens |
| GET | `/api/auth/me` | Get current user |

### Public
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/libraries` | List libraries |
| GET | `/api/library/:id` | Get library details |
| GET | `/api/library/:id/seats` | Get library seats |
| GET | `/api/library/:id/reviews` | Get library reviews |

### Student (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/student/profile` | Get profile |
| POST | `/api/student/book-seat` | Book a seat |
| GET | `/api/student/bookings` | Get bookings |
| POST | `/api/student/cancel-booking` | Cancel booking |
| GET | `/api/student/wallet` | Get wallet |

### Librarian (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/librarian/library` | Create library |
| PUT | `/api/librarian/library/:id` | Update library |
| POST | `/api/librarian/seat` | Add seat |
| GET | `/api/librarian/bookings` | Get bookings |
| GET | `/api/librarian/earnings` | Get earnings |

### Admin (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/users` | List users |
| GET | `/api/admin/libraries` | List libraries |
| PUT | `/api/admin/library/approve/:id` | Approve library |
| GET | `/api/admin/analytics` | Get analytics |
| POST | `/api/admin/payout` | Process payout |

## 🔐 Security

- JWT authentication with access and refresh tokens
- HTTP-only cookies for token storage
- Password hashing with bcrypt
- Role-based access control
- Input validation and sanitization
- Protected API routes

## 📝 License

MIT License
