"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Layers, Zap, Info, ShieldAlert, Loader2 } from "lucide-react";
import { aiVehicleComparison, AiVehicleComparisonOutput } from "@/ai/flows/ai-vehicle-comparison";
import { Badge } from "@/components/ui/badge";

export default function ComparePage() {
  const [model1, setModel1] = useState("");
  const [model2, setModel2] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiVehicleComparisonOutput | null>(null);

  const handleCompare = async () => {
    if (!model1 || !model2) return;
    setLoading(true);
    try {
      const comparison = await aiVehicleComparison({ carModel1: model1, carModel2: model2 });
      setResult(comparison);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 flex-1">
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/20 rounded-lg">
              <Layers className="text-primary w-6 h-6" />
            </div>
            <h1 className="text-4xl font-headline font-bold">VEHICLE COMPARISON</h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Technical trade-offs and long-term maintenance forecasts powered by historical data patterns.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="space-y-4">
            <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Vehicle A</label>
            <Input 
              value={model1}
              onChange={(e) => setModel1(e.target.value)}
              placeholder="e.g. Porsche Taycan Turbo S" 
              className="h-14 bg-white/5 border-white/10 text-lg"
            />
          </div>
          <div className="space-y-4">
            <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Vehicle B</label>
            <Input 
              value={model2}
              onChange={(e) => setModel2(e.target.value)}
              placeholder="e.g. Lucid Air Sapphire" 
              className="h-14 bg-white/5 border-white/10 text-lg"
            />
          </div>
        </div>

        <Button 
          onClick={handleCompare} 
          disabled={loading || !model1 || !model2}
          className="w-full h-16 text-xl font-headline font-bold mb-16 bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          {loading ? (
            <><Loader2 className="mr-2 h-6 w-6 animate-spin" /> RUNNING AI ANALYSIS...</>
          ) : (
            "GENERATE SIDE-BY-SIDE ANALYSIS"
          )}
        </Button>

        {result && (
          <div className="grid grid-cols-1 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="glass-panel border-primary/20 bg-primary/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="text-primary w-5 h-5" />
                    TECHNICAL TRADE-OFFS
                  </CardTitle>
                </CardHeader>
                <CardContent className="prose prose-invert max-w-none">
                  <p className="text-muted-foreground leading-relaxed">
                    {result.technicalTradeOffs}
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-panel border-accent/20 bg-accent/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShieldAlert className="text-accent w-5 h-5" />
                    MAINTENANCE FORECAST
                  </CardTitle>
                </CardHeader>
                <CardContent className="prose prose-invert max-w-none">
                  <p className="text-muted-foreground leading-relaxed">
                    {result.maintenanceForecast}
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="glass-panel border-white/10 bg-white/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="text-white w-5 h-5" />
                  GEARScribe RECOMMENDATION
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="p-6 rounded-xl bg-background/50 border border-white/5">
                  <p className="text-xl font-medium italic">
                    "{result.recommendation}"
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}