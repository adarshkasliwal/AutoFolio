# Autofolio - AI-Powered Resume to Portfolio Generator

Transform your resume into a stunning professional portfolio website in seconds using AI. Built with Next.js 15, Supabase, and Google Gemini AI.

## Features

- **AI-Powered Content Generation**: Google Gemini AI transforms your resume into polished, recruiter-friendly portfolio content
- **Easy Resume Upload**: Upload PDF or paste text directly
- **Multiple Themes**: Choose between Minimal and Modern portfolio designs
- **User Authentication**: Secure email/password authentication with Supabase
- **Instant Publishing**: Get your unique portfolio URL (e.g., autofolio.app/username)
- **Dark Mode Support**: Automatic light/dark theme switching
- **Fully Responsive**: Beautiful on all devices
- **100% Free**: No hidden costs or premium tiers

## Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: TailwindCSS, shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **AI**: Google Gemini 1.5 Flash
- **PDF Parsing**: pdf-parse
- **Deployment**: Vercel (recommended)

## Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account
- Google Gemini API key

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd autofolio
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. The database schema is automatically created via migrations
3. Get your project URL and anon key from Project Settings > API

### 3. Get Google Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy the key for use in environment variables

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# Google Gemini AI
GEMINI_API_KEY=your-gemini-api-key

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How to Use

1. **Sign Up**: Create an account with your email
2. **Upload Resume**: Upload your resume as a PDF or paste the text
3. **AI Generation**: Wait a few seconds while AI generates your portfolio
4. **Customize**: Choose your preferred theme (Minimal or Modern)
5. **Publish**: Toggle "Publish Portfolio" to make it live
6. **Share**: Copy your unique portfolio link and share with recruiters

## Deployment to Vercel

1. Push your code to GitHub
2. Import the project to [Vercel](https://vercel.com)
3. Add environment variables in Vercel project settings
4. Deploy!

## Project Structure

```
autofolio/
├── app/
│   ├── api/
│   │   ├── parse-resume/      # PDF parsing endpoint
│   │   └── generate-portfolio/ # AI generation endpoint
│   ├── auth/
│   │   ├── login/              # Login page
│   │   └── signup/             # Signup page
│   ├── dashboard/              # User dashboard
│   ├── [username]/             # Public portfolio pages
│   └── page.tsx                # Landing page
├── components/
│   ├── themes/
│   │   ├── minimal-theme.tsx   # Minimal portfolio theme
│   │   └── modern-theme.tsx    # Modern portfolio theme
│   ├── resume-upload.tsx       # Resume upload component
│   ├── portfolio-preview.tsx   # Portfolio preview
│   └── portfolio-settings.tsx  # Settings component
├── lib/
│   ├── ai/
│   │   └── gemini.ts           # Google Gemini AI integration
│   ├── pdf/
│   │   └── parser.ts           # PDF parsing utilities
│   └── supabase/
│       ├── client.ts           # Supabase client
│       └── server.ts           # Supabase server client
└── .env.local.example          # Environment variables template
```

## Database Schema

The application uses three main tables:

- **profiles**: User profile information and username
- **resumes**: Uploaded resume data and parsed text
- **portfolios**: AI-generated portfolio content and settings

All tables have Row Level Security (RLS) enabled for data protection.

## API Endpoints

- `POST /api/parse-resume` - Extracts text from PDF
- `POST /api/generate-portfolio` - Generates portfolio using AI

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License

## Support

For issues or questions, please open an issue on GitHub.

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Database by [Supabase](https://supabase.com/)
- AI powered by [Google Gemini](https://deepmind.google/technologies/gemini/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
