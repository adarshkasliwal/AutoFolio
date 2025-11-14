'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface PortfolioPreviewProps {
  portfolio: any;
  username: string;
}

export default function PortfolioPreview({ portfolio, username }: PortfolioPreviewProps) {
  // Use preview mode so unpublished portfolios can be seen in dashboard
  const previewUrl = `/${username}?preview=true`;

  console.log("👁️ DASHBOARD PREVIEW URL:", previewUrl);
  console.log("🔥 PortfolioPreview Component Loaded FROM THIS FILE");
console.log("🔥 previewUrl inside component:", previewUrl);


  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Portfolio Preview</CardTitle>
        </CardHeader>

        <CardContent className="p-0">
          <div className="w-full h-[700px] border rounded-b-lg overflow-hidden">
            <iframe
              src={previewUrl}
              title="Portfolio Preview"
              className="w-full h-full"
              frameBorder={0}
              style={{ border: 'none' }}
              sandbox="allow-same-origin allow-scripts allow-modals allow-popups"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
