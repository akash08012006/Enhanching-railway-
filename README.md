# 🚄 Railway Navigation System

A comprehensive railway navigation system designed to enhance passenger experience with real-time updates, accessibility features, VR previews, and emergency assistance.

## ✨ Features

### 🎯 Core Features
- **Interactive Station Maps** - Real-time navigation with platform locations
- **Live Train Schedules** - Real-time updates with delay notifications
- **QR Code Navigation** - Scan codes for instant location-based directions
- **Emergency SOS System** - Quick emergency assistance with location sharing
- **Accessibility Support** - Hearing loops, screen readers, high contrast mode
- **VR Station Preview** - 3D walkthrough of station layouts
- **Multi-language Support** - International passenger assistance

### 📱 User Interface
- **Mobile-First Design** - Responsive web app with PWA capabilities
- **Touch-Friendly Interface** - Optimized for kiosk and mobile use
- **Real-time Notifications** - Push alerts for schedule changes
- **Accessibility Controls** - Font resizing, contrast toggles, text-to-speech

### 🔧 Admin Dashboard
- **Station Management** - Upload and edit station layouts
- **Schedule Management** - Real-time train schedule updates
- **Emergency Monitoring** - Track and respond to SOS alerts
- **Analytics Dashboard** - Passenger flow and usage statistics

## 🏗️ Tech Stack

### Frontend
- **React 18** - Modern UI framework
- **Tailwind CSS** - Utility-first styling
- **Mapbox GL JS** - Interactive maps
- **Three.js** - 3D VR content
- **Socket.io Client** - Real-time updates
- **QR Scanner** - Camera-based code scanning

### Backend
- **Node.js** - Server runtime
- **Express.js** - Web framework
- **Socket.io** - Real-time communication
- **PostgreSQL** - Primary database
- **Redis** - Caching and sessions
- **Firebase Admin** - Push notifications

### Infrastructure
- **Docker** - Containerization
- **Nginx** - Reverse proxy
- **PM2** - Process management

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- PostgreSQL 13+
- Redis 6+
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd railway-navigation-system
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Environment setup**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Database setup**
   ```bash
   cd backend
   npm run db:migrate
   npm run db:seed
   ```

5. **Start development servers**
   ```bash
   npm run dev
   ```

### Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL=postgresql://username:password@localhost:5432/railway_nav
REDIS_URL=redis://localhost:6379

# API Keys
MAPBOX_TOKEN=your_mapbox_token
FIREBASE_PROJECT_ID=your_firebase_project
FIREBASE_PRIVATE_KEY=your_firebase_key

# Server
PORT=3001
NODE_ENV=development
JWT_SECRET=your_jwt_secret

# Frontend
REACT_APP_API_URL=http://localhost:3001
REACT_APP_MAPBOX_TOKEN=your_mapbox_token
```

## 📁 Project Structure

```
railway-navigation-system/
├── frontend/                 # React application
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── services/       # API services
│   │   ├── utils/          # Utility functions
│   │   └── styles/         # CSS and styling
│   └── package.json
├── backend/                 # Node.js server
│   ├── api/                # API routes
│   ├── models/             # Database models
│   ├── middleware/         # Express middleware
│   ├── services/           # Business logic
│   ├── utils/              # Utility functions
│   └── server.js           # Server entry point
├── admin-dashboard/        # Admin interface
├── vr-content/            # 3D VR assets
├── qr-codes/              # Generated QR codes
└── docs/                  # Documentation
```

## 🎮 Usage

### For Passengers
1. **Access the app** - Open the web app or scan a QR code
2. **Set destination** - Search for your desired platform or facility
3. **Follow directions** - Use the interactive map with step-by-step navigation
4. **Stay updated** - Receive real-time notifications about your train
5. **Emergency help** - Use the SOS button for immediate assistance

### For Staff
1. **Admin login** - Access the staff dashboard
2. **Monitor alerts** - View and respond to emergency requests
3. **Update schedules** - Modify train timings and platform assignments
4. **Manage content** - Upload new station maps and VR content

## 🔧 Development

### Running Tests
```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test

# E2E tests
npm run test:e2e
```

### Code Quality
```bash
# Linting
npm run lint

# Formatting
npm run format

# Type checking
npm run type-check
```

### Building for Production
```bash
# Build frontend
npm run build

# Start production server
npm start
```

## 📊 API Documentation

### Core Endpoints

#### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/profile` - Get user profile

#### Navigation
- `GET /api/stations` - Get all stations
- `GET /api/stations/:id/map` - Get station map
- `GET /api/stations/:id/poi` - Get points of interest
- `POST /api/navigation/route` - Calculate route

#### Real-time Data
- `GET /api/schedules` - Get train schedules
- `GET /api/schedules/:id/updates` - Get schedule updates
- `POST /api/notifications/subscribe` - Subscribe to notifications

#### Emergency
- `POST /api/emergency/sos` - Trigger emergency alert
- `GET /api/emergency/alerts` - Get emergency alerts (staff only)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [Wiki](link-to-wiki)
- **Issues**: [GitHub Issues](link-to-issues)
- **Email**: support@railwaynav.com

## 🙏 Acknowledgments

- Mapbox for mapping services
- Three.js community for 3D graphics
- Railway staff for domain expertise
- Accessibility advocates for inclusive design

---

**Built with ❤️ for better railway experiences** 