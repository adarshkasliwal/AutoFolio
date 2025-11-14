# Autofolio - Complete Setup Guide

## Quick Start Summary

Autofolio is now **fully set up** with all core features implemented:

- User authentication (email/password with Supabase)
- Resume upload (PDF or text)
- AI-powered portfolio generation (Google Gemini)
- Two professional themes (Minimal & Modern)
- Public portfolio pages (username-based URLs)
- Dark mode support
- Responsive design

## What's Been Built

### Database Schema
- `profiles` table: User information and usernames
- `resumes` table: Uploaded resume data
- `portfolios` table: AI-generated portfolio content
- All tables have Row Level Security (RLS) enabled

### Authentication Pages
- `/auth/login` - User sign in
- `/auth/signup` - New user registration

### Core Features
- `/dashboard` - User dashboard with upload, preview, and settings
- `/[username]` - Public portfolio pages
- Resume parser (PDF support via pdf-parse)
- AI content generation (Google Gemini 1.5 Flash)
- Portfolio themes (Minimal & Modern)
- Theme customization
- Publish/unpublish toggle

## Required Environment Variables

Create a `.env.local` file in the root directory with:

```env
# Supabase Configuration (from your Supabase project dashboard)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# Google Gemini AI (from Google AI Studio)
GEMINI_API_KEY=your-gemini-api-key-here

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Getting Your API Keys

### Supabase Setup
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to initialize
3. Go to Project Settings > API
4. Copy the "Project URL" → `NEXT_PUBLIC_SUPABASE_URL`
5. Copy the "anon public" key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. The database schema is already created via migrations

### Google Gemini API Setup
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated key → `GEMINI_API_KEY`

## Running the Application

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Testing the Application

1. **Create Account**: Go to `/auth/signup` and create a test user
2. **Upload Resume**: Use the dashboard to upload a PDF or paste resume text
3. **View Generated Portfolio**: Switch to the Preview tab
4. **Customize**: Change theme and publish settings
5. **View Public Portfolio**: Visit `http://localhost:3000/your-username`

## Build for Production

```bash
npm run build
```

**Note**: If you encounter build warnings with Supabase realtime dependencies, these are safe to ignore. They don't affect functionality.

## Deployment to Vercel

1. Push code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin your-github-repo-url
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "New Project" and import your GitHub repository
4. Add environment variables (same as `.env.local`)
5. Deploy

## Project Structure

```
autofolio/
├── app/
│   ├── api/
│   │   ├── parse-resume/      # PDF parsing API
│   │   └── generate-portfolio/ # AI generation API
│   ├── auth/
│   │   ├── login/              # Login page
│   │   └── signup/             # Signup page
│   ├── dashboard/              # User dashboard
│   ├── [username]/             # Public portfolios
│   ├── layout.tsx              # Root layout with theme provider
│   └── page.tsx                # Landing page
├── components/
│   ├── themes/
│   │   ├── minimal-theme.tsx   # Minimal theme
│   │   └── modern-theme.tsx    # Modern theme
│   ├── resume-upload.tsx       # Upload component
│   ├── portfolio-preview.tsx   # Preview component
│   └── portfolio-settings.tsx  # Settings component
├── lib/
│   ├── ai/
│   │   └── gemini.ts           # Gemini AI integration
│   ├── pdf/
│   │   └── parser.ts           # PDF text extraction
│   └── supabase/
│       ├── client.ts           # Browser client
│       └── server.ts           # Server client
└── .env.local                  # Environment variables
```

## Key Features Explained

### Resume Upload
- Supports PDF files (up to 10MB)
- Alternative text input option
- Automatic text extraction using pdf-parse

### AI Generation
- Uses Google Gemini 1.5 Flash (free tier)
- Extracts: name, title, summary, skills, experience, education, projects
- Optimizes content for recruiters
- Single API call per resume (token-efficient)

### Portfolio Themes
- **Minimal**: Clean, text-focused design
- **Modern**: Contemporary with gradients and cards
- Easy to add more themes

### Publishing
- Users get unique URLs: `yoursite.com/username`
- Toggle publish/unpublish anytime
- Unpublished portfolios return 404

### Security
- Row Level Security on all database tables
- Users can only access their own data
- Public portfolios only visible when published

## Troubleshooting

### Build Errors
If you see webpack compilation errors:
```bash
rm -rf .next node_modules
npm install
npm run build
```

### PDF Parsing Issues
- Ensure PDF is not encrypted or password-protected
- Try using the text input option instead
- Check file size is under 10MB

### AI Generation Fails
- Verify GEMINI_API_KEY is correct
- Check API quota in Google AI Studio
- Ensure resume text is at least 50 characters

### Database Errors
- Verify Supabase environment variables
- Check Supabase project is active
- Review RLS policies in Supabase dashboard

## Next Steps

You can now:
1. Customize the UI/UX to match your brand
2. Add more portfolio themes
3. Implement additional AI features
4. Add analytics tracking
5. Create custom domain for portfolios
6. Add more authentication methods (OAuth, magic links)

## Support

For issues or questions:
- Check the GitHub issues
- Review Supabase documentation
- Review Google Gemini documentation

## License

MIT License - Free to use and modify
