'use client';

import { useState, use, useEffect, useMemo } from "react";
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

export default function VibeWorkspace({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  
  // Workspace State
  const [viewMode, setViewMode] = useState<'code' | 'preview'>('code');
  const [isPreviewRefreshing, setIsPreviewRefreshing] = useState(false);
  const [files, setFiles] = useState<ProjectFile[]>([
    { path: 'page.tsx', content: `"use client";\n\nexport default function Page() {\n  return (\n    <div className="p-8 space-y-6">\n      <div className="p-12 rounded-3xl bg-primary/10 border border-primary/20 text-center">\n        <h1 className="text-5xl font-bold tracking-tighter">Vibe_App_v1</h1>\n        <p className="mt-4 text-muted-foreground text-xl italic">Live Preview Active</p>\n      </div>\n      <div className="grid grid-cols-2 gap-4">\n        <div className="h-32 rounded-2xl bg-white/5 border border-white/10" />\n        <div className="h-32 rounded-2xl bg-white/5 border border-white/10" />\n      </div>\n    </div>\n  );\n}` },
    { path: 'layout.tsx', content: `export default function Layout({ children }: { children: React.ReactNode }) {\n  return <section className="min-h-screen bg-[#050505] text-white">{children}</section>;\n}` },
    { path: 'globals.css', content: `@tailwind base;\n@tailwind components;\n@tailwind utilities;` },
  ]);
  const [activeFilePath, setActiveFilePath] = useState('page.tsx');
  const [instruction, setInstruction] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState<CodeAdvisorOutput | null>(null);
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'model', content: string}[]>([]);
  const [terminalOutput, setTerminalOutput] = useState<string[]>(["[system] Vibe Engine initialized.", "[system] Environment: Production Simulation."]);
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
      
      if (result.suggestedChanges.length > 3) {
        setTerminalOutput(prev => [...prev, "[system] Complex architectural shift detected. Scaffolding new environment..."]);
      }
    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "Composer Error", description: "Vibe check failed." });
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
            // New file creation
            newFiles.push({ path: change.path, content: change.content });
            setTerminalOutput(prevOutput => [...prevOutput, `[fs] Created new file: ${change.path}`]);
          }
        });
        return newFiles;
      });
      setAiResult(null);
      setTerminalOutput(prev => [...prev, "[system] Hot Module Replacement active.", "[system] Refreshing Live Preview..."]);
      
      // Simulate HMR delay
      setTimeout(() => {
        setIsPreviewRefreshing(false);
        toast({ title: "Build Success", description: "Vibe changes synced." });
      }, 800);
    }
  };

  const runBuild = () => {
    setIsBuilding(true);
    setTerminalOutput(prev => [...prev, "[build] Initializing tree-shaking...", "[build] Bundling assets..."]);
    
    setTimeout(() => {
      setIsBuilding(false);
      setTerminalOutput(prev => [...prev, "[build] Deployment successful."]);
      setViewMode('preview');
    }, 1500);
  };

  const handlePushToGitHub = () => {
    setIsPushing(true);
    setTerminalOutput(prev => [
      ...prev, 
      "[git] git add .", 
      `[git] git commit -m "Vibe changes applied via DevStream AI"`,
      "[git] git push origin main"
    ]);

    setTimeout(() => {
      setIsPushing(false);
      setTerminalOutput(prev => [...prev, "[git] Successfully pushed to origin/main"]);
      toast({
        title: "GitHub Sync Success",
        description: "Changes have been successfully pushed to your repository.",
      });
    }, 2000);
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#050505] text-white">
      <Navbar />
      
      {/* IDE Top Bar */}
      <div className="h-12 border-b border-white/5 bg-black/40 flex items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Command className="w-4 h-4 text-primary" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-80">DevStream Workspace v2.0</span>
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
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Explorer</span>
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
                    activeFilePath === f.path ? "bg-white/5 text-primary" : "text-muted-foreground hover:bg-white/5 hover:text-white"
                  )}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span className="text-xs font-mono">{f.path}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 px-4">
              <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-muted-foreground block mb-4">Real Data Overview</span>
              <div className="space-y-4">
                <Card className="bg-white/5 border-white/5">
                  <CardContent className="p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-bold text-muted-foreground">TRAFFIC</span>
                      <Activity className="w-3 h-3 text-accent" />
                    </div>
                    <div className="text-lg font-bold font-mono">1.2k req/s</div>
                    <Progress value={78} className="h-1 bg-white/5" />
                  </CardContent>
                </Card>
                
                <Card className="bg-white/5 border-white/5">
                  <CardContent className="p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-bold text-muted-foreground">DATABASE</span>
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
          
          <div className="p-4 border-t border-white/5 bg-white/[0.02]">
            <div className="aspect-video rounded-xl bg-black border border-white/5 flex items-center justify-center group cursor-pointer relative overflow-hidden">
               <Play className="w-8 h-8 fill-primary text-primary opacity-40 group-hover:opacity-100 transition-opacity" />
               <div className="absolute top-2 left-2 flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-[8px] font-bold text-red-500 uppercase tracking-widest">Live Stream</span>
               </div>
            </div>
          </div>
        </div>

        {/* Center: Editor / Preview */}
        <div className="flex-1 flex flex-col bg-[#080808] relative">
          {viewMode === 'code' ? (
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="flex-1 overflow-auto p-10">
                <Textarea
                  value={activeFile.content}
                  onChange={(e) => {
                    const newContent = e.target.value;
                    setFiles(prev => prev.map(f => f.path === activeFilePath ? { ...f, content: newContent } : f));
                  }}
                  className="w-full h-full bg-transparent border-none focus-visible:ring-0 resize-none text-blue-100/80 leading-relaxed font-mono text-base p-0"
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
              <div className="flex-1 bg-background overflow-auto relative">
                {isPreviewRefreshing && (
                  <div className="absolute inset-0 bg-black/80 z-50 flex items-center justify-center backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="flex flex-col items-center gap-4">
                      <div className="relative">
                        <Loader2 className="w-10 h-10 animate-spin text-primary" />
                        <Sparkles className="w-4 h-4 text-accent absolute top-0 right-0 animate-bounce" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary animate-pulse">Syncing Vibe...</span>
                    </div>
                  </div>
                )}

                <div className="p-8 animate-in fade-in duration-500">
                   <div className="max-w-4xl mx-auto space-y-8">
                      <header className="flex justify-between items-center pb-6 border-b border-white/5">
                        <div className="flex items-center gap-2">
                          <Globe className="w-5 h-5 text-primary" />
                          <span className="font-bold tracking-tighter uppercase">Vibe_Service_Live</span>
                        </div>
                        <Badge variant="outline" className="border-green-500/20 text-green-500 text-[10px]">OPERATIONAL</Badge>
                      </header>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Card className="bg-white/5 border-white/5 p-6 hover:border-primary/20 transition-colors">
                          <BarChart3 className="w-5 h-5 text-accent mb-4" />
                          <h4 className="text-sm font-bold opacity-60">Conversion Rate</h4>
                          <p className="text-3xl font-bold mt-2 tracking-tighter">14.2%</p>
                        </Card>
                        <Card className="bg-white/5 border-white/5 p-6 hover:border-primary/20 transition-colors">
                          <Activity className="w-5 h-5 text-primary mb-4" />
                          <h4 className="text-sm font-bold opacity-60">Avg. Response</h4>
                          <p className="text-3xl font-bold mt-2 tracking-tighter">180ms</p>
                        </Card>
                        <Card className="bg-white/5 border-white/5 p-6 hover:border-primary/20 transition-colors">
                          <LayoutIcon className="w-5 h-5 text-muted-foreground mb-4" />
                          <h4 className="text-sm font-bold opacity-60">Active Nodes</h4>
                          <p className="text-3xl font-bold mt-2 tracking-tighter">24</p>
                        </Card>
                      </div>

                      <div className="p-12 md:p-20 rounded-3xl border border-dashed border-white/10 flex flex-col items-center justify-center text-center bg-white/[0.01]">
                         <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                           <Code2 className="w-8 h-8 text-primary/40" />
                         </div>
                         <h3 className="text-xl font-bold mb-2">Simulated Runtime Active</h3>
                         <p className="text-muted-foreground font-medium max-w-md leading-relaxed">
                           Rendering content from <span className="text-white font-mono bg-white/10 px-1.5 py-0.5 rounded">{activeFilePath}</span>. 
                           Current intent: <span className="text-primary italic">"{chatHistory.findLast(m => m.role === 'user')?.content || 'Initial Vibe'}"</span>
                         </p>
                         <div className="mt-8 flex gap-3">
                           <Badge variant="secondary" className="bg-white/5 border-white/10">React 19</Badge>
                           <Badge variant="secondary" className="bg-white/5 border-white/10">Next.js 15</Badge>
                           <Badge variant="secondary" className="bg-white/5 border-white/10">Tailwind 4</Badge>
                         </div>
                      </div>
                   </div>
                </div>
              </div>
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="secondary" size="sm" className="h-8 text-[10px] font-bold shadow-2xl">
                  OPEN IN NEW TAB
                </Button>
              </div>
            </div>
          )}
          
          {/* Terminal Drawer */}
          <div className={cn(
            "border-t border-white/5 bg-black transition-all",
            showTerminal ? "h-56" : "h-10"
          )}>
            <div 
              className="h-10 flex items-center justify-between px-4 cursor-pointer hover:bg-white/5"
              onClick={() => setShowTerminal(!showTerminal)}
            >
              <div className="flex items-center gap-2">
                <TerminalIcon className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Vibe_Console</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-1 h-1 rounded-full bg-green-500" />
                  <span className="text-[8px] font-bold text-muted-foreground uppercase">Sync Stable</span>
                </div>
                <Badge variant="outline" className="text-[8px] h-4 border-white/10 uppercase">v2.1.0</Badge>
              </div>
            </div>
            {showTerminal && (
              <ScrollArea className="h-44 p-6 font-mono text-[11px] text-muted-foreground">
                {terminalOutput.map((line, i) => (
                  <div key={i} className="mb-1.5 flex gap-3">
                    <span className="text-primary/40 font-bold">{i + 1}</span>
                    <span className="text-primary mr-2">❯</span>
                    <span>{line}</span>
                  </div>
                ))}
                {isBuilding && <div className="animate-pulse flex gap-3"><span className="text-primary/40 font-bold">...</span><span className="text-primary mr-2">❯</span><span>Compiling...</span></div>}
                {isPushing && <div className="animate-pulse flex gap-3"><span className="text-primary/40 font-bold">...</span><span className="text-primary mr-2">❯</span><span>Compressing objects: 100% (12/12), done...</span></div>}
                {isPreviewRefreshing && <div className="text-accent flex gap-3"><span className="opacity-40 font-bold">...</span><span className="mr-2">❯</span><span>HMR: Updating client-side bundles...</span></div>}
              </ScrollArea>
            )}
          </div>
        </div>

        {/* Right: Vibe Composer */}
        <div className="w-[440px] border-l border-white/5 bg-[#0a0a0a] flex flex-col relative">
          <div className="p-4 border-b border-white/5 flex items-center justify-between bg-black/20">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Composer_Engine</span>
            </div>
            <div className="flex gap-2">
              <Badge className="bg-primary/10 text-primary border-primary/20 text-[8px] font-bold">AGENT_READY</Badge>
            </div>
          </div>

          <ScrollArea className="flex-1 p-6 space-y-8">
            {chatHistory.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-24">
                <div className="w-16 h-16 rounded-3xl bg-primary/5 border border-primary/10 flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-primary/40" />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-[0.2em] mb-3">Initiate Vibe Command</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed max-w-[240px] mx-auto">
                    Describe high-level intent like "Make me a tuition platform" or "Food delivery app". The engine will scaffold the entire project structure.
                  </p>
                </div>
              </div>
            )}

            {chatHistory.map((msg, i) => (
              <div key={i} className={cn(
                "p-5 rounded-2xl max-w-[95%] transition-all",
                msg.role === 'user' ? "ml-auto bg-primary/10 border border-primary/10" : "mr-auto bg-white/5 border border-white/5"
              )}>
                <p className="text-xs leading-relaxed font-medium">
                  {msg.content}
                </p>
              </div>
            ))}

            {aiResult && (
              <div className="space-y-4 animate-in fade-in slide-in-from-right-6 duration-500">
                <div className="p-6 rounded-3xl bg-primary/5 border border-primary/20 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-3 opacity-20">
                    <Zap className="w-12 h-12 text-primary" />
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <Badge variant="outline" className="bg-primary/20 text-primary border-primary/20 text-[8px]">PROPOSAL_GENERATED</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground italic mb-6 leading-relaxed">
                    "{aiResult.thought}"
                  </p>
                  <Button size="lg" className="w-full h-12 bg-primary text-primary-foreground font-bold text-xs tracking-widest shadow-lg active:scale-95 transition-all" onClick={applyChanges}>
                    SYNC VIBE ({aiResult.suggestedChanges.length} FILES)
                  </Button>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="p-4 rounded-2xl bg-white/5 text-center border border-white/5">
                    <div className="text-[8px] font-bold uppercase text-muted-foreground mb-1.5">Success</div>
                    <div className="text-sm font-bold text-green-500">{aiResult.analysis.buildProbability}%</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 text-center border border-white/5">
                    <div className="text-[8px] font-bold uppercase text-muted-foreground mb-1.5">Impact</div>
                    <div className="text-sm font-bold uppercase text-accent">{aiResult.analysis.performanceImpact}</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 text-center border border-white/5">
                    <div className="text-[8px] font-bold uppercase text-muted-foreground mb-1.5">Security</div>
                    <div className="text-sm font-bold text-blue-400">PASSED</div>
                  </div>
                </div>
              </div>
            )}
            
            {loading && (
              <div className="flex items-center gap-4 p-5 bg-white/5 rounded-2xl border border-white/5">
                <Loader2 className="w-5 h-5 animate-spin text-primary" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] animate-pulse">Running Neural Simulation...</span>
              </div>
            )}
          </ScrollArea>

          {/* Composer Input */}
          <div className="p-6 bg-black/80 border-t border-white/5 backdrop-blur-3xl">
            <div className="relative">
              <Textarea
                placeholder="Describe your project intent... (e.g., 'I want a food delivery app')"
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleComposerSubmit();
                  }
                }}
                className="min-h-[140px] bg-white/5 border-white/10 text-sm focus-visible:ring-primary rounded-3xl p-6 pr-14 leading-relaxed resize-none shadow-2xl"
              />
              <Button 
                size="icon" 
                onClick={handleComposerSubmit}
                disabled={loading || !instruction}
                className="absolute bottom-6 right-6 h-10 w-10 bg-primary hover:bg-primary/90 rounded-2xl shadow-2xl transition-all active:scale-95"
              >
                {loading ? <Loader2 className="animate-spin w-4 h-4" /> : <ChevronRight className="w-6 h-6" />}
              </Button>
            </div>
            <div className="flex justify-between mt-5 px-1">
              <span className="text-[9px] text-muted-foreground uppercase font-bold tracking-[0.2em]">⌘ + Enter to dispatch</span>
              <div className="flex gap-4">
                <Search className="w-3.5 h-3.5 text-muted-foreground cursor-pointer hover:text-white transition-colors" />
                <Maximize2 className="w-3.5 h-3.5 text-muted-foreground cursor-pointer hover:text-white transition-colors" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
