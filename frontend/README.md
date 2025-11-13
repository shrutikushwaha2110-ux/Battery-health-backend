# 🔋 Battery Health Frontend

A professional, modern React-based frontend for monitoring battery health and telemetry data in real-time.

## ✨ Features

- **🔐 Secure Authentication** - JWT-based login and registration
- **📊 Real-time Dashboard** - Live telemetry data with auto-refresh
- **📈 Advanced Charts** - Voltage, temperature, and trends visualization
- **🚨 Anomaly Detection** - Real-time alerts for battery issues
- **📱 Responsive Design** - Works on desktop, tablet, and mobile
- **🎨 Professional UI** - Dark theme with Tailwind CSS
- **⚡ Fast Performance** - Optimized rendering and data fetching
- **🔄 Multiple Cells** - Monitor multiple battery cells simultaneously

## 🚀 Getting Started

### Prerequisites

- Node.js 14+ installed
- Backend API running on `http://localhost:4000`

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`

3. **Build for Production**
   ```bash
   npm run build
   ```

## 📋 Default Credentials

Login with these credentials:
- **Username:** `admin`
- **Password:** `admin@2025`

Or create a new account from the registration page.

## 🏗️ Project Structure

```
frontend/
├── public/
│   └── index.html              # Main HTML file
├── src/
│   ├── components/
│   │   ├── Charts.jsx          # Chart components (Line, Bar, Doughnut)
│   │   ├── Layout.jsx          # Header and layout components
│   │   └── UI.jsx              # Reusable UI components (Card, Button, etc)
│   ├── pages/
│   │   ├── LoginPage.jsx       # Login page
│   │   ├── RegisterPage.jsx    # Registration page
│   │   └── DashboardPage.jsx   # Main dashboard with charts
│   ├── store/
│   │   └── authStore.js        # Zustand state management
│   ├── utils/
│   │   └── api.js              # API integration
│   ├── App.jsx                 # Main App component
│   ├── index.js                # React DOM render
│   └── index.css               # Global styles
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🎯 Usage

### 1. **Login**
   - Navigate to `/login`
   - Enter credentials (admin/admin@2025)
   - Or register a new account at `/register`

### 2. **Dashboard**
   - View real-time battery metrics (Voltage, Temperature, Charge Cycles)
   - Select different battery cells to monitor
   - Add new cells for monitoring

### 3. **Charts**
   - **Voltage Trend** - Line chart showing voltage over time
   - **Temperature Trend** - Line chart showing temperature changes
   - **Voltage Statistics** - Bar chart with min/max voltages

### 4. **Anomalies**
   - Automatic detection of battery issues
   - Real-time alerts displayed on dashboard
   - Anomaly types:
     - Low Voltage (< 2.8V)
     - High Voltage (> 4.3V)
     - High Temperature (> 50°C)
     - High Charge Cycles (> 1000)

## 🛠️ Technologies Used

- **React 18** - UI library
- **React Router v6** - Routing
- **Zustand** - State management
- **Axios** - HTTP client
- **Chart.js** - Charts and graphs
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## 🎨 Customization

### Change API Base URL
Edit `src/utils/api.js`:
```javascript
const API_BASE = 'http://your-api-url:4000';
```

### Customize Theme
Edit `tailwind.config.js` to change colors:
```javascript
colors: {
  primary: '#0f172a',
  secondary: '#1e293b',
  accent: '#3b82f6',
  // ... more colors
}
```

### Update Chart Colors
Edit `src/components/Charts.jsx` and `src/pages/DashboardPage.jsx`

## 📱 Responsive Design

- **Mobile** - Single column layout, optimized touch targets
- **Tablet** - Two column layout for charts
- **Desktop** - Full multi-column grid layout

## 🔄 Real-time Updates

The dashboard automatically refreshes every 5 seconds to show:
- Latest telemetry data
- Updated trends
- New anomalies

Manual refresh button also available in the header.

## 🚨 Error Handling

- Network errors show user-friendly alerts
- Failed requests don't crash the app
- Auth tokens auto-refresh
- Graceful fallbacks for missing data

## 📊 Data Visualization

### Voltage & Temperature Trends
- Line charts with smooth curves
- Real-time data updates
- Customizable time intervals (minute/hour)

### Statistics
- Min/Max voltage bars
- Count of data points
- Aggregated metrics

## 🔒 Security Features

- JWT token storage in localStorage
- Automatic token inclusion in API requests
- Protected routes for authenticated pages
- Logout functionality with token cleanup

## 📈 Performance Optimization

- Lazy loading of components
- Efficient re-renders with React hooks
- Debounced API calls
- Optimized chart rendering

## 🐛 Troubleshooting

### Can't connect to backend?
- Ensure backend is running on `http://localhost:4000`
- Check CORS configuration in backend
- Verify firewall settings

### Charts not displaying?
- Check browser console for errors
- Ensure data is being fetched correctly
- Verify Chart.js installation

### Slow performance?
- Reduce polling interval if needed
- Limit number of data points displayed
- Clear browser cache

## 📝 API Endpoints Used

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/telemetry` - Ingest telemetry data
- `GET /api/telemetry/cell/:cellId` - Get cell data
- `GET /api/telemetry/trends/:cellId` - Get trends
- `GET /api/telemetry/anomalies/:cellId` - Get anomalies

## 🤝 Contributing

Feel free to fork and submit pull requests for any improvements.

## 📄 License

ISC

## 📞 Support

For issues or questions, please check the backend documentation or create an issue in the repository.

---

**Built with ❤️ for Battery Health Monitoring**
