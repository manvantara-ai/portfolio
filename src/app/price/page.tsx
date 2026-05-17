'use client';

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DollarSign, MapPin, Loader2, TrendingUp, PieChart } from 'lucide-react';
import { aiPriceEstimator, AiPriceEstimatorOutput } from '@/ai/flows/ai-price-estimator';

export default function PricePage() {
  const [model, setModel] = useState('');
  const [city, setCity] = useState('');
  const [condition, setCondition] = useState<'new' | 'used'>('new');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiPriceEstimatorOutput | null>(null);

  const handleEstimate = async () => {
    if (!model) return;
    setLoading(true);
    try {
      const data = await aiPriceEstimator({ carModel: model, city, condition });
      setResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="container mx-auto px-4 py-12 flex-1">
        <header className="mb-12">
          <h1 className="text-4xl font-headline font-bold mb-4">PRICE PREDICTOR</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Get intelligent on-road price estimates or resale valuations based on real-time market trends.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Vehicle Model</label>
            <Input 
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder="e.g. 2024 Toyota RAV4 Hybrid" 
              className="bg-white/5 h-12"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">City (Optional)</label>
            <Input 
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. New York or Mumbai" 
              className="bg-white/5 h-12"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Condition</label>
            <Select value={condition} onValueChange={(v: any) => setCondition(v)}>
              <SelectTrigger className="bg-white/5 h-12">
                <SelectValue placeholder="Select condition" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">Brand New</SelectItem>
                <SelectItem value="used">Used / Pre-owned</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button 
          onClick={handleEstimate} 
          disabled={loading || !model}
          className="w-full h-14 text-lg font-bold mb-12"
        >
          {loading ? <Loader2 className="animate-spin mr-2" /> : <DollarSign className="mr-2 h-5 w-5" />}
          CALCULATE ESTIMATED VALUE
        </Button>

        {result && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-4">
            <Card className="md:col-span-4 glass-panel border-accent/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-accent">
                  <TrendingUp className="w-5 h-5" />
                  VALUATION
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-4xl font-bold">{result.estimatedPrice}</div>
                <div className="text-sm text-muted-foreground">Range: {result.priceRange}</div>
                <p className="text-sm italic text-muted-foreground border-t border-white/5 pt-4">
                  {result.marketSentiment}
                </p>
              </CardContent>
            </Card>

            <Card className="md:col-span-8 glass-panel border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <PieChart className="w-5 h-5" />
                  COST BREAKDOWN
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {result.costBreakdown.map((item, i) => (
                    <div key={i} className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
                      <span className="font-medium">{item.label}</span>
                      <span className="font-mono text-accent">{item.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}
