import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Upload, Wand2, Globe, Check } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <header className="container mx-auto px-4 py-6 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="p-2 bg-slate-900 dark:bg-slate-100 rounded-lg">
            <Sparkles className="h-6 w-6 text-white dark:text-slate-900" />
          </div>
          <span className="text-2xl font-bold">Autofolio</span>
        </div>
        <div className="flex items-center space-x-4">
          <Link href="/auth/login">
            <Button variant="ghost">Sign In</Button>
          </Link>
          <Link href="/auth/signup">
            <Button>Get Started</Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
              Transform Your Resume Into a
              <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                {' '}Stunning Portfolio
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Let AI convert your resume into a professional portfolio website in seconds.
              No coding required, completely free.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/auth/signup">
              <Button size="lg" className="text-lg px-8">
                <Sparkles className="mr-2 h-5 w-5" />
                Create Portfolio Now
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-24 grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
          <Card className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl" />
            <CardHeader>
              <div className="p-3 bg-blue-100 dark:bg-blue-950 rounded-lg w-fit">
                <Upload className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <CardTitle>Upload Resume</CardTitle>
              <CardDescription>
                Upload your resume as a PDF or paste the text directly
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-3xl" />
            <CardHeader>
              <div className="p-3 bg-teal-100 dark:bg-teal-950 rounded-lg w-fit">
                <Wand2 className="h-6 w-6 text-teal-600 dark:text-teal-400" />
              </div>
              <CardTitle>AI Generation</CardTitle>
              <CardDescription>
                Google Gemini AI transforms your resume into polished portfolio content
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl" />
            <CardHeader>
              <div className="p-3 bg-green-100 dark:bg-green-950 rounded-lg w-fit">
                <Globe className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <CardTitle>Publish & Share</CardTitle>
              <CardDescription>
                Get your unique URL and share your portfolio with recruiters instantly
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <div className="mt-24 max-w-3xl mx-auto">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Why Choose Autofolio?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start space-x-3">
                <Check className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5" />
                <div>
                  <p className="font-medium">100% Free</p>
                  <p className="text-sm text-muted-foreground">No hidden costs or premium tiers</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Check className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5" />
                <div>
                  <p className="font-medium">AI-Powered</p>
                  <p className="text-sm text-muted-foreground">Google Gemini optimizes your content</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Check className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5" />
                <div>
                  <p className="font-medium">Professional Themes</p>
                  <p className="text-sm text-muted-foreground">Choose from beautiful, modern designs</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Check className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5" />
                <div>
                  <p className="font-medium">Instant Publishing</p>
                  <p className="text-sm text-muted-foreground">Share your portfolio link immediately</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <footer className="container mx-auto px-4 py-8 mt-24 border-t">
        <div className="text-center text-sm text-muted-foreground">
          <p>Built with Next.js, Supabase, and Google Gemini AI</p>
        </div>
      </footer>
    </div>
  );
}
