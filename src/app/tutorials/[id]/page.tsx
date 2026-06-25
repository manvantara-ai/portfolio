
'use client';

import { useState, use } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Play, Sparkles, Terminal, Code, MessageSquare, BookOpen, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { explainCode, CodeAdvisorOutput } from "@/ai/flows/code-advisor";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function TutorialPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [codeSnippet, setCodeSnippet] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState<CodeAdvisorOutput | null>(null);

  const handleExplain = async () => {
    if (!codeSnippet.trim()) return;
    setLoading(true);
    try {
      const result = await explainCode({ code: codeSnippet });
      setAiResult(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const thumbnail = PlaceHolderImages[1].imageUrl;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Video Section */}
          <div className="lg:col-span-8 space-y-6">
            <div className="aspect-video bg-black rounded-3xl overflow-hidden relative group border border-white/5 shadow-2xl">
              <Image src={thumbnail} alt="Video Placeholder" fill className="object-cover opacity-60" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Button size="icon" className="w-24 h-24 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-2xl transition-transform hover:scale-110">
                  <Play className="w-10 h-10 fill-current" />
                </Button>
              </div>
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                 <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-lg text-sm font-mono border border-white/10">
                    12:45 / 45:00
                 </div>
              </div>
            </div>

            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-headline font-bold uppercase tracking-tight mb-2">Build a Real-time AI Dashboard with Next.js 15</h1>
                <div className="flex items-center gap-4 text-muted-foreground text-sm">
                  <span className="flex items-center gap-1"><User className="w-4 h-4" /> Sarah Dev</span>
                  <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" /> Intermediate</span>
                  <Badge variant="outline" className="border-primary/20 text-primary bg-primary/5">React</Badge>
                </div>
              </div>
              <Button variant="outline" className="rounded-xl border-white/10">SHARE LESSON</Button>
            </div>

            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="bg-white/5 border border-white/10 p-1 rounded-xl h-12 w-full justify-start">
                <TabsTrigger value="overview" className="px-6 font-bold rounded-lg data-[state=active]:bg-primary">OVERVIEW</TabsTrigger>
                <TabsTrigger value="resources" className="px-6 font-bold rounded-lg data-[state=active]:bg-primary">RESOURCES</TabsTrigger>
                <TabsTrigger value="transcript" className="px-6 font-bold rounded-lg data-[state=active]:bg-primary">TRANSCRIPT</TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="mt-6">
                <Card className="glass-panel border-white/5 rounded-2xl">
                  <CardContent className="p-8 space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      In this comprehensive session, we explore the integration of Gemini 2.0 with the Next.js App Router. 
                      Learn how to handle server-sent events for real-time streaming and manage complex UI states using 
                      Zustand and ShadCN UI.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                       <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                          <div className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Duration</div>
                          <div className="font-bold">45 Mins</div>
                       </div>
                       <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                          <div className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Prerequisites</div>
                          <div className="font-bold">React Basics</div>
                       </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* AI Advisor Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <Card className="glass-panel border-primary/20 rounded-[2rem] bg-primary/5 sticky top-24">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-headline flex items-center gap-2">
                  <Sparkles className="text-primary w-5 h-5" />
                  AI CODE ADVISOR
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Paste Snippet to Explain</label>
                  <Textarea 
                    placeholder="const [data, setData] = useState(null)..."
                    value={codeSnippet}
                    onChange={(e) => setCodeSnippet(e.target.value)}
                    className="bg-black/40 border-white/10 font-mono text-xs min-h-[150px] rounded-xl focus:ring-primary"
                  />
                  <Button 
                    onClick={handleExplain} 
                    disabled={loading || !codeSnippet}
                    className="w-full h-12 rounded-xl font-bold bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    {loading ? <Loader2 className="animate-spin" /> : "ANALYZE CODE"}
                  </Button>
                </div>

                {aiResult && (
                  <div className="space-y-6 pt-6 border-t border-white/10 animate-in fade-in slide-in-from-bottom-4">
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-accent flex items-center gap-2">
                        <CheckCircle2 className="w-3 h-3" /> Explanation
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed italic">
                        {aiResult.explanation}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                       <div className="p-3 rounded-lg bg-black/20 border border-white/5 text-[10px]">
                          <div className="text-muted-foreground font-bold uppercase mb-1">Time Complexity</div>
                          <div className="text-white font-mono">{aiResult.complexity.time}</div>
                       </div>
                       <div className="p-3 rounded-lg bg-black/20 border border-white/5 text-[10px]">
                          <div className="text-muted-foreground font-bold uppercase mb-1">Space Complexity</div>
                          <div className="text-white font-mono">{aiResult.complexity.space}</div>
                       </div>
                    </div>

                    <div className="space-y-2">
                       <h4 className="text-xs font-bold uppercase tracking-widest text-primary">Best Practices</h4>
                       <ul className="space-y-2">
                          {aiResult.bestPractices.map((bp, i) => (
                            <li key={i} className="text-xs text-muted-foreground flex gap-2">
                               <span className="text-primary">•</span> {bp}
                            </li>
                          ))}
                       </ul>
                    </div>
                  </div>
                )}

                {!aiResult && !loading && (
                   <div className="py-12 text-center text-muted-foreground">
                      <Terminal className="w-8 h-8 mx-auto mb-4 opacity-20" />
                      <p className="text-sm italic">Analyze snippets from the video to get deep technical insights.</p>
                   </div>
                )}
              </CardContent>
            </Card>

            <div className="p-6 rounded-3xl bg-accent/5 border border-accent/20">
               <h4 className="font-bold text-accent text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
                 <AlertCircle className="w-3 h-3" /> Mentor Tip
               </h4>
               <p className="text-xs text-muted-foreground leading-relaxed">
                 Don't forget to check the <strong>Resources</strong> tab for the full repository link and setup guide.
               </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
