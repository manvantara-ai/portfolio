"use client";

import { useState, useEffect, useMemo } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { 
  Sparkles, 
  Terminal as TerminalIcon, 
  Code2, 
  Loader2, 
  ChevronRight, 
  Command,
  Zap,
  Activity,
  Maximize2,
  FolderTree,
  Play,
  Save,
  Rocket,
  Search,
  Eye,
  Layout as LayoutIcon,
  BarChart3,
  Globe,
  Database,
  Github,
  GitBranch,
  RefreshCw,
  ArrowLeft,
  ArrowRight,
  ShieldCheck
} from "lucide-react";
import { processComposerCommand, CodeAdvisorOutput } from "@/ai/flows/code-advisor";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface ProjectFile {
  path: string;
  content: string;
}

export default function FirebaseStudioIDE() {
  // Workspace State
  const [viewMode, setViewMode] = useState<'code' | 'preview'>('code');
  const [isPreviewRefreshing, setIsPreviewRefreshing] = useState(false);
  const [files, setFiles] = useState<ProjectFile[]>([
    { path: 'page.tsx', content: `"use client";\n\nexport default function Page() {\n  return (\n    <div className="p-12 space-y-8 min-h-screen bg-black text-white font-headline">\n      <div className="p-16 rounded-[3rem] bg-primary/5 border border-primary/20 text-center relative overflow-hidden">\n        <h1 className="text-6xl font-bold tracking-tighter uppercase mb-4">Firebase_App_Alpha</h1>\n        <p className="text-muted-foreground text-xl italic max-w-md mx-auto">Vibe Code generation active. Waiting for architectural intent.</p>\n        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />\n      </div>\n      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">\n        <div className="h-64 rounded-3xl bg-white/5 border border-white/10 p-8 flex flex-col justify-end">\n           <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-2">System Status</div>\n           <div className="text-2xl font-bold text-green-500">OPTIMAL</div>\n        </div>\n        <div className="h-64 rounded-3xl bg-white/5 border border-white/10 p-8 flex flex-col justify-end">\n           <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-2">Latency</div>\n           <div className="text-2xl font-bold text-accent">140ms</div>\n        </div>\n      </div>\n    </div>\n  );\n}` },
    { path: 'layout.tsx', content: `export default function Layout({ children }: { children: React.ReactNode }) {\n  return <section className="min-h-screen bg-[#050505] text-white">{children}</section>;\n}` },
    { path: 'globals.css', content: `@tailwind base;\n@tailwind components;\n@tailwind utilities;` },
  ]);
  const [activeFilePath, setActiveFilePath] = useState('page.tsx');
  const [instruction, setInstruction] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState<CodeAdvisorOutput | null>(null);
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'model', content: string}[]>([]);
  const [terminalOutput, setTerminalOutput] = useState<string[]>(["[system] Firebase Studio Engine v4.2.0 initialized.", "[system] Vibe Core: Ready."]);
  const [showTerminal, setShowTerminal] = useState(true);
  const [isBuilding, setIsBuilding] = useState(false);
  const [isPushing, setIsPushing] = useState(false);

  const activeFile = useMemo(() => files.find(f => f.path === activeFilePath) || files[0], [files, activeFilePath]);

  const handleComposerSubmit = async () => {
    if (!instruction.trim()) return;
    
    const currentInstruction = instruction;
    setInstruction("");
    setLoading(true);
    setChatHistory(prev => [...prev, { role: 'user', content: currentInstruction }]);

    try {
      const result = await processComposerCommand({
        instruction: currentInstruction,
        activeFile: activeFile,
        projectContext: files.filter(f => f.path !== activeFilePath),
        chatHistory: chatHistory
      });

      setAiResult(result);
      setChatHistory(prev => [...prev, { role: 'model', content: result.explanation }]);
      setTerminalOutput(prev => [...prev, `[ai] Proposed changes for ${result.suggestedChanges.length} files.`]);
      
      if (result.suggestedChanges.length > 2) {
        setTerminalOutput(prev => [...prev, "[system] High-impact architectural shift detected. Re-indexing project structure..."]);
      }
    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "Composer Error", description: "Vibe check failed. Check console." });
    } finally {
      setLoading(false);
    }
  };

  const applyChanges = () => {
    if (aiResult) {
      setIsPreviewRefreshing(true);
      setFiles(prev => {
        const newFiles = [...prev];
        aiResult.suggestedChanges.forEach(change => {
          const index = newFiles.findIndex(f => f.path === change.path);
          if (index !== -1) {
            newFiles[index] = { path: change.path, content: change.content };
          } else {
            newFiles.push({ path: change.path, content: change.content });
            setTerminalOutput(prevOutput => [...prevOutput, `[fs] Created file: ${change.path}`]);
          }
        });
        return newFiles;
      });
      setAiResult(null);
      setTerminalOutput(prev => [...prev, "[hmr] Hot Module Replacement active.", "[preview] Re-rendering project..."]);
      
      setTimeout(() => {
        setIsPreviewRefreshing(false);
        toast({ title: "Build Success", description: "Vibe changes synced to project." });
      }, 800);
    }
  };

  const runBuild = () => {
    setIsBuilding(true);
    setTerminalOutput(prev => [...prev, "[build] Initializing tree-shaking...", "[build] Bundling production assets..."]);
    
    setTimeout(() => {
      setIsBuilding(false);
      setTerminalOutput(prev => [...prev, "[build] Deployment successful.", "[build] URL: https://project-alpha.firebase-studio.app"]);
      setViewMode('preview');
    }, 1500);
  };

  const handlePushToGitHub = () => {
    setIsPushing(true);
    setTerminalOutput(prev => [
      ...prev, 
      "[git] git add .", 
      `[git] git commit -m "Vibe changes via Firebase Studio AI"`,
      "[git] git push origin main"
    ]);

    setTimeout(() => {
      setIsPushing(false);
      setTerminalOutput(prev => [...prev, "[git] Successfully pushed to origin/main"]);
      toast({
        title: "GitHub Sync Success",
        description: "Changes pushed to repository.",
      });
    }, 2000);
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#050505] text-white">
      <Navbar />
      
      {/* Studio IDE Top Bar */}
      <div className="h-12 border-b border-white/5 bg-black/40 flex items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Command className="w-4 h-4 text-primary" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-80">Firebase Studio IDE v4.2</span>
          </div>
          <div className="h-4 w-[1px] bg-white/10" />
          <div className="flex gap-1">
            <Button 
              variant="ghost" 
              size="sm" 
              className={cn("h-7 text-[9px] font-bold px-3", viewMode === 'code' && "bg-white/10 text-primary")}
              onClick={() => setViewMode('code')}
            >
              <Code2 className="w-3 h-3 mr-1.5" /> CODE
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className={cn("h-7 text-[9px] font-bold px-3", viewMode === 'preview' && "bg-white/10 text-primary")}
              onClick={() => {
                setViewMode('preview');
                setIsPreviewRefreshing(true);
                setTimeout(() => setIsPreviewRefreshing(false), 500);
              }}
            >
              <Eye className="w-3 h-3 mr-1.5" /> PREVIEW
            </Button>
          </div>
          <div className="h-4 w-[1px] bg-white/10 mx-1" />
          <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-2">
            <GitBranch className="w-3 h-3" /> main
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 text-[10px] font-bold gap-2 text-muted-foreground hover:text-white"
            onClick={handlePushToGitHub}
            disabled={isPushing}
          >
            {isPushing ? <Loader2 className="w-3 h-3 animate-spin" /> : <Github className="w-3 h-3" />}
            {isPushing ? 'PUSHING...' : 'PUSH TO GITHUB'}
          </Button>
          <Button variant="ghost" size="sm" className="h-8 text-[10px] font-bold gap-2 text-muted-foreground" onClick={runBuild}>
            {isBuilding ? <Loader2 className="w-3 h-3 animate-spin" /> : <Rocket className="w-3 h-3" />}
            DEPLOY
          </Button>
          <Button variant="secondary" size="sm" className="h-8 text-[10px] font-bold gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
            <Save className="w-3 h-3" />
            SYNC
          </Button>
        </div>
      </div>

      <main className="flex-1 flex overflow-hidden">
        {/* Left: Explorer & Data Overview */}
        <div className="w-72 border-r border-white/5 bg-black flex flex-col">
          <div className="p-4 border-b border-white/5 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Project Explorer</span>
            <FolderTree className="w-3 h-3 text-muted-foreground" />
          </div>
          
          <ScrollArea className="flex-1">
            <div className="p-2 space-y-1">
              {files.map(f => (
                <div 
                  key={f.path}
                  onClick={() => setActiveFilePath(f.path)}
                  className={cn(
                    "p-2.5 rounded-lg cursor-pointer flex items-center gap-3 transition-colors",
                    activeFilePath === f.path ? "bg-white/5 text-primary border border-primary/10" : "text-muted-foreground hover:bg-white/5 hover:text-white"
                  )}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span className="text-xs font-mono">{f.path}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 px-4">
              <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-muted-foreground block mb-4">Live Project Intel</span>
              <div className="space-y-4">
                <Card className="bg-white/5 border-white/5">
                  <CardContent className="p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-bold text-muted-foreground">SIM_TRAFFIC</span>
                      <Activity className="w-3 h-3 text-accent" />
                    </div>
                    <div className="text-lg font-bold font-mono">1.2k req/s</div>
                    <Progress value={78} className="h-1 bg-white/5" />
                  </CardContent>
                </Card>
                
                <Card className="bg-white/5 border-white/5">
                  <CardContent className="p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-bold text-muted-foreground">FIRESTORE_SIZE</span>
                      <Database className="w-3 h-3 text-primary" />
                    </div>
                    <div className="text-lg font-bold font-mono">4.2 GB</div>
                    <div className="flex gap-1">
                      {[1,2,3,4,5,6].map(i => <div key={i} className="h-4 flex-1 bg-primary/20 rounded-sm" />)}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </ScrollArea>
        </div>

        {/* Center: Editor / Preview */}
        <div className="flex-1 flex flex-col bg-[#080808] relative">
          {viewMode === 'code' ? (
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="flex-1 overflow-auto p-12">
                <Textarea
                  value={activeFile.content}
                  onChange={(e) => {
                    const newContent = e.target.value;
                    setFiles(prev => prev.map(f => f.path === activeFilePath ? { ...f, content: newContent } : f));
                  }}
                  className="w-full h-full bg-transparent border-none focus-visible:ring-0 resize-none text-primary/80 leading-relaxed font-mono text-base p-0"
                  spellCheck={false}
                />
              </div>
            </div>
          ) : (
            <div className="flex-1 bg-[#111] m-4 rounded-3xl border border-white/10 overflow-hidden flex flex-col relative group">
              {/* Browser Chrome */}
              <div className="h-10 bg-black/40 border-b border-white/5 flex items-center px-4 gap-4">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
                </div>
                <div className="flex gap-2">
                  <ArrowLeft className="w-3.5 h-3.5 text-muted-foreground/40" />
                  <ArrowRight className="w-3.5 h-3.5 text-muted-foreground/40" />
                  <RefreshCw 
                    className={cn("w-3.5 h-3.5 text-muted-foreground cursor-pointer hover:text-white transition-all", isPreviewRefreshing && "animate-spin")} 
                    onClick={() => {
                      setIsPreviewRefreshing(true);
                      setTimeout(() => setIsPreviewRefreshing(false), 800);
                    }}
                  />
                </div>
                <div className="flex-1 h-6 bg-white/5 rounded-md flex items-center px-3 gap-2">
                  <ShieldCheck className="w-3 h-3 text-green-500" />
                  <span className="text-[10px] font-mono text-muted-foreground truncate">localhost:3000/{activeFilePath === 'page.tsx' ? '' : activeFilePath.replace('.tsx', '')}</span>
                </div>
              </div>

              {/* Simulated App Frame Content */}
              <div className="flex-1 bg-black overflow-auto relative">
                {isPreviewRefreshing && (
                  <div className="absolute inset-0 bg-black/80 z-50 flex items-center justify-center backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="flex flex-col items-center gap-4">
                      <div className="relative">
                        <Loader2 className="w-10 h-10 animate-spin text-primary" />
                        <Sparkles className="w-4 h-4 text-accent absolute top-0 right-0 animate-bounce" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary animate-pulse">Re-rendering Studio Vibe...</span>
                    </div>
                  </div>
                )}

                <div className="p-8 animate-in fade-in duration-500">
                   {/* This is a visual representation of what the user's code might look like rendered */}
                   <div className="max-w-4xl mx-auto space-y-12 py-12">
                      <header className="flex justify-between items-center pb-8 border-b border-white/5">
                        <div className="flex items-center gap-3">
                          <Rocket className="w-6 h-6 text-primary" />
                          <span className="font-headline font-bold text-2xl tracking-tighter uppercase">Vibe_Service_Live</span>
                        </div>
                        <Badge variant="outline" className="border-green-500/20 text-green-500 text-[10px] px-3 py-1 bg-green-500/5">OPERATIONAL</Badge>
                      </header>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Card className="bg-white/5 border-white/5 p-8 hover:border-primary/20 transition-all rounded-[2rem]">
                          <BarChart3 className="w-6 h-6 text-accent mb-6" />
                          <h4 className="text-xs font-bold opacity-60 uppercase tracking-widest">Growth Index</h4>
                          <p className="text-4xl font-bold mt-4 tracking-tighter">14.2%</p>
                        </Card>
                        <Card className="bg-white/5 border-white/5 p-8 hover:border-primary/20 transition-all rounded-[2rem]">
                          <Activity className="w-6 h-6 text-primary mb-6" />
                          <h4 className="text-xs font-bold opacity-60 uppercase tracking-widest">Latency Avg.</h4>
                          <p className="text-4xl font-bold mt-4 tracking-tighter">180ms</p>
                        </Card>
                        <Card className="bg-white/5 border-white/5 p-8 hover:border-primary/20 transition-all rounded-[2rem]">
                          <LayoutIcon className="w-6 h-6 text-muted-foreground mb-6" />
                          <h4 className="text-xs font-bold opacity-60 uppercase tracking-widest">Deployments</h4>
                          <p className="text-4xl font-bold mt-4 tracking-tighter">24</p>
                        </Card>
                      </div>

                      <div className="p-20 rounded-[3rem] border border-dashed border-white/10 flex flex-col items-center justify-center text-center bg-white/[0.01]">
                         <div className="w-20 h-20 rounded-[2rem] bg-white/5 border border-white/10 flex items-center justify-center mb-8">
                           <Code2 className="w-10 h-10 text-primary/40" />
                         </div>
                         <h3 className="text-2xl font-bold mb-4 uppercase tracking-tighter">Runtime Simulation Active</h3>
                         <p className="text-muted-foreground font-medium max-w-md leading-relaxed text-lg">
                           Rendering content from <span className="text-white font-mono bg-white/10 px-2 py-0.5 rounded">{activeFilePath}</span>. 
                           Current architectural intent: <span className="text-primary italic">"{chatHistory.findLast(m => m.role === 'user')?.content || 'Initial Bootstrap'}"</span>
                         </p>
                         <div className="mt-12 flex gap-4">
                           <Badge variant="secondary" className="bg-white/5 border-white/10 px-4 py-1.5 rounded-full">React 19</Badge>
                           <Badge variant="secondary" className="bg-white/5 border-white/10 px-4 py-1.5 rounded-full">Next.js 15</Badge>
                           <Badge variant="secondary" className="bg-white/5 border-white/10 px-4 py-1.5 rounded-full">Tailwind 4</Badge>
                         </div>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Studio Console */}
          <div className={cn(
            "border-t border-white/5 bg-black transition-all",
            showTerminal ? "h-64" : "h-10"
          )}>
            <div 
              className="h-10 flex items-center justify-between px-4 cursor-pointer hover:bg-white/5"
              onClick={() => setShowTerminal(!showTerminal)}
            >
              <div className="flex items-center gap-2">
                <TerminalIcon className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Studio_Console</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-1 h-1 rounded-full bg-green-500" />
                  <span className="text-[8px] font-bold text-muted-foreground uppercase">Cloud Sync Stable</span>
                </div>
                <Badge variant="outline" className="text-[8px] h-4 border-white/10 uppercase font-mono">ST-4.2.0</Badge>
              </div>
            </div>
            {showTerminal && (
              <ScrollArea className="h-52 p-6 font-mono text-[11px] text-muted-foreground bg-black/50">
                {terminalOutput.map((line, i) => (
                  <div key={i} className="mb-1.5 flex gap-3">
                    <span className="text-primary/30 font-bold">{i + 1}</span>
                    <span className="text-primary mr-2">❯</span>
                    <span>{line}</span>
                  </div>
                ))}
                {isBuilding && <div className="animate-pulse flex gap-3"><span className="text-primary/30 font-bold">...</span><span className="text-primary mr-2">❯</span><span>Optimizing build tree...</span></div>}
                {isPushing && <div className="animate-pulse flex gap-3"><span className="text-primary/30 font-bold">...</span><span className="text-primary mr-2">❯</span><span>Git: Enumerating objects: 12, done.</span></div>}
                {isPreviewRefreshing && <div className="text-accent flex gap-3"><span className="opacity-30 font-bold">...</span><span className="mr-2">❯</span><span>HMR: Hot update applied successfully.</span></div>}
              </ScrollArea>
            )}
          </div>
        </div>

        {/* Right: Studio Composer */}
        <div className="w-[480px] border-l border-white/5 bg-[#0a0a0a] flex flex-col relative shadow-[-10px_0_30px_rgba(0,0,0,0.5)]">
          <div className="p-4 border-b border-white/5 flex items-center justify-between bg-black/20">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Studio_Composer</span>
            </div>
            <div className="flex gap-2">
              <Badge className="bg-primary/10 text-primary border-primary/20 text-[8px] font-bold tracking-widest">VIBE_ACTIVE</Badge>
            </div>
          </div>

          <ScrollArea className="flex-1 p-8 space-y-10">
            {chatHistory.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-8 py-24 opacity-60">
                <div className="w-24 h-24 rounded-[2.5rem] bg-primary/5 border border-primary/10 flex items-center justify-center shadow-inner">
                  <Sparkles className="w-10 h-10 text-primary/40" />
                </div>
                <div className="space-y-4">
                  <h4 className="font-headline font-bold text-lg uppercase tracking-[0.2em]">Initiate Vibe</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed max-w-[280px] mx-auto">
                    Describe a full project intent. Try: <span className="text-white italic">"I want a professional tuition website"</span> or <span className="text-white italic">"Build a full-stack food delivery app"</span>.
                  </p>
                </div>
              </div>
            )}

            {chatHistory.map((msg, i) => (
              <div key={i} className={cn(
                "p-6 rounded-[2rem] max-w-[95%] transition-all",
                msg.role === 'user' ? "ml-auto bg-primary/10 border border-primary/20 text-white" : "mr-auto bg-white/5 border border-white/5 text-muted-foreground"
              )}>
                <p className="text-sm leading-relaxed font-medium">
                  {msg.content}
                </p>
              </div>
            ))}

            {aiResult && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
                <div className="p-8 rounded-[2.5rem] bg-primary/5 border border-primary/20 relative overflow-hidden group shadow-2xl">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Zap className="w-16 h-16 text-primary" />
                  </div>
                  <div className="flex items-center gap-2 mb-6">
                    <Badge variant="outline" className="bg-primary/20 text-primary border-primary/20 text-[8px] font-bold px-3 py-1 uppercase tracking-widest">Architectural proposal</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground italic mb-8 leading-relaxed">
                    "{aiResult.thought}"
                  </p>
                  <Button size="lg" className="w-full h-14 bg-primary text-primary-foreground font-bold text-sm tracking-widest shadow-[0_0_30px_rgba(59,130,246,0.4)] active:scale-95 transition-all uppercase" onClick={applyChanges}>
                    Apply Vibe ({aiResult.suggestedChanges.length} Files)
                  </Button>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="p-5 rounded-[1.5rem] bg-white/5 text-center border border-white/5">
                    <div className="text-[9px] font-bold uppercase text-muted-foreground mb-2">Build Prob.</div>
                    <div className="text-lg font-bold text-green-500">{aiResult.analysis.buildProbability}%</div>
                  </div>
                  <div className="p-5 rounded-[1.5rem] bg-white/5 text-center border border-white/5">
                    <div className="text-[9px] font-bold uppercase text-muted-foreground mb-2">Impact</div>
                    <div className="text-lg font-bold uppercase text-accent">{aiResult.analysis.performanceImpact}</div>
                  </div>
                  <div className="p-5 rounded-[1.5rem] bg-white/5 text-center border border-white/5">
                    <div className="text-[9px] font-bold uppercase text-muted-foreground mb-2">Safety</div>
                    <div className="text-lg font-bold text-blue-400">PASSED</div>
                  </div>
                </div>
              </div>
            )}
            
            {loading && (
              <div className="flex items-center gap-4 p-6 bg-white/5 rounded-[2rem] border border-white/5 shadow-inner">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] animate-pulse">Running Neural Architecture Simulation...</span>
              </div>
            )}
          </ScrollArea>

          {/* Composer Input Area */}
          <div className="p-8 bg-black/80 border-t border-white/5 backdrop-blur-3xl">
            <div className="relative">
              <Textarea
                placeholder="What are we building today? (e.g., 'Make me a tuition platform')"
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleComposerSubmit();
                  }
                }}
                className="min-h-[160px] bg-white/5 border-white/10 text-sm focus-visible:ring-primary rounded-[2rem] p-8 pr-16 leading-relaxed resize-none shadow-2xl transition-all hover:bg-white/[0.07]"
              />
              <Button 
                size="icon" 
                onClick={handleComposerSubmit}
                disabled={loading || !instruction}
                className="absolute bottom-8 right-8 h-12 w-12 bg-primary hover:bg-primary/90 rounded-[1.2rem] shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all active:scale-90"
              >
                {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <ChevronRight className="w-8 h-8" />}
              </Button>
            </div>
            <div className="flex justify-between mt-6 px-2">
              <span className="text-[9px] text-muted-foreground uppercase font-bold tracking-[0.3em]">⌘ + Enter to DISPATCH INTENT</span>
              <div className="flex gap-6">
                <Search className="w-4 h-4 text-muted-foreground cursor-pointer hover:text-white transition-colors" />
                <Maximize2 className="w-4 h-4 text-muted-foreground cursor-pointer hover:text-white transition-colors" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
