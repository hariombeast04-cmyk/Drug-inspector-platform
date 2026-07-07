# Drug Inspector 26 Exam Platform

A full-stack web application for conducting digital examinations with real-time scoring, countdown timer, and All-India ranking system.

![Status](https://img.shields.io/badge/status-production%20ready-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![Node](https://img.shields.io/badge/node-18%2B-brightgreen)

## ✨ Features

- ✅ **Real-time Countdown Timer** - Color-coded warnings (green → yellow → red)
- ✅ **Auto Score Calculation** - Instant results with detailed breakdown
- ✅ **All-India Rankings** - Live leaderboard with percentile calculations
- ✅ **User Authentication** - Secure signup/signin with email verification
- ✅ **Admin Dashboard** - Manage exams, questions, and monitor users
- ✅ **Responsive Design** - Works on mobile, tablet, and desktop
- ✅ **100+ Pre-loaded Questions** - Authentic Drug Inspector exam content
- ✅ **Production-Grade** - Type-safe TypeScript, optimized Next.js

## 🚀 Quick Start

### Prerequisites
- **Node.js 18+** - [Download](https://nodejs.org/)
- **npm 9+** - Comes with Node.js
- **Git** (optional) - [Download](https://git-scm.com/)

### Option 1: Clone & Run

```bash
# Clone repository
git clone https://github.com/YOUR_USERNAME/drug-inspector-platform.git
cd drug-inspector-platform/web

# Install dependencies
npm install

# Set environment variables
cp .env.example .env.local
# Edit .env.local with your Supabase credentials

# Start development server
npm run dev

# Open http://localhost:3000
```

### Option 2: Docker

```bash
# Build image
docker build -t drug-inspector-platform .

# Run container
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_SUPABASE_URL=your_url \
  -e NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key \
  drug-inspector-platform
```

### Option 3: Deploy to Vercel (1-Click)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FYOUR_USERNAME%2Fdrug-inspector-platform)

## 📋 Environment Setup

Create `.env.local` in the `web/` directory:

```env
NEXT_PUBLIC_SUPABASE_URL=https://fcvpogmctsjgcswzjytf.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

Get these values from your [Supabase Dashboard](https://supabase.com/dashboard).

## 🏗️ Architecture

```
drug-inspector-platform/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Home page
│   │   ├── exams/                # Exam listing
│   │   ├── exam/[id]/            # Exam taking interface
│   │   ├── rankings/             # All-India leaderboard
│   │   ├── auth/                 # Login/Signup pages
│   │   ├── admin/                # Admin dashboard
│   │   └── api/                  # Backend routes
│   ├── components/               # React components
│   ├── lib/                       # Utilities & helpers
│   │   ├── supabase-client.ts    # DB client
│   │   ├── scoring.ts            # Scoring algorithms
│   │   └── mock-data.ts          # Sample data
│   └── hooks/                     # Custom React hooks
├── public/                        # Static assets
├── Dockerfile                     # Container configuration
├── docker-compose.yml             # Multi-container setup
└── package.json                   # Dependencies
```

## 🗄️ Database Schema

### Users Table
```sql
- id: UUID (PK)
- email: string (unique)
- full_name: string
- city: string
- state: string
- created_at: timestamp
```

### Exams Table
```sql
- id: UUID (PK)
- title: string
- duration_minutes: integer
- total_questions: integer
- passing_score: integer
- is_published: boolean
```

### Questions Table
```sql
- id: UUID (PK)
- exam_id: UUID (FK)
- question_text: string
- options_a, options_b, options_c, options_d: string
- correct_answer: string
- explanation: string
- marks: integer
```

### Exam Attempts & Rankings Tables
```sql
- Tracks user scores, timing, and percentile rankings
- Auto-calculated on submission
```

## 🔌 API Routes

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/signup` | User registration |
| POST | `/api/auth/signin` | User login |
| GET | `/api/exams` | List all exams |
| GET | `/api/exams/:id` | Get exam details |
| GET | `/api/attempts` | Get user attempts |
| POST | `/api/attempts` | Start new attempt |
| POST | `/api/attempts/:id/submit` | Submit exam & calculate score |
| GET | `/api/rankings` | Get leaderboard |

## 🎨 Technology Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS 4
- **Backend**: Next.js API Routes, PostgreSQL
- **Database**: Supabase
- **Authentication**: Supabase Auth
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: Radix UI, shadcn/ui
- **Styling**: Tailwind CSS 4

## 📊 Scoring Algorithm

```javascript
Score = (Correct Answers × Marks) / Total Marks × 100
Pass = Score ≥ 60%
Percentile = (Scores Below User / Total Attempts) × 100
Rank = Sorted by Score DESC, then by Time ASC
```

## 🔐 Security

- ✅ Row Level Security (RLS) enabled on all Supabase tables
- ✅ Environment variables never committed to git
- ✅ API keys restricted to public/browser access only
- ✅ User data isolation through auth.uid()
- ✅ No sensitive data in client-side code

## 📦 Build & Deployment

### Development
```bash
npm run dev      # Start dev server on :3000
npm run lint     # Check code quality
```

### Production Build
```bash
npm run build    # Create optimized build
npm start        # Start production server
npm run type-check # TypeScript validation
```

### Docker Build
```bash
docker build -t drug-inspector-platform:latest .
docker push yourusername/drug-inspector-platform:latest
```

## 🌐 Deployment Options

| Platform | Setup Time | Cost | Notes |
|----------|-----------|------|-------|
| **Vercel** | 5 min | Free | Recommended, Next.js optimized |
| **Docker** | 15 min | Free | Self-hosted, full control |
| **Railway** | 10 min | $5+/mo | Easy Docker deployment |
| **Render** | 10 min | Free | Good free tier |
| **DigitalOcean** | 20 min | $5+/mo | VPS + Docker |

See [DEPLOYMENT_GUIDE.md](../DEPLOYMENT_GUIDE.md) for detailed instructions.

## 📝 Development Workflow

```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes and test
npm run dev

# Commit changes
git add .
git commit -m "feat: add new feature"

# Push to GitHub
git push origin feature/new-feature

# Create pull request on GitHub
# → Review → Merge → Deploy
```

## 🐛 Troubleshooting

### Port 3000 already in use
```bash
PORT=3001 npm run dev
```

### Module not found errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### Supabase connection failing
- Verify `.env.local` has correct credentials
- Check Supabase project status
- Ensure network connectivity

### Build errors
```bash
npm run type-check    # Check TypeScript
npm run lint          # Check ESLint
npm run build         # Full build test
```

## 📚 Documentation

- [Deployment Guide](../DEPLOYMENT_GUIDE.md) - Multiple deployment methods
- [API Documentation](./API.md) - Detailed API reference
- [Database Schema](./SCHEMA.md) - SQL schema details
- [Contributing Guide](./CONTRIBUTING.md) - How to contribute

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'feat: add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

Created by [Your Name/Organization]

## 🙋 Support

- 📧 Email: support@druginspector26.com
- 🐙 GitHub Issues: [Report bugs](https://github.com/YOUR_USERNAME/drug-inspector-platform/issues)
- 💬 Discussions: [Ask questions](https://github.com/YOUR_USERNAME/drug-inspector-platform/discussions)

## 🎯 Roadmap

- [ ] Video lesson integration
- [ ] Doubt resolution forum
- [ ] Performance analytics
- [ ] Certificate generation
- [ ] Payment gateway integration
- [ ] Mobile app (React Native)
- [ ] AI-powered study recommendations

## 📊 Statistics

- **100+** Exam Questions
- **10** Different Topics Covered
- **Real-time** Rankings & Scoring
- **Mobile Responsive** Design
- **Type-safe** TypeScript Codebase
- **Production Ready** ✅

---

**Ready to deploy?** See the [Deployment Guide](../DEPLOYMENT_GUIDE.md) for step-by-step instructions.

**Questions?** Check [Troubleshooting](#troubleshooting) or open an [Issue](https://github.com/YOUR_USERNAME/drug-inspector-platform/issues).
