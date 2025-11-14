'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Upload,
  FileText,
  Eye,
  LogOut,
  Sparkles,
  Link as LinkIcon,
  Copy,
  Check
} from 'lucide-react';

import ResumeUpload from '@/components/resume-upload';
import PortfolioSettings from '@/components/portfolio-settings';

// ⬇️ REPLACE old preview component
// import PortfolioPreview from '@/components/portfolio-preview';

// ⬇️ USE YOUR NEW FULL THEME COMPONENT
import EnhancedPortfolio from '@/components/themes/minimal-theme';

interface DashboardClientProps {
  profile: any;
  portfolio: any;
}

export default function DashboardClient({
  profile,
  portfolio: initialPortfolio
}: DashboardClientProps) {
  const [portfolio, setPortfolio] = useState(initialPortfolio);
  const [activeTab, setActiveTab] = useState('upload');
  const [copied, setCopied] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/auth/login');
    router.refresh();
  };

  const handlePortfolioGenerated = (newPortfolio: any) => {
    setPortfolio(newPortfolio);
    setActiveTab('preview');
  };

  const handlePortfolioUpdated = (updatedPortfolio: any) => {
    setPortfolio(updatedPortfolio);
  };

  const copyPortfolioLink = () => {
    const url = `${window.location.origin}/${profile.username}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* HEADER */}
      <header className="border-b bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-slate-900 dark:bg-slate-100 rounded-lg">
              <Sparkles className="h-5 w-5 text-white dark:text-slate-900" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Autofolio</h1>
              <p className="text-sm text-muted-foreground">
                Welcome, {profile?.full_name}
              </p>
            </div>
          </div>
          <Button variant="outline" onClick={handleSignOut}>
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </header>

      {/* MAIN */}
      <main className="container mx-auto px-4 py-8">
        {/* Live Link Alert */}
        {portfolio?.is_published && (
          <Alert className="mb-6 bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
            <LinkIcon className="h-4 w-4" />
            <AlertDescription className="flex items-center justify-between">
              <span>
                Your portfolio is live at:{' '}
                <strong>/{profile.username}</strong>
              </span>
              <Button variant="outline" size="sm" onClick={copyPortfolioLink}>
                {copied ? (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 mr-2" />
                    Copy Link
                  </>
                )}
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* TABS */}
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-6"
        >
          <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto">
            <TabsTrigger value="upload">
              <Upload className="h-4 w-4 mr-2" />
              Upload
            </TabsTrigger>
            <TabsTrigger value="preview" disabled={!portfolio}>
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </TabsTrigger>
            <TabsTrigger value="settings" disabled={!portfolio}>
              <FileText className="h-4 w-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* UPLOAD TAB */}
          <TabsContent value="upload">
            <ResumeUpload onPortfolioGenerated={handlePortfolioGenerated} />
          </TabsContent>

          <TabsContent value="preview" className="h-[85vh]">
            {portfolio ? (
              <>
                {console.log("🔍 Preview Tab Loaded")}
                <iframe
                  src={`/${profile.username}?preview=true`}
                  className="w-full h-full rounded-xl border bg-white shadow-lg"
                />
              </>
            ) : (
              <p className="text-center text-muted-foreground">
                No portfolio found.
              </p>
            )}
          </TabsContent>


          {/* SETTINGS TAB */}
          <TabsContent value="settings">
            {portfolio && (
              <PortfolioSettings
                portfolio={portfolio}
                onUpdate={handlePortfolioUpdated}
              />
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
