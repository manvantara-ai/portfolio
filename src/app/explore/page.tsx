"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Loader2, ThumbsUp, ThumbsDown, BarChart3, Info, ExternalLink, ArrowRight, TrendingUp } from "lucide-react";
import { aiReviewConsensus, AiReviewConsensusOutput } from "@/ai/flows/ai-review-consensus-flow";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

const TRENDING_MODELS = [
  "2024 Porsche Taycan Turbo S",
  "2024 Tesla Model S Plaid",
  "2025 BMW M5",
  "2024 Rivian R1S",
  "2024 Lucid Air Sapphire",
  "2024 Audi RS e-tron GT"
];

function ExploreContent() {
  const searchParams = useSearchParams();
  const queryParam = searchParams.get("q");
  
  const [carModel, setCarModel] = useState(queryParam || "");
  const [loading, setLoading] = useState(false);
  const [consensus, setConsensus] = useState<AiReviewConsensusOutput | null>(null);

  useEffect(() => {
    if (queryParam) {
      handleSearch(queryParam);
    }
  }, [queryParam]);

  const handleSearch = async (model = carModel) => {
    if (!model) return;
    setLoading(true);
    setCarModel(model);
    try {
      const data = await aiReviewConsensus({ carModel: model });
      setConsensus(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getSentimentLabel = (score: number) => {
    if (score > 0.6) return { label: "EXCEPTIONAL", color: "text-accent" };
    if (score > 0.2) return { label: "POSITIVE", color: "text-primary" };
    if (score > -0.2) return { label: "NEUTRAL", color: "text-muted-foreground" };
    return { label: "NEGATIVE", color: "text-destructive" };
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 flex-1">
        <header className="text-center mb-16">
          <h1 className="text-5xl font-headline font-bold mb-6">INTELLIGENT AGGREGATOR</h1>
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
            Our AI engine scans thousands of owner logs and reviews to find the ground truth for any vehicle.
          </p>
          
          <div className="max-w-3xl mx-auto mt-12 flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input 
                value={carModel}
                onChange={(e) => setCarModel(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Search any vehicle (e.g. BMW M3 Competition 2024)..." 
                className="h-16 pl-12 bg-white/5 border-white/10 text-lg rounded-xl"
              />
            </div>
            <Button 
              onClick={() => handleSearch()} 
              disabled={loading || !carModel}
              className="h-16 px-10 bg-primary hover:bg-primary/90 text-primary-foreground font-bold"
            >
              {loading ? <Loader2 className="animate-spin" /> : "AGGREGATE"}
            </Button>
          </div>
        </header>

        {!consensus && !loading && (
          <div className="max-w-4xl mx-auto animate-in fade-in duration-700">
            <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-6 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              TRENDING ANALYSES
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {TRENDING_MODELS.map((model, i) => (
                <Card 
                  key={i} 
                  className="glass-panel hover:border-primary/40 cursor-pointer group transition-all"
                  onClick={() => handleSearch(model)}
                >
                  <CardContent className="p-6 flex items-center justify-between">
                    <span className="font-bold group-hover:text-primary transition-colors">{model}</span>
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Loader2 className="w-12 h-12 animate-spin text-primary" />
            <p className="text-muted-foreground font-mono animate-pulse">ANALYZING OWNER REPOSITORIES...</p>
          </div>
        )}

        {consensus && !loading && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 animate-in zoom-in-95 duration-500">
            {/* Sentiment Summary Bento */}
            <div className="md:col-span-12 glass-panel p-10 rounded-3xl flex flex-col md:flex-row gap-12 items-center">
              <div className="text-center md:text-left flex-1">
                <Badge variant="outline" className="mb-4 border-accent text-accent">AI CONSENSUS SYNTHESIS</Badge>
                <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                  <h2 className="text-4xl font-headline font-bold uppercase">{carModel}</h2>
                  <Button asChild variant="outline" size="sm" className="w-fit border-primary/40 text-primary">
                    <Link href={`/cars/${encodeURIComponent(carModel)}`}>
                      VIEW FULL DETAILS <ExternalLink className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  {consensus.summary}
                </p>
              </div>
              
              <div className="w-full md:w-64 glass-panel p-6 rounded-2xl flex flex-col items-center justify-center border-white/5">
                <BarChart3 className="w-8 h-8 text-accent mb-4" />
                <div className={`text-3xl font-headline font-bold mb-2 ${getSentimentLabel(consensus.sentimentScore).color}`}>
                  {getSentimentLabel(consensus.sentimentScore).label}
                </div>
                <div className="text-sm text-muted-foreground font-mono mb-4">
                  SCORE: {consensus.sentimentScore.toFixed(2)}
                </div>
                <Progress value={(consensus.sentimentScore + 1) * 50} className="h-2 w-full bg-white/5" />
              </div>
            </div>

            {/* Pros/Cons Bento */}
            <div className="md:col-span-6 glass-panel p-8 rounded-3xl border-accent/20">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-accent/20 rounded-lg"><ThumbsUp className="text-accent w-6 h-6" /></div>
                <h3 className="text-2xl font-headline font-bold">KEY ADVANTAGES</h3>
              </div>
              <ul className="space-y-4">
                {consensus.pros.map((pro, i) => (
                  <li key={i} className="flex gap-3 text-lg">
                    <span className="text-accent font-bold">•</span>
                    <span className="text-muted-foreground">{pro}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-6 glass-panel p-8 rounded-3xl border-destructive/20">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-destructive/20 rounded-lg"><ThumbsDown className="text-destructive w-6 h-6" /></div>
                <h3 className="text-2xl font-headline font-bold">KNOWN DEFICITS</h3>
              </div>
              <ul className="space-y-4">
                {consensus.cons.map((con, i) => (
                  <li key={i} className="flex gap-3 text-lg">
                    <span className="text-destructive font-bold">•</span>
                    <span className="text-muted-foreground">{con}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Data Source Info */}
            <div className="md:col-span-12 flex justify-center py-8">
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <Info className="w-4 h-4" />
                Analysis based on simulated aggregation of ~12,400 user data points.
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><Loader2 className="animate-spin text-primary w-12 h-12" /></div>}>
      <ExploreContent />
    </Suspense>
  );
}
