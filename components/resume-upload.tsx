'use client';

import { useState, useRef } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Upload, FileText, Loader2, CheckCircle } from 'lucide-react';

interface ResumeUploadProps {
  onPortfolioGenerated: (portfolio: any) => void;
}

export default function ResumeUpload({ onPortfolioGenerated }: ResumeUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const supabase = createClient();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type !== 'application/pdf') {
        setError('Please upload a PDF file');
        return;
      }
      if (selectedFile.size > 10 * 1024 * 1024) {
        setError('File size must be less than 10MB');
        return;
      }
      setFile(selectedFile);
      setError(null);
    }
  };

  const handleUpload = async (uploadType: 'pdf' | 'text') => {
    setLoading(true);
    setProgress(10);
    setError(null);
    setSuccess(false);

    try {
      let resumeText = '';

      if (uploadType === 'pdf' && file) {
        setProgress(20);
        const formData = new FormData();
        formData.append('file', file);

        const response = await fetch('/api/parse-resume', {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to parse resume');
        }

        const data = await response.json();
        resumeText = data.text;
      } else if (uploadType === 'text' && text.trim()) {
        resumeText = text;
      } else {
        throw new Error('Please provide resume content');
      }

      setProgress(40);

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      setProgress(50);

      const generateResponse = await fetch('/api/generate-portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText }),
      });

      if (!generateResponse.ok) {
        const errorData = await generateResponse.json();
        throw new Error(errorData.error || 'Failed to generate portfolio');
      }

      // ✅ FIX: Get the response and extract the portfolio object
      const responseData = await generateResponse.json();
      const portfolio = responseData.portfolio; // Extract the nested portfolio

      setProgress(80);

      // ✅ FIX: Save resume record
      await supabase
        .from('resumes')
        .insert({
          user_id: user.id,
          file_name: file?.name || 'Text Resume',
          file_size: file?.size || resumeText.length,
          raw_text: resumeText,
        });

      setProgress(100);
      setSuccess(true);
      
      // ✅ FIX: Pass the portfolio object to parent
      onPortfolioGenerated(portfolio);

      setTimeout(() => {
        setFile(null);
        setText('');
        setSuccess(false);
        setProgress(0);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }, 2000);
    } catch (err: any) {
      console.error('Upload error:', err);
      setError(err.message || 'Failed to process resume');
      setProgress(0);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Upload className="h-5 w-5" />
          <span>Upload Your Resume</span>
        </CardTitle>
        <CardDescription>
          Upload a PDF or paste your resume text to generate your AI-powered portfolio
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="pdf" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="pdf">
              <FileText className="h-4 w-4 mr-2" />
              Upload PDF
            </TabsTrigger>
            <TabsTrigger value="text">
              <FileText className="h-4 w-4 mr-2" />
              Paste Text
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pdf" className="space-y-4">
            <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="hidden"
                id="file-upload"
                disabled={loading}
              />
              <label
                htmlFor="file-upload"
                className="cursor-pointer flex flex-col items-center space-y-2"
              >
                <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full">
                  <Upload className="h-8 w-8" />
                </div>
                <div>
                  <p className="font-medium">Click to upload PDF</p>
                  <p className="text-sm text-muted-foreground">Max file size: 10MB</p>
                </div>
              </label>
              {file && (
                <p className="mt-4 text-sm text-green-600 dark:text-green-400">
                  Selected: {file.name}
                </p>
              )}
            </div>
            <Button
              onClick={() => handleUpload('pdf')}
              disabled={!file || loading}
              className="w-full"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating Portfolio...
                </>
              ) : (
                <>Generate Portfolio</>
              )}
            </Button>
          </TabsContent>

          <TabsContent value="text" className="space-y-4">
            <Textarea
              placeholder="Paste your resume text here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="min-h-[300px] font-mono text-sm"
              disabled={loading}
            />
            <Button
              onClick={() => handleUpload('text')}
              disabled={!text.trim() || loading}
              className="w-full"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating Portfolio...
                </>
              ) : (
                <>Generate Portfolio</>
              )}
            </Button>
          </TabsContent>
        </Tabs>

        {loading && (
          <div className="mt-6 space-y-2">
            <Progress value={progress} />
            <p className="text-sm text-center text-muted-foreground">
              {progress < 40 && 'Parsing resume...'}
              {progress >= 40 && progress < 80 && 'Generating portfolio with AI...'}
              {progress >= 80 && 'Saving your portfolio...'}
            </p>
          </div>
        )}

        {error && (
          <Alert variant="destructive" className="mt-4">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert className="mt-4 bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
            <CheckCircle className="h-4 w-4" />
            <AlertDescription>Portfolio generated successfully!</AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}