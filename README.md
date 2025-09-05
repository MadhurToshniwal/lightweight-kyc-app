# 🛡️ Lightweight KYC App

A modern, multilingual Know Your Customer (KYC) verification application built with React, TypeScript, and Convex. This lightweight solution provides multiple verification methods including document verification, face recognition, OTP verification, and Digilocker integration.

## 🚀 Live Demo

**[View Live Application](https://kyc-hyperverge-app.onhercules.app/)**

## ✨ Features

### 🌐 Multi-Language Support
- **English** - Complete localization
- **Hindi** - हिंदी भाषा समर्थन  
- **Marathi** - मराठी भाषा समर्थन
- **Tamil** - தமிழ் மொழி ஆதரவு

### 🔐 Multiple KYC Verification Methods
- **📄 Document Verification** - Upload and verify government IDs
- **👤 Face Verification** - Real-time facial recognition
- **📱 OTP Verification** - SMS/Email based verification
- **🏛️ Digilocker Integration** - Government document verification
- **🎤 Voice Verification** - Audio-based identity confirmation

### 🛠️ Technical Features
- **⚡ Lightning Fast** - Built with Vite for optimal performance
- **📱 Responsive Design** - Works seamlessly on all devices
- **🎨 Modern UI** - Clean, intuitive interface with Tailwind CSS
- **🔒 Secure** - Enterprise-grade security measures
- **♿ Accessible** - WCAG compliant design
- **🌙 Dark/Light Mode** - Theme switching support

## 🏗️ Tech Stack

### Frontend
- **React 19** - Modern React with latest features
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **Lucide React** - Beautiful icons
- **React Hook Form** - Form management
- **Zod** - Schema validation

### Backend & Database
- **Convex** - Real-time backend platform
- **Convex Helpers** - Additional utilities

### Development Tools
- **Vite 7** - Next-generation frontend tooling
- **ESLint 9** - Code linting
- **Prettier** - Code formatting
- **TypeScript 5.9** - Static type checking

### UI Components
- **Radix UI** - Headless UI primitives
- **Framer Motion** - Smooth animations
- **React Query** - Server state management
- **Sonner** - Toast notifications
- **Recharts** - Data visualization

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/MadhurToshniwal/lightweight-kyc-app.git
   cd lightweight-kyc-app
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

5. **Visit the application**
   Open [http://localhost:5173](http://localhost:5173) in your browser

## 🚀 Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm lint` - Run ESLint
- `pnpm prettier-fix` - Format code with Prettier
- `pnpm prettier-check` - Check code formatting

## 📁 Project Structure

```
src/
├── components/
│   ├── providers/          # Context providers
│   └── ui/                 # Reusable UI components
├── contexts/               # React contexts
├── hooks/                  # Custom hooks
├── lib/                    # Utility libraries
└── pages/                  # Application pages
    ├── Index.tsx           # Landing page
    ├── KYCMethods.tsx      # KYC method selection
    ├── DocumentCapture.tsx # Document verification
    ├── FaceVerification.tsx# Face recognition
    ├── OTPVerification.tsx # OTP verification
    ├── DigilockerAuth.tsx  # Digilocker integration
    └── SuccessPage.tsx     # Completion page
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_CONVEX_URL=your_convex_deployment_url
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_public_key
# Add other environment variables as needed
```

### Deployment Configuration
The app is configured for deployment on Hercules platform with:
- Automatic builds on push to main branch
- Environment variable management
- CDN distribution

## 🌍 Supported KYC Methods

| Method | Description | Status |
|--------|-------------|--------|
| 📄 Document Upload | Aadhaar, PAN, Passport verification | ✅ Active |
| 👤 Face Verification | Live facial recognition | ✅ Active |
| 📱 OTP Verification | SMS/Email based | ✅ Active |
| 🏛️ Digilocker | Government document fetch | ✅ Active |
| 🎤 Voice Recognition | Audio verification | 🚧 Coming Soon |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Madhur Toshniwal**
- Email: madhurtoshniwal03@gmail.com
- GitHub: [@MadhurToshniwal](https://github.com/MadhurToshniwal)

## 🙏 Acknowledgments

- Built with ❤️ using modern web technologies
- Inspired by the need for accessible, multilingual KYC solutions
- Special thanks to the open-source community

---

## 📞 Support

For support, email madhurtoshniwal03@gmail.com or create an issue in this repository.

**⭐ Star this repository if you find it helpful!**
