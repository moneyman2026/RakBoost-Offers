import TrendAnalysisClient from '@/components/trend-analysis-client';

export const metadata = {
  title: 'Trend Analysis | Admin | RakBoost Offers',
  description: 'Analyze market trends to identify high-demand products.',
};

export default function AdminPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold tracking-tight">AI-Powered Trend Spotting</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Analyze market observations to identify high-demand products and emerging deals for RakBoost Offers.
        </p>
        <div className="mt-8">
          <TrendAnalysisClient />
        </div>
      </div>
    </div>
  );
}
