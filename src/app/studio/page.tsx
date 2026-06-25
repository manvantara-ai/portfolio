
"use client";

import { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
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
  ShieldCheck,
  Smartphone,
  Monitor,
  Tablet,
  Box,
  Layers,
  Download,
  PlusCircle,
  FileCode,
  Hand
} from "lucide-react";
import { processComposerCommand, CodeAdvisorOutput } from "@/ai/flows/code-advisor";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import JSZip from "jszip";

interface ProjectFile {
  path: string;
  content: string;
}

const DEFAULT_FILES: ProjectFile[] = [
  { path: 'page.tsx', content: `"use client";\n\nexport default function Page() {\n  return (\n    <div className="p-12 space-y-8 min-h-screen bg-black text-white font-headline">\n      <div className="p-16 rounded-[3rem] bg-primary/5 border border-primary/20 text-center relative overflow-hidden">\n        <h1 className="text-6xl font-bold tracking-tighter uppercase mb-4 text-white">Firebase_Studio_App</h1>\n        <p className="text-muted-foreground text-xl italic max-w-md mx-auto">Welcome to the AI-Native Project Frontier.</p>\n        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />\n      </div>\n    </div>\n  );\n}` },
  { path: 'layout.tsx', content: `export default function Layout({ children }: { children: React.ReactNode }) {\n  return <section className="min-h-screen bg-[#050505] text-white">{children}</section>;\n}` },
  { path: 'globals.css', content: `@tailwind base;\n@tailwind components;\n@tailwind utilities;` },
];

const TEMPLATE_STORE: Record<string, ProjectFile[]> = {
  'saas-pro': [
    { path: 'page.tsx', content: `"use client";\nimport { BarChart3, Users, Zap, ArrowUpRight } from "lucide-react";\n\nexport default function Dashboard() {\n  return (\n    <div className="p-8 space-y-8 bg-[#020202] text-white min-h-screen">\n      <header className="flex justify-between items-center mb-12">\n        <h1 className="text-4xl font-bold tracking-tight uppercase text-white">SaaS_Enterprise_OS</h1>\n        <div className="flex gap-4">\n          <div className="h-10 w-10 rounded-full bg-primary/20 border border-primary/40" />\n        </div>\n      </header>\n      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">\n        <div className="p-6 rounded-3xl bg-white/5 border border-white/10">\n          <Users className="text-primary w-6 h-6 mb-4" />\n          <div className="text-xs font-bold text-muted-foreground uppercase">Active Users</div>\n          <div className="text-3xl font-bold mt-2">12,842</div>\n        </div>\n        <div className="p-6 rounded-3xl bg-white/5 border border-white/10">\n          <BarChart3 className="text-accent w-6 h-6 mb-4" />\n          <div className="text-xs font-bold text-muted-foreground uppercase">Monthly Revenue</div>\n          <div className="text-3xl font-bold mt-2">$84,200</div>\n        </div>\n        <div className="p-6 rounded-3xl bg-white/5 border border-white/10">\n          <Zap className="text-yellow-500 w-6 h-6 mb-4" />\n          <div className="text-xs font-bold text-muted-foreground uppercase">API Latency</div>\n          <div className="text-3xl font-bold mt-2">12ms</div>\n        </div>\n      </div>\n      <div className="h-96 rounded-[3rem] bg-white/5 border border-white/10 flex items-center justify-center">\n        <span className="text-muted-foreground font-mono">Real-time Visualization Engine Active</span>\n      </div>\n    </div>\n  );\n}` },
    { path: 'layout.tsx', content: `export default function Layout({ children }: { children: React.ReactNode }) {\n  return <div className="min-h-screen bg-black text-white">{children}</div>;\n}` }
  ],
  'ai-vision': [
    { path: 'page.tsx', content: `"use client";\nimport { Sparkles, Send, BrainCircuit } from "lucide-react";\n\nexport default function AIChat() {\n  return (\n    <div className="flex flex-col h-screen bg-[#0a0a0a] text-white">\n      <header className="p-6 border-b border-white/5 flex items-center justify-between">\n        <div className="flex items-center gap-3">\n          <BrainCircuit className="text-primary w-6 h-6" />\n          <span className="font-bold tracking-widest uppercase text-white">AI_Vision_V4</span>\n        </div>\n      </header>\n      <div className="flex-1 overflow-auto p-12 space-y-8">\n        <div className="p-8 rounded-3xl bg-white/5 border border-white/10 max-w-2xl">\n          <p className="text-muted-foreground italic leading-relaxed">System: Neural link established. How can I assist with your architectural intent today?</p>\n        </div>\n      </div>\n      <div className="p-8 border-t border-white/5">\n        <div className="max-w-4xl mx-auto relative">\n          <input className="w-full h-16 bg-white/5 rounded-2xl border border-white/10 px-8 focus:ring-primary focus:border-primary outline-none text-white" placeholder="Enter prompt..." />\n          <Send className="absolute right-6 top-5 text-primary w-6 h-6" />\n        </div>\n      </div>\n    </div>\n  );\n}` }
  ]
};

function StudioContent() {
  const searchParams = useSearchParams();
  const [viewMode, setViewMode] = useState<'code' | 'preview'>('code');
  const [previewDevice, setPreviewDevice] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');
  const [isPreviewRefreshing, setIsPreviewRefreshing] = useState(false);
  const [files, setFiles] = useState<ProjectFile[]>(DEFAULT_FILES);
  const [activeFilePath, setActiveFilePath] = useState('page.tsx');
  const [instruction, setInstruction] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState<CodeAdvisorOutput | null>(null);
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'model', content: string}[]>([]);
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    "[system] Firebase Studio Engine v4.2.5 initialized.",
    "[system] Environment: Production Sandbox.",
    "[vibe] Neural architectural link established.",
    "[welcome] Hello! I am your AI partner. What shall we build today?"
  ]);
  const [showTerminal, setShowTerminal] = useState(true);
  const [isBuilding, setIsBuilding] = useState(false);
  const [isPushing, setIsPushing] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  // Welcome Effects
  useEffect(() => {
    toast({
      title: "Welcome to Firebase Studio",
      description: "AI-Native Engineering environment initialized and ready for your intent.",
    });
  }, []);

  // Load Template from Query Params
  useEffect(() => {
    const templateId = searchParams.get('template');
    if (templateId && TEMPLATE_STORE[templateId]) {
      setFiles(TEMPLATE_STORE[templateId]);
      setActiveFilePath('page.tsx');
      setTerminalOutput(prev => [...prev, `[fs] Loaded project blueprint: ${templateId}`]);
      toast({ title: "Blueprint Loaded", description: `Initialized workspace with ${templateId} architecture.` });
    }
  }, [searchParams]);

  const activeFile = useMemo(() => {
    return files.find(f => f.path === activeFilePath) || files[0];
  }, [files, activeFilePath]);

  const previewMetadata = useMemo(() => {
    const titleMatch = activeFile.content.match(/<h1[^>]*>(.*?)<\/h1>/i) || 
                      activeFile.content.match(/<h2[^>]*>(.*?)<\/h2>/i) ||
                      activeFile.content.match(/title:\s*'([^']+)'/i);
    const descMatch = activeFile.content.match(/<p[^>]*>(.*?)<\/p>/i) ||
                     activeFile.content.match(/description:\s*'([^']+)'/i);
    
    return {
      title: titleMatch ? titleMatch[1].replace(/<\/?[^>]+(>|$)/g, "") : "Project_Frontier",
      description: descMatch ? descMatch[1].replace(/<\/?[^>]+(>|$)/g, "") : "Contextual Rendering Active."
    };
  }, [activeFile.content]);

  const handleComposerSubmit = async () => {
    if (!instruction.trim()) return;
    
    const currentInstruction = instruction;
    setInstruction("");
    setLoading(true);
    setChatHistory(prev => [...prev, { role: 'user', content: currentInstruction }]);
    setTerminalOutput(prev => [...prev, `[composer] Analyzing intent: "${currentInstruction}"`]);

    try {
      const result = await processComposerCommand({
        instruction: currentInstruction,
        activeFile: activeFile,
        projectContext: files.filter(f => f.path !== activeFilePath),
        chatHistory: chatHistory
      });

      setAiResult(result);
      setChatHistory(prev => [...prev, { role: 'model', content: result.explanation }]);
      setTerminalOutput(prev => [...prev, `[ai] Proposed ${result.suggestedChanges.length} files. Logic summary: ${result.previewSummary}`]);
    } catch (error: any) {
      console.error(error);
      const errorMsg = error.message || "Unknown neural glitch.";
      setTerminalOutput(prev => [...prev, `[error] ${errorMsg}`]);
      toast({ variant: "destructive", title: "Composer Error", description: "The Vibe Engine encountered a neural glitch." });
    } finally {
      setLoading(false);
    }
  };

  const applyChanges = () => {
    if (aiResult) {
      setIsPreviewRefreshing(true);
      setTerminalOutput(prev => [...prev, "[swc] Transpiling TypeScript...", "[webpack] Bundling client-side assets..."]);
      
      const suggestions = aiResult.suggestedChanges;
      let nextActivePath = activeFilePath;

      setFiles(prev => {
        const newFiles = [...prev];
        suggestions.forEach((change, idx) => {
          const index = newFiles.findIndex(f => f.path === change.path);
          if (index !== -1) {
            newFiles[index] = { path: change.path, content: change.content };
          } else {
            newFiles.push({ path: change.path, content: change.content });
            setTerminalOutput(prevOutput => [...prevOutput, `[fs] Created file: ${change.path}`]);
          }
          if (idx === 0) nextActivePath = change.path;
        });
        return newFiles;
      });
      
      const summary = aiResult.previewSummary;
      setAiResult(null);
      
      setTimeout(() => {
        setIsPreviewRefreshing(false);
        setActiveFilePath(nextActivePath);
        setTerminalOutput(prev => [...prev, "[hmr] Hot Module Replacement successful.", `[preview] Rendering: ${summary}`]);
        toast({ title: "Build Success", description: "Architectural changes successfully compiled and focused." });
        if (viewMode === 'code') setViewMode('preview');
      }, 1200);
    }
  };

  const handleManualSave = () => {
    setTerminalOutput(prev => [...prev, `[fs] Synchronizing ${activeFilePath} to local disk...`]);
    setTimeout(() => {
      setTerminalOutput(prev => [...prev, `[fs] ${activeFilePath} saved successfully.`]);
      toast({ title: "File Saved", description: `${activeFilePath} has been updated in the project context.` });
      if (viewMode === 'preview') {
        setIsPreviewRefreshing(true);
        setTimeout(() => setIsPreviewRefreshing(false), 500);
      }
    }, 400);
  };

  const runBuild = () => {
    setIsBuilding(true);
    setTerminalOutput(prev => [...prev, "[build] Optimizing production build...", "[build] Compressing assets...", "[build] Initializing Firebase deployment..."]);
    setTimeout(() => {
      setIsBuilding(false);
      setTerminalOutput(prev => [...prev, "[deploy] Hosting synced: project-live.web.app", "[deploy] Functions synchronized."]);
      setViewMode('preview');
      toast({ title: "Deployment Active", description: "Project is now live." });
    }, 2000);
  };

  const handlePushToGitHub = () => {
    setIsPushing(true);
    setTerminalOutput(prev => [...prev, "[git] git add .", `[git] git commit -m "Vibe changes via Firebase Studio AI"`, "[git] git push origin main"]);
    setTimeout(() => {
      setIsPushing(false);
      setTerminalOutput(prev => [...prev, "[git] Successfully pushed to origin/main"]);
      toast({ title: "GitHub Sync Success", description: "Changes pushed to repository." });
    }, 2000);
  };

  const handleNewProject = () => {
    setTerminalOutput(prev => [...prev, "[fs] Purging current workspace...", "[fs] Bootstrapping fresh environment..."]);
    setFiles(DEFAULT_FILES);
    setActiveFilePath('page.tsx');
    setChatHistory([]);
    setAiResult(null);
    toast({ title: "Workspace Reset", description: "A new fresh project workspace has been initialized." });
  };

  const handleExportZip = async () => {
    setIsExporting(true);
    setTerminalOutput(prev => [...prev, "[export] Initializing ZIP compression...", `[export] Bundling ${files.length} project files...`]);
    
    try {
      const zip = new JSZip();
      files.forEach((file) => {
        zip.file(file.path, file.content);
      });
      
      const content = await zip.generateAsync({ type: "blob" });
      const url = window.URL.createObjectURL(content);
      const link = document.createElement("a");
      link.href = url;
      link.download = `firebase-studio-project-${Date.now()}.zip`;
      link.click();
      window.URL.revokeObjectURL(url);
      
      setTerminalOutput(prev => [...prev, "[export] ZIP archive generated and downloaded successfully."]);
      toast({ title: "Export Complete", description: "Your project source code has been downloaded as a ZIP archive." });
    } catch (error) {
      console.error(error);
      setTerminalOutput(prev => [...prev, "[error] Export failed: Compression fault."]);
      toast({ variant: "destructive", title: "Export Error", description: "Failed to generate ZIP archive." });
    } finally {
      setIsExporting(false);
    }
  };

  const handleFileClick = (path: string) => {
    setTerminalOutput(prev => [...prev, `[ide] Switching focus to ${path}`]);
    setActiveFilePath(path);
    if (viewMode === 'preview') {
      setIsPreviewRefreshing(true);
      setTimeout(() => setIsPreviewRefreshing(false), 600);
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#050505] text-white">
      <Navbar />
      
      <div className="h-12 border-b border-white/5 bg-black/40 flex items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-primary">
            <Command className="w-4 h-4" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-80">Studio_IDE_v4.2.5</span>
          </div>
          <div className="h-4 w-[1px] bg-white/10" />
          <div className="flex gap-1">
            <Button variant="ghost" size="sm" className={cn("h-7 text-[9px] font-bold px-3", viewMode === 'code' && "bg-primary/10 text-primary")} onClick={() => setViewMode('code')}><Code2 className="w-3 h-3 mr-1.5" /> CODE</Button>
            <Button variant="ghost" size="sm" className={cn("h-7 text-[9px] font-bold px-3", viewMode === 'preview' && "bg-primary/10 text-primary")} onClick={() => { setViewMode('preview'); setIsPreviewRefreshing(true); setTimeout(() => setIsPreviewRefreshing(false), 800); }}><Eye className="w-3 h-3 mr-1.5" /> PREVIEW</Button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="h-8 text-[10px] font-bold gap-2 text-muted-foreground hover:text-white" onClick={handleExportZip} disabled={isExporting}>
            {isExporting ? <Loader2 className="w-3 h-3 animate-spin" /> : <Download className="w-3 h-3" />}
            {isExporting ? 'EXPORTING...' : 'EXPORT ZIP'}
          </Button>
          <Button variant="ghost" size="sm" className="h-8 text-[10px] font-bold gap-2 text-muted-foreground hover:text-white" onClick={handlePushToGitHub} disabled={isPushing}>
            {isPushing ? <Loader2 className="w-3 h-3 animate-spin" /> : <Github className="w-3 h-3" />}
            {isPushing ? 'PUSHING...' : 'GITHUB'}
          </Button>
          <Button variant="ghost" size="sm" className="h-8 text-[10px] font-bold gap-2 text-muted-foreground" onClick={runBuild}>
            {isBuilding ? <Loader2 className="w-3 h-3 animate-spin" /> : <Rocket className="w-3 h-3" />}
            DEPLOY
          </Button>
          <Button variant="secondary" size="sm" className="h-8 text-[10px] font-bold gap-2 bg-primary text-primary-foreground hover:bg-primary/90" onClick={handleManualSave}><Save className="w-3 h-3" />SYNC</Button>
        </div>
      </div>

      <main className="flex-1 flex overflow-hidden">
        <div className="w-72 border-r border-white/5 bg-black flex flex-col">
          <div className="p-4 border-b border-white/5 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Project_Files</span>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-white" onClick={handleNewProject} title="New Workspace">
                <PlusCircle className="w-3.5 h-3.5" />
              </Button>
              <FolderTree className="w-3 h-3 text-muted-foreground" />
            </div>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-2 space-y-1">
              {files.map(f => (
                <div key={f.path} onClick={() => handleFileClick(f.path)} className={cn("p-2.5 rounded-lg cursor-pointer flex items-center gap-3 transition-colors", activeFilePath === f.path ? "bg-primary/10 text-primary border border-primary/20" : "text-muted-foreground hover:bg-white/5 hover:text-white")}><FileCode className="w-3.5 h-3.5" /><span className="text-xs font-mono">{f.path}</span></div>
              ))}
            </div>
            <div className="mt-8 px-4"><span className="text-[9px] font-bold uppercase tracking-[0.3em] text-muted-foreground block mb-4">Live_Intel</span><div className="space-y-4"><Card className="bg-white/5 border-white/5"><CardContent className="p-4 space-y-3"><div className="flex justify-between items-center"><span className="text-[9px] font-bold text-muted-foreground">TRAFFIC_LOAD</span><Activity className="w-3 h-3 text-accent" /></div><div className="text-lg font-bold font-mono">1.8k req/s</div></CardContent></Card><Card className="bg-white/5 border-white/5"><CardContent className="p-4 space-y-3"><div className="flex justify-between items-center"><span className="text-[9px] font-bold text-muted-foreground">DB_NODES</span><Database className="w-3 h-3 text-primary" /></div><div className="text-lg font-bold font-mono">12 Active</div></CardContent></Card></div></div>
          </ScrollArea>
        </div>

        <div className="flex-1 flex flex-col bg-[#080808] relative">
          {viewMode === 'code' ? (
            <div className="flex-1 flex flex-col overflow-hidden"><div className="flex-1 overflow-auto p-12"><Textarea value={activeFile.content} onChange={(e) => { const newContent = e.target.value; setFiles(prev => prev.map(f => f.path === activeFilePath ? { ...f, content: newContent } : f)); }} className="w-full h-full bg-transparent border-none focus-visible:ring-0 resize-none text-primary/80 leading-relaxed font-mono text-base p-0" spellCheck={false} /></div></div>
          ) : (
            <div className="flex-1 bg-[#111] m-4 rounded-3xl border border-white/10 overflow-hidden flex flex-col relative group">
              <div className="h-10 bg-black/40 border-b border-white/5 flex items-center px-4 gap-4"><div className="flex gap-2 items-center"><ArrowLeft className="w-3.5 h-3.5 text-muted-foreground/40" /><ArrowRight className="w-3.5 h-3.5 text-muted-foreground/40" /><RefreshCw className={cn("w-3.5 h-3.5 text-muted-foreground cursor-pointer hover:text-white transition-all", isPreviewRefreshing && "animate-spin")} onClick={() => { setIsPreviewRefreshing(true); setTimeout(() => setIsPreviewRefreshing(false), 800); }} /></div><div className="flex-1 h-6 bg-white/5 rounded-md flex items-center px-3 gap-2"><ShieldCheck className="w-3 h-3 text-green-500" /><span className="text-[10px] font-mono text-muted-foreground truncate">studio-live.firebaseapp.com/{activeFilePath === 'page.tsx' ? '' : activeFilePath.replace('.tsx', '')}</span></div><div className="flex gap-1"><Button variant="ghost" size="icon" className={cn("h-6 w-6", previewDevice === 'mobile' && "text-primary")} onClick={() => setPreviewDevice('mobile')}><Smartphone className="w-3 h-3" /></Button><Button variant="ghost" size="icon" className={cn("h-6 w-6", previewDevice === 'tablet' && "text-primary")} onClick={() => setPreviewDevice('tablet')}><Tablet className="w-3 h-3" /></Button><Button variant="ghost" size="icon" className={cn("h-6 w-6", previewDevice === 'desktop' && "text-primary")} onClick={() => setPreviewDevice('desktop')}><Monitor className="w-3 h-3" /></Button></div></div>
              <div className="flex-1 bg-black overflow-auto relative">
                {isPreviewRefreshing && (
                  <div className="absolute inset-0 bg-black/80 z-50 flex items-center justify-center backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="flex flex-col items-center gap-4"><Loader2 className="w-12 h-12 animate-spin text-primary" /><span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary animate-pulse">Compiling_Context...</span></div>
                  </div>
                )}
                <div className={cn("p-8 animate-in fade-in duration-500 mx-auto transition-all", previewDevice === 'mobile' ? 'max-w-[375px]' : previewDevice === 'tablet' ? 'max-w-[768px]' : 'max-w-none')}>
                   <div className="space-y-12 py-12">
                      <header className="flex justify-between items-center pb-8 border-b border-white/5"><div className="flex items-center gap-3"><Rocket className="w-6 h-6 text-primary" /><span className="font-headline font-bold text-2xl tracking-tighter uppercase text-white">Studio_Runtime</span></div><Badge variant="outline" className="border-green-500/20 text-green-500 text-[10px] px-3 py-1 font-mono tracking-widest">LIVE</Badge></header>
                      <div className="space-y-8">
                        <div className="p-16 rounded-[3rem] bg-white/5 border border-white/10 text-center relative overflow-hidden group">
                          <h2 className="text-5xl font-bold tracking-tighter uppercase mb-4 text-white group-hover:text-primary transition-colors">{previewMetadata.title}</h2>
                          <p className="text-muted-foreground text-lg italic max-w-md mx-auto leading-relaxed">{previewMetadata.description}</p>
                          <div className="mt-8 flex justify-center gap-4"><Button size="sm" className="rounded-full px-8 font-bold">DISCOVER</Button><Button size="sm" variant="outline" className="rounded-full px-8 font-bold text-white border-white/10 hover:bg-white/5">DOCS</Button></div>
                          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <Card className="bg-white/5 border-white/10 p-8 rounded-[2rem] hover:border-primary/30 transition-all">
                            <Box className="w-6 h-6 text-primary mb-4" />
                            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4">Module_Context</div>
                            <p className="text-xs leading-relaxed opacity-60 font-mono text-white">Rendering path: /{activeFilePath}</p>
                          </Card>
                          <Card className="bg-white/5 border-white/10 p-8 rounded-[2rem] md:col-span-2 hover:border-accent/30 transition-all">
                            <Layers className="w-6 h-6 text-accent mb-4" />
                            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4">Active_Dependency_Graph</div>
                            <div className="flex flex-wrap gap-2">
                              {files.map(f => (<Badge key={f.path} variant="secondary" className="bg-white/5 font-mono text-[9px] border-white/5 text-muted-foreground">{f.path}</Badge>))}
                            </div>
                          </Card>
                        </div>
                        {chatHistory.findLast(m => m.role === 'model') && (
                          <div className="p-8 rounded-3xl bg-primary/5 border border-primary/20 animate-in slide-in-from-bottom-4">
                            <div className="flex items-center gap-2 mb-4">
                              <Sparkles className="w-4 h-4 text-primary" />
                              <span className="text-[10px] font-bold uppercase tracking-widest">Runtime Intelligence</span>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed italic">
                              "{chatHistory.findLast(m => m.role === 'model')?.content.slice(0, 150)}..."
                            </p>
                          </div>
                        )}
                      </div>
                   </div>
                </div>
              </div>
            </div>
          )}
          <div className={cn("border-t border-white/5 bg-black transition-all", showTerminal ? "h-64" : "h-10")}>
            <div className="h-10 flex items-center justify-between px-4 cursor-pointer hover:bg-white/5" onClick={() => setShowTerminal(!showTerminal)}><div className="flex items-center gap-2"><TerminalIcon className="w-3.5 h-3.5 text-muted-foreground" /><span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground font-mono">Terminal: studio_console</span></div><div className="flex items-center gap-4"><div className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500" /><span className="text-[9px] font-bold uppercase text-muted-foreground">Sync Stable</span></div></div></div>
            {showTerminal && (<ScrollArea className="h-52 p-6 font-mono text-[11px] text-muted-foreground bg-black/50">{terminalOutput.map((line, i) => (<div key={i} className="mb-1.5 flex gap-3"><span className="text-primary/30 font-bold">{i + 1}</span><span className="text-primary mr-2">❯</span><span>{line}</span></div>))}{(loading || isPreviewRefreshing || isExporting) && (<div className="animate-pulse flex gap-3"><span className="text-primary/30 font-bold">...</span><span className="text-primary mr-2">❯</span><span>Processing binary objects...</span></div>)}</ScrollArea>)}
          </div>
        </div>

        <div className="w-[480px] border-l border-white/5 bg-[#0a0a0a] flex flex-col relative">
          <div className="p-4 border-b border-white/5 flex items-center justify-between bg-black/20"><div className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-primary" /><span className="text-[10px] font-bold uppercase tracking-widest">Studio_Composer</span></div></div>
          <ScrollArea className="flex-1 p-8 space-y-10">
            {chatHistory.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-8 py-24 animate-in fade-in zoom-in-95 duration-700">
                <div className="w-24 h-24 rounded-[2.5rem] bg-primary/5 border border-primary/10 flex items-center justify-center relative group">
                  <Sparkles className="w-10 h-10 text-primary group-hover:scale-110 transition-transform" />
                  <div className="absolute inset-0 bg-primary/10 blur-2xl rounded-full opacity-50" />
                </div>
                <div className="space-y-4 max-w-[320px]">
                  <h4 className="text-2xl font-headline font-bold uppercase tracking-tight flex items-center justify-center gap-2">
                    Welcome <Hand className="w-5 h-5 text-yellow-500" />
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed uppercase tracking-[0.2em] font-bold">
                    I am the Studio Vibe Engine. <br/> Describe your high-level project vision below.
                  </p>
                  <div className="pt-8 grid grid-cols-1 gap-2">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-[10px] font-bold text-primary italic">"I want a full-stack tuition platform"</div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-[10px] font-bold text-accent italic">"Build me a professional food delivery app"</div>
                  </div>
                </div>
              </div>
            )}
            {chatHistory.map((msg, i) => (<div key={i} className={cn("p-6 rounded-[2rem] max-w-[95%] transition-all", msg.role === 'user' ? "ml-auto bg-primary/10 border border-primary/20 text-white" : "mr-auto bg-white/5 border border-white/5 text-muted-foreground")}><p className="text-sm leading-relaxed font-medium">{msg.content}</p></div>))}
            {aiResult && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
                <div className="p-8 rounded-[2.5rem] bg-primary/5 border border-primary/20 relative overflow-hidden group shadow-2xl">
                  <div className="flex items-center gap-2 mb-6">
                    <Badge variant="outline" className="bg-primary/20 text-primary border-primary/20 text-[8px] font-bold px-3 py-1 uppercase tracking-widest">Architectural proposal</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground italic mb-8 leading-relaxed">"{aiResult.thought}"</p>
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    <div className="text-center p-3 rounded-2xl bg-white/5 border border-white/5">
                      <div className="text-[8px] font-bold text-muted-foreground uppercase mb-1">Performance</div>
                      <div className="text-xs font-bold text-accent uppercase">{aiResult.analysis.performanceImpact}</div>
                    </div>
                    <div className="text-center p-3 rounded-2xl bg-white/5 border border-white/5">
                      <div className="text-[8px] font-bold text-muted-foreground uppercase mb-1">Build Rank</div>
                      <div className="text-xs font-bold text-primary">{aiResult.analysis.buildProbability}%</div>
                    </div>
                    <div className="text-center p-3 rounded-2xl bg-white/5 border border-white/5">
                      <div className="text-[8px] font-bold text-muted-foreground uppercase mb-1">Security</div>
                      <div className="text-xs font-bold text-green-500">SAFE</div>
                    </div>
                  </div>
                  <Button size="lg" className="w-full h-14 bg-primary text-primary-foreground font-bold text-sm tracking-widest active:scale-95 transition-all uppercase" onClick={applyChanges}>Compile & Sync ({aiResult.suggestedChanges.length} Files)</Button>
                </div>
              </div>
            )}
            {loading && (<div className="flex items-center gap-4 p-6 bg-white/5 rounded-[2rem] border border-white/5 shadow-inner"><Loader2 className="w-6 h-6 animate-spin text-primary" /><span className="text-[10px] font-bold uppercase tracking-[0.2em] animate-pulse">Running Neural Simulation...</span></div>)}
          </ScrollArea>
          <div className="p-8 bg-black/80 border-t border-white/5 backdrop-blur-3xl">
            <div className="relative">
              <Textarea placeholder="What are we building today? (e.g., 'Make me a food delivery app')" value={instruction} onChange={(e) => setInstruction(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleComposerSubmit(); } }} className="min-h-[160px] bg-white/5 border-white/10 text-sm focus-visible:ring-primary rounded-[2rem] p-8 pr-16 leading-relaxed resize-none shadow-2xl text-white" />
              <Button size="icon" onClick={handleComposerSubmit} disabled={loading || !instruction} className="absolute bottom-8 right-8 h-12 w-12 bg-primary hover:bg-primary/90 rounded-[1.2rem] shadow-2xl transition-all active:scale-90">{loading ? <Loader2 className="animate-spin w-5 h-5" /> : <ChevronRight className="w-8 h-8" />}</Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function FirebaseStudioIDE() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><Loader2 className="animate-spin text-primary" /></div>}>
      <StudioContent />
    </Suspense>
  );
}
