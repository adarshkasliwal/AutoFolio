'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, CheckCircle } from 'lucide-react';

interface PortfolioSettingsProps {
  portfolio: any;
  onUpdate: (portfolio: any) => void;
}

export default function PortfolioSettings({ portfolio, onUpdate }: PortfolioSettingsProps) {
  const [theme, setTheme] = useState(portfolio.theme || 'minimal');
  const [isPublished, setIsPublished] = useState(portfolio.is_published || false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  const handleSave = async () => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const { data, error: updateError } = await supabase
        .from('portfolios')
        .update({
          theme,
          is_published: isPublished,
        })
        .eq('id', portfolio.id)
        .select()
        .single();

      if (updateError) throw updateError;

      setSuccess(true);
      onUpdate(data);

      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      setError(err.message || 'Failed to update settings');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Portfolio Settings</CardTitle>
        <CardDescription>
          Customize your portfolio theme and visibility
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div>
            <Label className="text-base">Theme</Label>
            <p className="text-sm text-muted-foreground mb-3">
              Choose a theme for your portfolio
            </p>
            <RadioGroup value={theme} onValueChange={setTheme}>
              <div className="flex items-center space-x-2 border rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer">
                <RadioGroupItem value="minimal" id="minimal" />
                <Label htmlFor="minimal" className="cursor-pointer flex-1">
                  <div>
                    <p className="font-medium">Minimal</p>
                    <p className="text-sm text-muted-foreground">
                      Clean and simple design with focus on content
                    </p>
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-2 border rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer">
                <RadioGroupItem value="modern" id="modern" />
                <Label htmlFor="modern" className="cursor-pointer flex-1">
                  <div>
                    <p className="font-medium">Modern</p>
                    <p className="text-sm text-muted-foreground">
                      Contemporary design with gradients and animations
                    </p>
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base">Publish Portfolio</Label>
              <p className="text-sm text-muted-foreground">
                Make your portfolio visible to everyone
              </p>
            </div>
            <Switch
              checked={isPublished}
              onCheckedChange={setIsPublished}
            />
          </div>
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert className="bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
            <CheckCircle className="h-4 w-4" />
            <AlertDescription>Settings updated successfully!</AlertDescription>
          </Alert>
        )}

        <Button onClick={handleSave} disabled={loading} className="w-full">
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            'Save Settings'
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
