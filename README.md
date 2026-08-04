# Mahadev Medical Store - Premium Medical Store Website

A professional, responsive, and feature-rich medical store website built with modern web technologies for **Mahadev Medical Store** in Boisar, Maharashtra.

## 🎯 Features

### Customer Features
- 🏠 **Home Page**: Hero banner with CTAs, statistics, categories, featured products
- 🔍 **Product Search**: Advanced search with filters, autocomplete, and categories
- 💊 **Online Medicine Ordering**: Search, add quantity, upload prescriptions
- 📋 **Prescription Upload**: Support for PDF, JPEG, PNG with preview
- ⭐ **Customer Reviews**: Rating system and testimonials
- 📰 **Health Blog**: Tips, guides, and health information
- ❓ **FAQs**: Common questions and answers
- 📞 **Contact & Support**: Multiple contact channels
- 🌐 **Multi-Language Support**: English, Hindi, Marathi
- 📱 **Mobile-First Design**: Fully responsive on all devices

### Admin Dashboard
- 📊 **Analytics**: Visitor tracking, order statistics
- 📦 **Order Management**: View, update, and track orders
- 👥 **Customer Database**: Manage customer information
- 💬 **Message Management**: Handle customer inquiries
- 📋 **Prescription Management**: Review uploaded prescriptions
- 📈 **Reports & Exports**: Export data to Excel/PDF
- 🔐 **Secure Login**: Email/password authentication
- 🔔 **Notifications**: Real-time alerts for orders and messages

### Technical Features
- ⚡ **High Performance**: Google Lighthouse score 95+
- 🔒 **Security**: HTTPS, input validation, CAPTCHA
- 📦 **PWA Support**: Installable as web app
- 🌙 **Dark/Light Mode**: Theme switching support
- 🔥 **Firebase Integration**: Real-time database and storage
- 📍 **SEO Optimized**: Meta tags, sitemap, robots.txt
- 🎨 **Modern Design**: Tailwind CSS with custom components
- ✨ **Smooth Animations**: Framer Motion animations

## 🛠 Technology Stack

### Frontend
- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **UI Components**: Custom React components
- **State Management**: Zustand
- **Forms**: HTML5 with React hooks

### Backend & Database
- **Authentication**: Firebase Auth
- **Database**: Firebase Firestore
- **Storage**: Firebase Storage
- **Server**: Next.js API routes

### DevOps & Deployment
- **Hosting**: Vercel / Firebase Hosting
- **CI/CD**: GitHub Actions
- **Analytics**: Google Analytics 4
- **SEO**: Next.js SEO optimization

## 📋 Installation & Setup

### Prerequisites
- Node.js 18+
- npm or yarn
- Firebase project

### 1. Clone Repository
```bash
git clone https://github.com/dbpanigrahi1987-blip/mahadev-medical-store.git
cd mahadev-medical-store
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Configure Firebase

1. Create a Firebase project at [firebase.google.com](https://firebase.google.com)
2. Copy your Firebase configuration
3. Create `.env.local` file in the root directory:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id
NEXT_PUBLIC_GA_ID=your_google_analytics_id
```

### 4. Run Development Server
```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for Production
```bash
npm run build
npm start
```

## 📁 Project Structure

```
mahadev-medical-store/
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout
│   │   ├── page.tsx             # Home page
│   │   ├── about/               # About page
│   │   ├── products/            # Products page
│   │   ├── services/            # Services page
│   │   ├── prescription/        # Prescription upload
│   │   ├── order/               # Order medicine
│   │   ├── reviews/             # Customer reviews
│   │   ├── blog/                # Health blog
│   │   ├── contact/             # Contact page
│   │   ├── faq/                 # FAQs page
│   │   ├── privacy/             # Privacy policy
│   │   ├── terms/               # Terms & conditions
│   │   ├── admin/               # Admin dashboard
│   │   └── not-found.tsx        # 404 page
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx       # Navigation bar
│   │   │   └── Footer.tsx       # Footer
│   │   └── home/
│   │       ├── HeroBanner.tsx   # Hero section
│   │       ├── StatsSection.tsx # Statistics
│   │       └── CategoriesSection.tsx # Categories
│   ├── hooks/
│   │   └── useTranslation.ts    # Translation hook
│   ├── lib/
│   │   ├── firebase.ts          # Firebase config
│   │   ├── translations.ts      # Multi-language strings
│   │   └── constants.ts         # App constants
│   ├── store/
│   │   └── languageStore.ts     # Language state
│   ├── styles/
│   │   └── globals.css          # Global styles
│   ├── types/
│   │   └── index.ts             # TypeScript types
│   └── utils/
│       └── helpers.ts           # Utility functions
├── public/                      # Static files
├── .env.local.example           # Environment template
├── package.json                 # Dependencies
├── tailwind.config.ts           # Tailwind config
├── tsconfig.json                # TypeScript config
├── next.config.ts               # Next.js config
└── README.md                    # This file
```

## 🎨 Design System

### Color Palette
-Primary: Olive Green (#556B2F)
-Secondary: Sage Green (#A8B89A)
-Background: Warm Ivory (#F8F7F2)
-Cards: Soft Cream (#FCFBF7)
-Accent: Champagne Gold (#C9A227)
-Text: Charcoal (#2F2F2F)
-Border: Soft Olive Grey (#D8DDD0)

### Typography
- **Headings**: Bold, large sizes
- **Body**: Clean, readable sans-serif
- **Accent**: Medium weight for emphasis

### Components
- Rounded cards with soft shadows
- Smooth animations and transitions
- Glassmorphism where suitable
- Professional spacing
- Medical icons and emojis

## 📱 Pages Overview

| Page | Purpose | Key Features |
|------|---------|---------------|
| Home | Landing page | Hero, stats, categories, CTAs |
| About | Company info | Mission, vision, team |
| Products | Browse medicines | Search, filters, details |
| Services | Available services | Medicine delivery, consultation |
| Prescription | Upload prescriptions | File upload, preview, form |
| Order | Order medicines | Medicine selection, delivery type |
| Reviews | Customer testimonials | Ratings, reviews, feedback |
| Blog | Health articles | Tips, guides, seasonal content |
| Contact | Get in touch | Map, form, business hours |
| FAQ | Common questions | Q&A, expandable sections |
| Privacy | Privacy policy | Legal compliance |
| Terms | Terms & conditions | Legal compliance |
| Admin | Dashboard | Analytics, orders, customers |

## 🔐 Security

- ✅ HTTPS encryption
- ✅ Firebase authentication
- ✅ Input validation
- ✅ SQL injection prevention
- ✅ XSS protection
- ✅ CAPTCHA integration
- ✅ Secure file uploads
- ✅ Rate limiting
- ✅ CORS configuration

## 📊 Performance

- ⚡ Google Lighthouse: 95+
- 📦 Code splitting
- 🖼️ Image optimization
- 💾 Lazy loading
- 🔄 Caching strategies
- 📱 Mobile optimization
- 🌐 CDN delivery

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel login
vercel
```

### Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📞 Business Information

**Mahadev Medical Store**
- Owner: Nikhil Jain
- Address: Near Ice Cream Factory, Adarsh Nagar, Boisar - 401501, Maharashtra, India
- Phone: +91 9699450143
- Email: mahadevmedical2025@gmail.com
- Hours: 
  - Morning: 8:00 AM - 1:30 PM
  - Evening: 4:30 PM - 10:30 PM
  - Open Every Day

## 🌐 Language Support

- 🇬🇧 English
- 🇮🇳 Hindi (हिंदी)
- 🇮🇳 Marathi (मराठी)

Easy language switcher in navbar for seamless switching.

## 📈 Analytics & Tracking

- Google Analytics 4 integration
- Visitor tracking
- Order analytics
- Conversion tracking
- User behavior tracking
- Performance monitoring

## 🤝 Support & Contact

For support or inquiries:
- 📞 Call: +91 9699450143
- 📧 Email: mahadevmedical2025@gmail.com
- 💬 WhatsApp: +91 9699450143

## 📜 License

Private project for Mahadev Medical Store. All rights reserved.

## ✨ Contributing

For development improvements, please contact the repository owner.

---

**Built with ❤️ by GitHub Copilot**

*Last Updated: July 22, 2025*
