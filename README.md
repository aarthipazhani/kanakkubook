# 💰 KanakkuBook - Personal Finance Tracker

A modern, intuitive mobile application for tracking personal expenses and income, built with React Native and Expo.

## 📱 Features

### 🏠 Dashboard
- **Financial Overview**: Complete summary of your financial status
- **Balance Tracking**: Real-time total balance and monthly balance
- **Monthly Reports**: Current month vs previous month comparison
- **Recent Transactions**: Quick view of latest financial activities
- **Visual Cards**: Color-coded balance indicators (green for positive, red for negative)

### 💸 Expense Management
- **Add Expenses**: Easy expense entry with date, amount, and description
- **Edit Transactions**: Modify existing expense details
- **Delete Transactions**: Remove unwanted expense entries
- **List View**: Clean, organized expense history
- **Floating Action Button**: Quick access to add new expenses

### 💰 Income Management
- **Add Income**: Simple income entry with full details
- **Edit Transactions**: Update existing income records
- **Delete Transactions**: Remove income entries
- **List View**: Organized income history
- **Floating Action Button**: Quick access to add new income

### 🎨 User Experience
- **Professional Design**: Modern UI with clean typography
- **Splash Screen**: Branded loading experience
- **Modal Forms**: Centered, user-friendly input forms
- **Date Picker**: Interactive date selection with quick options
- **Responsive Design**: Optimized for mobile devices
- **Touch-Friendly**: Large touch targets for easy interaction

## 🛠️ Tech Stack

### Frontend Framework
- **React Native**: Cross-platform mobile development
- **Expo SDK 54**: Development platform and tools
- **TypeScript**: Type-safe JavaScript for better development experience

### UI/UX
- **React Native Components**: Native mobile components
- **Custom Styling**: Inline styles for optimal performance
- **Professional Typography**: System fonts with proper hierarchy
- **Modal Components**: Centered popups for forms
- **ScrollView**: Smooth scrolling for lists

### State Management
- **React Hooks**: useState and useEffect for local state
- **Component State**: Centralized state management in App component
- **Form Validation**: Real-time input validation

### Development Tools
- **Expo CLI**: Development and build tools
- **Metro Bundler**: JavaScript bundler for React Native
- **TypeScript Compiler**: Type checking and compilation

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager
- Expo CLI (optional but recommended)
- Expo Go app on your mobile device (for testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd kanakkubook
   ```

2. **Navigate to the project directory**
   ```bash
   cd kanakkubook
   ```

3. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

### Running the Application

#### Option 1: Using Expo CLI (Recommended)
```bash
# Install Expo CLI globally (if not already installed)
npm install -g @expo/cli

# Start the development server
npx expo start
```

#### Option 2: Using npm scripts
```bash
# Start the development server
npm start
```

### Testing on Devices

#### Mobile Device (Recommended)
1. Install **Expo Go** app from:
   - [App Store (iOS)](https://apps.apple.com/app/expo-go/id982107779)
   - [Google Play Store (Android)](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Scan the QR code displayed in your terminal or browser
3. The app will load on your device

#### Web Browser
```bash
# After starting the server, press 'w' in terminal
# or visit http://localhost:8081 in your browser
```

#### iOS Simulator (macOS only)
```bash
# After starting the server, press 'i' in terminal
# Requires Xcode to be installed
```

#### Android Emulator
```bash
# After starting the server, press 'a' in terminal
# Requires Android Studio and emulator setup
```

## 📁 Project Structure

```
kanakkubook/
├── App.tsx                 # Main application component
├── app.json               # Expo configuration
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── babel.config.js        # Babel configuration
└── README.md             # Project documentation
```

## 🎯 Key Components

### App.tsx
- **Main Component**: Central application logic and state management
- **Navigation**: Tab-based navigation system
- **State Management**: Handles expenses, income, and UI state
- **Form Handling**: Add/edit transaction functionality

### Features Implementation
- **Splash Screen**: 2-second branded loading screen
- **Dashboard**: Financial overview with balance cards and reports
- **Transaction Lists**: Scrollable lists with edit/delete actions
- **Modal Forms**: Centered forms for adding/editing transactions
- **Date Picker**: Interactive date selection with quick options

## 🎨 Design System

### Typography
- **System Fonts**: Platform-optimized font families
- **Font Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)
- **Letter Spacing**: Enhanced readability for labels and buttons
- **Hierarchy**: Clear distinction between headers, body text, and captions

### Color Palette
- **Primary Blue**: #3498db (Dashboard, Home tab)
- **Expense Red**: #e74c3c (Expenses, negative balances)
- **Income Green**: #27ae60 (Income, positive balances)
- **Text Colors**: #2c3e50 (primary), #7f8c8d (secondary)
- **Background**: #f8f9fa (light gray)

### Layout
- **Card Design**: Rounded corners with subtle shadows
- **Spacing**: Consistent padding and margins
- **Touch Targets**: Minimum 44px for accessibility
- **Responsive**: Adapts to different screen sizes

## 📱 Usage Guide

### Adding Transactions
1. Navigate to Expenses or Income tab
2. Tap the floating + button
3. Fill in date, amount, and description
4. Tap "Add Expense/Income" button

### Editing Transactions
1. Find the transaction in the list
2. Tap the blue "Edit" button
3. Modify the details in the form
4. Tap "Update Expense/Income" button

### Viewing Reports
1. Go to the Dashboard (Home tab)
2. View balance cards at the top
3. Scroll down for monthly reports
4. Compare current vs previous month

## 🔧 Development

### Available Scripts
```bash
npm start          # Start Expo development server
npm run android    # Run on Android device/emulator
npm run ios        # Run on iOS device/simulator
npm run web        # Run in web browser
```

### Building for Production
```bash
# Build for Android
npx expo build:android

# Build for iOS
npx expo build:ios
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support or questions, please open an issue in the repository.

---

**KanakkuBook** - Your Personal Finance Tracker 💰
