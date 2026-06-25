
'use client';

import { useState, use, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Play, 
  Sparkles, 
  Terminal, 
  Code2, 
  MessageSquare, 
  Loader2, 
  ChevronRight, 
  Command,
  Zap,
  ShieldCheck,
  Activity,
  Copy,
  Check,
  Maximize2
} from "lucide-react";
import { processComposerCommand, CodeAdvisorOutput } from "@/ai/flows/code-advisor";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function TutorialWorkspace({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [editorCode, setEditorCode] = useState(`// Welcome to DevStream Workspace\n// Code from the video will appear here\n\nfunction main() {\n  console.log("Hello DevStream");\n}`);
  const [instruction, setInstruction] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState<CodeAdvisorOutput | null>(null);
  const [copied, setCopied] = useState(false);

  const handleComposerSubmit = async () => {
    if (!instruction.trim()) return;
    setLoading(true);
    try {
      const result = await processComposerCommand({ 
        code: editorCode, 
        instruction: instruction 
      });
      setAiResult(result);
      // We don't automatically update editorCode to let user review
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setInstruction("");
    }
  };

  const applyChanges = () => {
    if (aiResult) {
      setEditorCode(aiResult.suggestedCode);
      setAiResult(null);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(editorCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const thumbnail = PlaceHolderImages[1].imageUrl;

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#0a0a0a]">
      <Navbar />
      
      <main className="flex-1 flex overflow-hidden">
        {/* Left: Video Pane */}
        <div className="w-[40%] flex flex-col border-r border-white/5 bg-black">
          <div className="aspect-video relative group">
            <Image src={thumbnail} alt="Tutorial Video" fill className="object-cover opacity-50" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-2xl group-hover:scale-110 transition-transform">
                <Play className="fill-current" />
              </div>
            </div>
            <div className="absolute bottom-4 left-4 right-4 h-1 bg-white/10 rounded-full overflow-hidden">
              <div className="w-1/3 h-full bg-primary" />
            </div>
          </div>
          
          <ScrollArea className="flex-1 p-6">
            <div className="space-y-6">
              <div>
                <Badge className="bg-primary/10 text-primary border-primary/20 mb-2">SESSION 04</Badge>
                <h1 className="text-2xl font-headline font-bold text-white uppercase tracking-tight">Advanced Streaming with Genkit</h1>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  In this module, we implement a real-time AI Composer using Genkit's 1.x API and Next.js Server Actions.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Resources</h3>
                <div className="grid gap-2">
                  <Button variant="outline" size="sm" className="justify-start border-white/5 bg-white/5">
                    <Code2 className="mr-2 w-4 h-4" /> Boilerplate Repository
                  </Button>
                  <Button variant="outline" size="sm" className="justify-start border-white/5 bg-white/5">
                    <Terminal className="mr-2 w-4 h-4" /> Environment Setup
                  </Button>
                </div>
              </div>
            </div>
          </ScrollArea>
        </div>

        {/* Center: IDE Editor Pane */}
        <div className="flex-1 flex flex-col bg-[#0d0d0d]">
          <div className="h-10 border-b border-white/5 flex items-center px-4 justify-between bg-black/40">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <Code2 className="w-3 h-3" />
                <span>page.tsx</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" onClick={copyToClipboard}>
                {copied ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                <Maximize2 className="w-3 h-3" />
              </Button>
            </div>
          </div>
          
          <div className="flex-1 relative font-mono text-sm p-6 overflow-auto">
            <Textarea
              value={editorCode}
              onChange={(e) => setEditorCode(e.target.value)}
              className="absolute inset-0 w-full h-full bg-transparent border-none focus-visible:ring-0 resize-none p-6 text-blue-100/90 leading-relaxed font-mono"
              spellCheck={false}
            />
          </div>
        </div>

        {/* Right: AI Composer Pane */}
        <div className="w-[350px] flex flex-col border-l border-white/5 bg-[#0f0f0f]">
          <div className="h-10 border-b border-white/5 flex items-center px-4 bg-black/40">
            <Sparkles className="w-4 h-4 text-primary mr-2" />
            <span className="text-xs font-bold uppercase tracking-widest text-white">AI Composer</span>
          </div>

          <ScrollArea className="flex-1 p-4">
            <div className="space-y-6">
              {aiResult ? (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                    <h4 className="text-[10px] font-bold text-primary uppercase mb-2">Suggested Changes</h4>
                    <p className="text-xs text-muted-foreground italic mb-4">
                      {aiResult.explanation}
                    </p>
                    <Button size="sm" className="w-full bg-primary text-white font-bold" onClick={applyChanges}>
                      APPLY CHANGES
                    </Button>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-[10px] font-bold text-muted-foreground uppercase">Analysis</h4>
                    <div className="grid gap-2">
                      <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-center gap-3">
                        <Zap className="w-4 h-4 text-yellow-500" />
                        <div className="text-[10px] leading-tight">
                          <div className="font-bold text-white uppercase">Performance</div>
                          <div className="text-muted-foreground">{aiResult.analysis.performance}</div>
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-center gap-3">
                        <ShieldCheck className="w-4 h-4 text-green-500" />
                        <div className="text-[10px] leading-tight">
                          <div className="font-bold text-white uppercase">Security</div>
                          <div className="text-muted-foreground">{aiResult.analysis.security}</div>
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-center gap-3">
                        <Activity className="w-4 h-4 text-blue-500" />
                        <div className="text-[10px] leading-tight">
                          <div className="font-bold text-white uppercase">Complexity</div>
                          <div className="text-muted-foreground">{aiResult.analysis.complexity}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <Button variant="ghost" size="sm" className="w-full text-muted-foreground" onClick={() => setAiResult(null)}>
                    CLEAR SESSION
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 opacity-30">
                  <Command className="w-10 h-10" />
                  <p className="text-xs uppercase font-bold tracking-[0.2em]">Ready for input</p>
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="p-4 bg-black/40 border-t border-white/5">
            <div className="relative">
              <Textarea
                placeholder="Ask AI to refactor, explain, or generate..."
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleComposerSubmit();
                  }
                }}
                className="min-h-[100px] bg-white/5 border-white/10 text-xs focus-visible:ring-primary rounded-xl p-4 pr-12"
              />
              <Button 
                size="icon" 
                onClick={handleComposerSubmit}
                disabled={loading || !instruction}
                className="absolute bottom-3 right-3 h-8 w-8 bg-primary hover:bg-primary/90"
              >
                {loading ? <Loader2 className="animate-spin w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </Button>
            </div>
            <p className="text-[10px] text-muted-foreground mt-3 text-center">
              Press <kbd className="bg-white/10 px-1 rounded">Enter</kbd> to send to AI
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
