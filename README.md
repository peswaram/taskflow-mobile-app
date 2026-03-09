# TaskFlow Mobile Application

<div align="center">

![TaskFlow Logo](assets/icon.png)

**A professional task management and checklist application for enterprise workflows**

[![React Native](https://img.shields.io/badge/React%20Native-0.74.3-61DAFB?style=flat&logo=react&logoColor=white)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-51.0.24-000020?style=flat&logo=expo&logoColor=white)](https://expo.dev/)
[![Platform](https://img.shields.io/badge/Platform-Android-blue?style=flat&logo=android&logoColor=white)](https://developer.android.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

</div>

## 📋 Overview

TaskFlow is a comprehensive mobile application designed for enterprise task management and checklist workflows. Built with React Native and Expo, it provides a robust platform for managing standard tasks, custom checklists, user roles, and real-time notifications in professional environments.

### ✨ Key Features

- **🔐 Role-Based Authentication** - Secure login with user role management
- **📋 Checklist Management** - Create, view, update, and track checklists
- **⚙️ Task Types** - Support for both standard (pre-defined) and custom tasks
- **👥 User Management** - Comprehensive user and role administration
- **📊 Activity Monitoring** - Real-time activity tracking and reporting
- **🔔 Push Notifications** - Instant notifications with deep linking support
- **🎨 Professional UI** - Custom components with responsive design
- **📱 Multi-Platform** - Optimized for Android mobile devices

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or later) - [Download](https://nodejs.org/)
- **npm** or **yarn** package manager
- **Android Studio** (for Android development) - [Download](https://developer.android.com/studio)
- **Java Development Kit (JDK)** 11 or later
- **Expo CLI** (optional but recommended)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd taskflow-mobile-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Install Expo CLI globally** (optional)
   ```bash
   npm install -g expo-cli
   ```

### Android Setup

1. **Install Android Studio** from the [official website](https://developer.android.com/studio)
2. **Configure Android SDK**:
   - Open Android Studio
   - Go to **Tools → SDK Manager**
   - Install Android SDK (API level 34 or higher)
   - Install Android SDK Build-Tools
3. **Set up environment variables**:
   ```bash
   # Add to your shell profile (~/.zshrc, ~/.bashrc, or ~/.bash_profile)
   export ANDROID_HOME=$HOME/Library/Android/sdk
   export PATH=$PATH:$ANDROID_HOME/emulator
   export PATH=$PATH:$ANDROID_HOME/platform-tools
   export PATH=$PATH:$ANDROID_HOME/tools
   export PATH=$PATH:$ANDROID_HOME/tools/bin
   ```
4. **Create an Android Virtual Device (AVD)**:
   - Open Android Studio
   - Go to **Tools → Device Manager**
   - Click **Create Device**
   - Select a device (e.g., Pixel 6)
   - Select a system image (API 34 or higher)
   - Complete the setup

## 🏗️ Project Structure

```
taskflow-mobile-app/
├── assets/                 # Static assets (images, icons, fonts)
├── components/            # Reusable UI components
│   ├── hooks/            # Custom React hooks
│   └── ui/               # UI components (IconButton, SparkleOverlay)
├── constants/            # Constants and styles
├── screens/              # Application screens
├── store/                # State management (Context API)
├── util/                 # Utility functions and helpers
├── App.js               # Main application component
├── app.json             # Expo configuration
├── babel.config.js      # Babel configuration
├── index.js             # Application entry point
├── metro.config.js      # Metro bundler configuration
└── package.json         # Dependencies and scripts
```

## 🛠️ Development

### Running the Application

#### Development Server
```bash
# Start the Expo development server
npm start
# or
expo start
```

This will open the Expo DevTools in your browser where you can:
- Scan QR code with Expo Go app (Android)
- Run on Android emulator
- View logs and debug information

#### Android Emulator
```bash
# Start Android emulator first, then:
npm run android
# or
expo run:android
```

#### Physical Android Device
1. Enable **Developer Options** on your Android device
2. Enable **USB Debugging**
3. Connect device via USB
4. Run:
   ```bash
   npm run android
   ```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo development server |
| `npm run android` | Run on Android emulator/device |
| `npm run web` | Run in web browser (experimental) |
| `npm test` | Run test suite |
| `npm run lint` | Run ESLint code analysis |

## 📱 Features Deep Dive

### Authentication System
- Role-based access control (RBAC)
- Token-based authentication
- User session management
- Secure logout functionality

### Checklist Management
- **Recent Checklists** - View and manage recent task reports
- **Checklist Display** - Detailed view of individual checklists
- **Task Updates** - Update task status and progress
- **Other Users' Checklists** - View checklists assigned to other team members

### Task Types
1. **Standard Tasks** - Pre-defined tasks with fixed workflows
2. **Custom Tasks** - User-created tasks with flexible configurations
3. **Task Assignment** - Assign/unassign tasks to users
4. **Task Repository** - Central repository for all task templates

### User Management
- User profile management
- Role assignment and permissions
- Account settings and preferences
- Access control configuration

### Notifications & Deep Linking
- Push notification support via Expo Notifications
- Deep linking for direct navigation to specific tasks
- Background notification handling
- Custom notification sounds and alerts

## ⚙️ Configuration

### Environment Variables
The application uses `react-native-dotenv` for environment configuration. Create a `.env` file in the root directory:

```env
# API Configuration
API_BASE_URL=https://api.your-backend.com
API_TIMEOUT=30000

# App Configuration
APP_NAME=taskflow
BUSINESS_TITLE="TaskFlow Mobile"

# Notification Configuration
NOTIFICATION_CHANNEL_ID=taskflow-notifications
```

### App Configuration (`app.json`)
Key configuration options in `app.json`:
- **App name and slug**
- **Android package**: `com.taskflow.app`
- **Orientation**: Portrait only
- **Splash screen configuration**
- **Icon and adaptive icon settings**
- **Build properties plugin configuration**

## 🏗️ Building for Production

### Development Builds
```bash
# Create a development build for testing
expo run:android --variant debug
```

### Production Builds with EAS (Recommended)
```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo account
eas login

# Configure EAS Build
eas build:configure

# Build for Android
eas build --platform android --profile production
```

### Local Production Build (Legacy)
```bash
# Build Android APK
expo build:android
```

## 🧪 Testing

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch
```

### Code Quality
```bash
# Run ESLint
npm run lint

# Format code with Prettier
npx prettier --write .
```

The project uses:
- **Jest** for unit testing
- **ESLint** with Expo configuration
- **Prettier** for code formatting
- **Husky** for git hooks
- **lint-staged** for pre-commit checks

## 🔧 Troubleshooting

### Common Issues

#### Android Emulator Not Starting
```bash
# Check if emulator is running
adb devices

# Start emulator from command line
emulator -avd <your-avd-name>
```

#### Metro Bundler Issues
```bash
# Clear Metro cache
npm start -- --reset-cache

# Clear watchman cache
watchman watch-del-all
```

#### Dependency Issues
```bash
# Clear npm cache and reinstall
rm -rf node_modules
npm cache clean --force
npm install
```

### Debugging
- Use **React Native Debugger** for advanced debugging
- Enable **Remote JS Debugging** in Expo DevTools
- Check logs in Expo DevTools or Android Studio Logcat

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Code Style Guidelines
- Follow existing code patterns and conventions
- Use meaningful variable and function names
- Add comments for complex logic
- Write tests for new functionality
- Ensure all tests pass before submitting PR

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, please:
1. Check the [Troubleshooting](#-troubleshooting) section
2. Review existing issues on GitHub
3. Create a new issue with detailed information about the problem

## 🙏 Acknowledgments

- Built with [React Native](https://reactnative.dev/)
- Powered by [Expo](https://expo.dev/)
- Icons from [@expo/vector-icons](https://icons.expo.fyi/)
- UI Components from [React Native Elements](https://reactnativeelements.com/)

---

<div align="center">
  
**TaskFlow Mobile** - Streamlining enterprise task management since 2024

</div>