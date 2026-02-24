'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { aiPoweredProductTrendAnalysis, MarketTrendAnalysisOutput } from '@/ai/flows/ai-powered-product-trend-analysis';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Terminal } from 'lucide-react';

const formSchema = z.object({
  marketObservations: z.string().min(50, 'Please provide more detailed market observations (at least 50 characters).'),
});

type Trend = MarketTrendAnalysisOutput['trends'][0];

export default function TrendAnalysisClient() {
  const [analysisResult, setAnalysisResult] = useState<MarketTrendAnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      marketObservations: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);
    try {
      const result = await aiPoweredProductTrendAnalysis(values);
      setAnalysisResult(result);
    } catch (e) {
      setError('Failed to analyze trends. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  const TrendCard = ({ trend, index }: { trend: Trend, index: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">{trend.productName}</CardTitle>
          <CardDescription>{trend.category}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold">Reason for Demand</h4>
            <p className="text-sm text-muted-foreground">{trend.reasonForDemand}</p>
          </div>
          <div>
            <h4 className="font-semibold">Potential Profitability</h4>
            <p className="text-sm text-muted-foreground">{trend.potentialProfitability}</p>
          </div>
          <div>
            <h4 className="font-semibold">Keywords</h4>
            <div className="flex flex-wrap gap-2 pt-2">
              {trend.keywords.map(kw => <Badge key={kw} variant="secondary">{kw}</Badge>)}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  const LoadingSkeleton = () => (
    <div className="mt-8 space-y-6">
      <Skeleton className="h-10 w-3/4" />
      <Skeleton className="h-20 w-full" />
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-4 w-1/4 mt-2" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-4 w-1/4 mt-2" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </CardContent>
        </Card>
      </div>
    </div>
  );

  return (
    <Card className="p-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="marketObservations"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-lg">Market Observations</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Enter current market conditions, news, recent sales data, or specific queries about product categories..."
                    className="min-h-[150px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Analyzing...' : 'Analyze Trends'}
          </Button>
        </form>
      </Form>

      {isLoading && <LoadingSkeleton />}
      
      <AnimatePresence>
        {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-8">
                <Alert variant="destructive">
                    <Terminal className="h-4 w-4" />
                    <AlertTitle>Analysis Failed</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            </motion.div>
        )}
      </AnimatePresence>
      
      <AnimatePresence>
        {analysisResult && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-12"
          >
            <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-2xl font-bold tracking-tight"
            >
                Analysis Summary
            </motion.h2>
            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-2 text-muted-foreground"
            >
                {analysisResult.summary}
            </motion.p>
            
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {analysisResult.trends.map((trend, index) => (
                <TrendCard key={trend.productName} trend={trend} index={index} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}
