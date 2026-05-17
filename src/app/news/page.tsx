'use client';

import { useEffect, useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Newspaper, Loader2, ArrowRight } from 'lucide-react';
import { getAutoNews, AiAutoNewsOutput } from '@/ai/flows/ai-auto-news';

export default function NewsPage() {
  const [news, setNews] = useState<AiAutoNewsOutput | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAutoNews().then(setNews).finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="container mx-auto px-4 py-12 flex-1">
        <header className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl font-headline font-bold mb-2 uppercase tracking-tighter">Automotive Intel</h1>
            <p className="text-muted-foreground">The latest launches and industry shifts, distilled by AI.</p>
          </div>
          <Newspaper className="w-12 h-12 text-primary opacity-20 hidden md:block" />
        </header>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
            <span className="text-muted-foreground font-mono animate-pulse">SCANNING REPOSITORY...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {news?.articles.map((article, i) => (
              <Card key={i} className="glass-panel hover:border-primary/40 transition-all group cursor-pointer">
                <CardContent className="p-8 flex flex-col md:flex-row gap-8 items-start">
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary" className="bg-primary/20 text-primary border-0">
                        {article.category}
                      </Badge>
                      <span className="text-xs text-muted-foreground font-mono">{article.timestamp}</span>
                    </div>
                    <h2 className="text-2xl font-bold group-hover:text-primary transition-colors">{article.title}</h2>
                    <p className="text-muted-foreground leading-relaxed">{article.summary}</p>
                  </div>
                  <div className="w-full md:w-auto self-end">
                    <div className="p-3 rounded-full bg-white/5 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
