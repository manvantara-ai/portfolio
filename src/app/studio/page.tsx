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
  Hand,
  Menu as MenuIcon
} from "lucide-react";
import { processComposerCommand, CodeAdvisorOutput } from "@/ai/flows/code-advisor";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import JSZip from "jszip";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

interface ProjectFile {
  path: string;
  content: string;
}

const DEFAULT_FILES: ProjectFile[] = [
  { path: 'page.tsx', content: `"use client";\n\nexport default function Page() {\n  return (\n    <div className="p-12 space-y-8 min-h-screen bg-white text-foreground font-headline">\n      <div className="p-16 rounded-[3rem] bg-primary/5 border border-primary/20 text-center relative overflow-hidden shadow-sm">\n        <h1 className="text-6xl font-bold tracking-tighter uppercase mb-4 text-foreground">Manvantara_Project</h1>\n        <p className="text-muted-foreground text-xl italic max-w-md mx-auto">Welcome to the AI-Native Project Frontier.</p>\n        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />\n      </div>\n    </div>\n  );\n}` },
  { path: 'layout.tsx', content: `export default function Layout({ children }: { children: React.ReactNode }) {\n  return <section className="min-h-screen bg-background text-foreground">{children}</section>;\n}` },
  { path: 'globals.css', content: `@tailwind base;\n@tailwind components;\n@tailwind utilities;` },
];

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
  const [terminalOutput, setTerminalOutput] = useState<string[]>([]);
  const [showTerminal, setShowTerminal] = useState(true);
  const [isBuilding, setIsBuilding] = useState(false);
  const [isPushing, setIsPushing] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [showExplorer, setShowExplorer] = useState(true);

  const logo = PlaceHolderImages.find(img => img.id === 'manvantara-logo');

  useEffect(() => {
    setTerminalOutput([
      "[system] Manvantara Studio Engine v4.2.5 initialized.",
      "[system] Environment: Production Sandbox.",
      "[vibe] Neural architectural link established.",
      "[welcome] Hello! I am the Manvantara Engine. What shall we build today?"
    ]);
    toast({
      title: "Welcome to Manvantara",
      description: "AI-Native Engineering environment initialized and ready for your intent.",
    });
  }, []);

  const activeFile = useMemo(() => {
    return files.find(f => f.path === activeFilePath) || files[0];
  }, [files, activeFilePath]);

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
      const errorMsg = error.message || "Unknown neural glitch.";
      setTerminalOutput(prev => [...prev, `[error] ${errorMsg}`]);
      toast({ variant: "destructive", title: "Composer Error", description: "The Manvantara Engine encountered a neural glitch." });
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
      
      setAiResult(null);
      setTimeout(() => {
        setIsPreviewRefreshing(false);
        setActiveFilePath(nextActivePath);
        setTerminalOutput(prev => [...prev, "[hmr] Hot Module Replacement successful.", "[preview] Sync complete."]);
        toast({ title: "Build Success", description: "Architectural changes successfully compiled." });
        if (viewMode === 'code') setViewMode('preview');
      }, 1200);
    }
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
      link.download = `manvantara-project-${Date.now()}.zip`;
      link.click();
      window.URL.revokeObjectURL(url);
      
      setTerminalOutput(prev => [...prev, "[export] ZIP archive generated and downloaded."]);
      toast({ title: "Export Complete", description: "Source code downloaded successfully." });
    } catch (error) {
      setTerminalOutput(prev => [...prev, "[error] Export failed."]);
      toast({ variant: "destructive", title: "Export Error", description: "Failed to generate ZIP archive." });
    } finally {
      setIsExporting(false);
    }
  };

  const handleNewProject = () => {
    setTerminalOutput(prev => [...prev, "[fs] Purging current workspace...", "[fs] Bootstrapping fresh environment..."]);
    setFiles(DEFAULT_FILES);
    setActiveFilePath('page.tsx');
    setChatHistory([]);
    setAiResult(null);
    toast({ title: "Workspace Reset", description: "New project workspace initialized." });
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background text-foreground">
      <Navbar />
      
      {/* IDE Top Bar */}
      <div className="h-12 border-b border-border bg-white flex items-center justify-between px-4 shrink-0 overflow-x-auto">
        <div className="flex items-center gap-4 md:gap-6 min-w-max">
          <div className="flex items-center gap-2 text-primary">
            <Command className="w-4 h-4" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase">MANVANTARA_IDE</span>
          </div>
          <div className="h-4 w-[1px] bg-border hidden md:block" />
          <div className="flex gap-1">
            <Button variant="ghost" size="sm" className={cn("h-8 text-[9px] font-bold px-3", viewMode === 'code' && "bg-primary/10 text-primary")} onClick={() => setViewMode('code')}><Code2 className="w-3 h-3 mr-1.5" /> CODE</Button>
            <Button variant="ghost" size="sm" className={cn("h-8 text-[9px] font-bold px-3", viewMode === 'preview' && "bg-primary/10 text-primary")} onClick={() => { setViewMode('preview'); setIsPreviewRefreshing(true); setTimeout(() => setIsPreviewRefreshing(false), 800); }}><Eye className="w-3 h-3 mr-1.5" /> PREVIEW</Button>
          </div>
        </div>
        
        <div className="flex items-center gap-2 min-w-max ml-4">
          <Button variant="ghost" size="sm" className="h-8 text-[10px] font-bold gap-2 text-muted-foreground hover:text-foreground hidden sm:flex" onClick={handleExportZip} disabled={isExporting}>
            {isExporting ? <Loader2 className="w-3 h-3 animate-spin" /> : <Download className="w-3 h-3" />}
            ZIP
          </Button>
          <Button variant="secondary" size="sm" className="h-8 text-[10px] font-bold gap-2 bg-primary text-primary-foreground hover:bg-primary/90" onClick={applyChanges} disabled={!aiResult}><Zap className="w-3 h-3" />SYNC</Button>
        </div>
      </div>

      <main className="flex-1 flex overflow-hidden flex-col md:flex-row">
        {/* Left: Explorer */}
        <div className={cn(
          "border-r border-border bg-white flex flex-col transition-all duration-300 overflow-hidden shrink-0",
          showExplorer ? "w-full md:w-64" : "w-0 md:w-0"
        )}>
          <div className="p-4 border-b border-border flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Explorer</span>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-primary" onClick={handleNewProject}>
                <PlusCircle className="w-3.5 h-3.5" />
              </Button>
              <Button variant="ghost" size="icon" className="h-6 w-6 md:hidden" onClick={() => setShowExplorer(false)}>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-2 space-y-1">
              {files.map(f => (
                <div key={f.path} onClick={() => { setActiveFilePath(f.path); if(window.innerWidth < 768) setShowExplorer(false); }} className={cn("p-2.5 rounded-lg cursor-pointer flex items-center gap-3 transition-colors", activeFilePath === f.path ? "bg-primary/10 text-primary border border-primary/20" : "text-muted-foreground hover:bg-secondary hover:text-foreground")}><FileCode className="w-3.5 h-3.5" /><span className="text-xs font-mono">{f.path}</span></div>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Center: Editor / Preview */}
        <div className="flex-1 flex flex-col relative bg-secondary/30">
          {!showExplorer && (
            <Button variant="ghost" size="icon" className="absolute top-4 left-4 z-20 bg-white shadow-sm border border-border" onClick={() => setShowExplorer(true)}>
              <MenuIcon className="w-4 h-4" />
            </Button>
          )}

          {viewMode === 'code' ? (
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="flex-1 overflow-auto p-6 md:p-12">
                <Textarea value={activeFile.content} onChange={(e) => { const newContent = e.target.value; setFiles(prev => prev.map(f => f.path === activeFilePath ? { ...f, content: newContent } : f)); }} className="w-full h-full bg-transparent border-none focus-visible:ring-0 resize-none text-foreground leading-relaxed font-mono text-base p-0" spellCheck={false} />
              </div>
            </div>
          ) : (
            <div className="flex-1 m-2 md:m-4 rounded-2xl md:rounded-[2rem] border border-border bg-white overflow-hidden flex flex-col relative shadow-sm">
              <div className="h-10 bg-secondary/50 border-b border-border flex items-center px-4 gap-4 overflow-hidden">
                <div className="flex-1 h-6 bg-white rounded-md flex items-center px-3 gap-2 border border-border/50">
                  <ShieldCheck className="w-3 h-3 text-green-500" />
                  <span className="text-[10px] font-mono text-muted-foreground truncate">manvantara.live/{activeFilePath}</span>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className={cn("h-6 w-6", previewDevice === 'mobile' && "text-primary")} onClick={() => setPreviewDevice('mobile')}><Smartphone className="w-3 h-3" /></Button>
                  <Button variant="ghost" size="icon" className={cn("h-6 w-6", previewDevice === 'desktop' && "text-primary")} onClick={() => setPreviewDevice('desktop')}><Monitor className="w-3 h-3" /></Button>
                </div>
              </div>
              <div className="flex-1 bg-white overflow-auto relative">
                {isPreviewRefreshing && (
                  <div className="absolute inset-0 bg-white/90 z-50 flex items-center justify-center backdrop-blur-sm">
                    <div className="flex flex-col items-center gap-4"><Loader2 className="w-10 h-10 animate-spin text-primary" /><span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary animate-pulse">Syncing...</span></div>
                  </div>
                )}
                <div className={cn("p-4 md:p-8 mx-auto transition-all", previewDevice === 'mobile' ? 'max-w-[375px]' : 'max-w-none')}>
                   <div className="space-y-8 py-8 md:py-12">
                      <header className="flex justify-between items-center pb-8 border-b border-border">
                        <div className="flex items-center gap-3">
                           <div className="relative w-10 h-10 bg-white border border-border p-1.5 rounded-xl shadow-sm">
                              {logo && <Image src={logo.imageUrl} alt="Logo" fill className="object-contain p-1" />}
                           </div>
                           <span className="font-headline font-bold text-xl tracking-tighter uppercase text-foreground">Runtime</span>
                        </div>
                        <Badge variant="outline" className="border-green-500/20 text-green-500 text-[10px] px-3 py-1 font-mono tracking-widest">LIVE</Badge>
                      </header>
                      <div className="p-8 md:p-16 rounded-[2rem] md:rounded-[3rem] bg-secondary/30 border border-border text-center relative overflow-hidden">
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase mb-4 text-foreground">Live Workspace</h2>
                        <p className="text-muted-foreground text-sm md:text-lg italic max-w-md mx-auto leading-relaxed">Simulated runtime environment active for {activeFilePath}</p>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Terminal Drawer */}
          <div className={cn("border-t border-border bg-white transition-all hidden md:block", showTerminal ? "h-64" : "h-10")}>
            <div className="h-10 flex items-center justify-between px-4 cursor-pointer hover:bg-secondary" onClick={() => setShowTerminal(!showTerminal)}>
              <div className="flex items-center gap-2"><TerminalIcon className="w-3.5 h-3.5 text-muted-foreground" /><span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground font-mono">Terminal: manvantara_console</span></div>
            </div>
            {showTerminal && (<ScrollArea className="h-52 p-6 font-mono text-[11px] text-muted-foreground bg-white">{terminalOutput.map((line, i) => (<div key={i} className="mb-1.5 flex gap-3"><span className="text-primary/30 font-bold">{i + 1}</span><span className="text-primary mr-2">❯</span><span>{line}</span></div>))}</ScrollArea>)}
          </div>
        </div>

        {/* Right: Composer */}
        <div className="w-full md:w-[480px] border-l border-border bg-white flex flex-col relative shrink-0">
          <div className="p-4 border-b border-border flex items-center justify-between bg-secondary/20 shrink-0">
            <div className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-primary" /><span className="text-[10px] font-bold uppercase tracking-widest">Manvantara_Composer</span></div>
          </div>
          <ScrollArea className="flex-1 p-6 md:p-8 space-y-8">
            {chatHistory.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-8 py-20 animate-in fade-in zoom-in-95 duration-700">
                <div className="w-20 h-20 rounded-[2.5rem] bg-primary/5 border border-primary/10 flex items-center justify-center relative">
                  <Sparkles className="w-8 h-8 text-primary" />
                  <div className="absolute inset-0 bg-primary/5 blur-2xl rounded-full opacity-50" />
                </div>
                <div className="space-y-4 max-w-[280px]">
                  <h4 className="text-xl font-headline font-bold uppercase tracking-tight flex items-center justify-center gap-2">Welcome <Hand className="w-4 h-4 text-primary" /></h4>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-bold">Describe your architectural vision below.</p>
                </div>
              </div>
            )}
            {chatHistory.map((msg, i) => (<div key={i} className={cn("p-5 rounded-2xl max-w-[95%] transition-all text-sm leading-relaxed", msg.role === 'user' ? "ml-auto bg-primary text-primary-foreground" : "mr-auto bg-secondary border border-border")}>{msg.content}</div>))}
            {aiResult && (
              <div className="space-y-6 animate-in slide-in-from-right-8 duration-500">
                <Card className="p-6 rounded-[2rem] bg-primary/5 border border-primary/20 relative overflow-hidden group shadow-lg">
                  <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-[8px] font-bold px-3 py-1 uppercase tracking-widest mb-6">Proposal Generated</Badge>
                  <p className="text-sm text-muted-foreground italic mb-8 leading-relaxed">"{aiResult.thought}"</p>
                  <Button size="lg" className="w-full h-14 bg-primary text-primary-foreground font-bold text-sm tracking-widest active:scale-95 transition-all uppercase rounded-xl" onClick={applyChanges}>Compile {aiResult.suggestedChanges.length} Files</Button>
                </Card>
              </div>
            )}
            {loading && (<div className="flex items-center gap-4 p-6 bg-secondary/50 rounded-[2rem] border border-border"><Loader2 className="w-5 h-5 animate-spin text-primary" /><span className="text-[10px] font-bold uppercase tracking-[0.2em] animate-pulse">Running Simulation...</span></div>)}
          </ScrollArea>
          
          <div className="p-6 bg-white border-t border-border shrink-0">
            <div className="relative">
              <Textarea placeholder="What are we building today?" value={instruction} onChange={(e) => setInstruction(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleComposerSubmit(); } }} className="min-h-[120px] bg-secondary/30 border-border text-sm focus-visible:ring-primary rounded-[2rem] p-6 pr-14 leading-relaxed resize-none shadow-inner" />
              <Button size="icon" onClick={handleComposerSubmit} disabled={loading || !instruction} className="absolute bottom-4 right-4 h-10 w-10 bg-primary hover:bg-primary/90 rounded-xl shadow-md transition-all active:scale-90">{loading ? <Loader2 className="animate-spin w-4 h-4" /> : <ChevronRight className="w-6 h-6" />}</Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function ManvantaraStudioIDE() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen bg-background"><Loader2 className="animate-spin text-primary w-10 h-10" /></div>}>
      <StudioContent />
    </Suspense>
  );
}
