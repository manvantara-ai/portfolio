'use client';

import { useState, use, useEffect, useRef } from "react";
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
  ShieldCheck,
  Activity,
  Copy,
  Check,
  Maximize2,
  FolderTree,
  Play,
  Save,
  Rocket,
  MessageSquare,
  Search,
  X
} from "lucide-react";
import { processComposerCommand, CodeAdvisorOutput, CodeAdvisorInput } from "@/ai/flows/code-advisor";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

interface ProjectFile {
  path: string;
  content: string;
}

export default function VibeWorkspace({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  
  // Workspace State
  const [files, setFiles] = useState<ProjectFile[]>([
    { path: 'page.tsx', content: `"use client";\n\nexport default function Page() {\n  return (\n    <div className="p-8">\n      <h1 className="text-4xl font-bold">Hello Vibe Coding</h1>\n      <p className="mt-4 text-muted-foreground">Ask AI to change anything.</p>\n    </div>\n  );\n}` },
    { path: 'layout.tsx', content: `export default function Layout({ children }: { children: React.ReactNode }) {\n  return <section>{children}</section>;\n}` },
    { path: 'globals.css', content: `@tailwind base;\n@tailwind components;\n@tailwind utilities;` },
  ]);
  const [activeFilePath, setActiveFilePath] = useState('page.tsx');
  const [instruction, setInstruction] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState<CodeAdvisorOutput | null>(null);
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'model', content: string}[]>([]);
  const [terminalOutput, setTerminalOutput] = useState<string[]>(["[system] Workspace initialized.", "[system] Ready for instructions."]);
  const [showTerminal, setShowTerminal] = useState(true);
  const [isBuilding, setIsBuilding] = useState(false);

  const activeFile = files.find(f => f.path === activeFilePath) || files[0];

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
    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "Composer Error", description: "Failed to process the vibe." });
    } finally {
      setLoading(false);
    }
  };

  const applyChanges = () => {
    if (aiResult) {
      setFiles(prev => {
        const newFiles = [...prev];
        aiResult.suggestedChanges.forEach(change => {
          const index = newFiles.findIndex(f => f.path === change.path);
          if (index !== -1) {
            newFiles[index] = { path: change.path, content: change.content };
          } else {
            newFiles.push({ path: change.path, content: change.content });
          }
        });
        return newFiles;
      });
      setAiResult(null);
      setTerminalOutput(prev => [...prev, "[system] Changes applied successfully."]);
      toast({ title: "Build Success", description: "The workspace has been updated." });
    }
  };

  const runBuild = () => {
    setIsBuilding(true);
    setTerminalOutput(prev => [...prev, "[build] Starting compilation...", "[build] Optimizing tailwind classes...", "[build] Verifying component tree..."]);
    
    setTimeout(() => {
      setIsBuilding(false);
      setTerminalOutput(prev => [...prev, "[build] Done. Application live at http://localhost:3000"]);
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
            <span className="text-xs font-bold tracking-tighter uppercase opacity-80">DevStream IDE v1.2</span>
          </div>
          <div className="h-4 w-[1px] bg-white/10" />
          <div className="flex gap-2">
            {files.map(f => (
              <button
                key={f.path}
                onClick={() => setActiveFilePath(f.path)}
                className={cn(
                  "px-3 py-1 rounded-md text-[10px] font-bold transition-all",
                  activeFilePath === f.path ? "bg-primary/20 text-primary border border-primary/20" : "text-muted-foreground hover:text-white"
                )}
              >
                {f.path}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="h-8 text-xs font-bold gap-2" onClick={runBuild}>
            {isBuilding ? <Loader2 className="w-3 h-3 animate-spin" /> : <Rocket className="w-3 h-3" />}
            RUN BUILD
          </Button>
          <Button variant="secondary" size="sm" className="h-8 text-xs font-bold gap-2 bg-white text-black hover:bg-white/90">
            <Save className="w-3 h-3" />
            SYNC WORKSPACE
          </Button>
        </div>
      </div>

      <main className="flex-1 flex overflow-hidden">
        {/* Left: File Tree & Video Mini */}
        <div className="w-64 border-r border-white/5 bg-black flex flex-col">
          <div className="p-4 border-b border-white/5 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Explorer</span>
            <FolderTree className="w-3 h-3 text-muted-foreground" />
          </div>
          <ScrollArea className="flex-1 p-2">
            {files.map(f => (
              <div 
                key={f.path}
                onClick={() => setActiveFilePath(f.path)}
                className={cn(
                  "p-2 rounded-lg cursor-pointer flex items-center gap-3 transition-colors",
                  activeFilePath === f.path ? "bg-white/5 text-primary" : "text-muted-foreground hover:bg-white/5 hover:text-white"
                )}
              >
                <Code2 className="w-3 h-3" />
                <span className="text-xs font-mono">{f.path}</span>
              </div>
            ))}
          </ScrollArea>
          
          {/* Picture in Picture Video Placeholder */}
          <div className="p-2 border-t border-white/5">
            <div className="aspect-video rounded-lg bg-white/5 relative overflow-hidden group cursor-pointer">
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                <Play className="w-6 h-6 fill-primary text-primary" />
              </div>
              <div className="p-2 absolute bottom-0 w-full bg-gradient-to-t from-black text-[8px] font-bold uppercase text-white/60">
                Instructional Stream
              </div>
            </div>
          </div>
        </div>

        {/* Center: IDE Editor */}
        <div className="flex-1 flex flex-col bg-[#080808]">
          <div className="flex-1 relative font-mono text-sm overflow-hidden flex flex-col">
            <div className="flex-1 overflow-auto p-8">
              <Textarea
                value={activeFile.content}
                onChange={(e) => {
                  const newContent = e.target.value;
                  setFiles(prev => prev.map(f => f.path === activeFilePath ? { ...f, content: newContent } : f));
                }}
                className="w-full h-full bg-transparent border-none focus-visible:ring-0 resize-none text-blue-100/90 leading-relaxed font-mono text-base p-0"
                spellCheck={false}
              />
            </div>
            
            {/* Terminal Drawer */}
            <div className={cn(
              "border-t border-white/5 bg-black transition-all",
              showTerminal ? "h-48" : "h-10"
            )}>
              <div 
                className="h-10 flex items-center justify-between px-4 cursor-pointer hover:bg-white/5"
                onClick={() => setShowTerminal(!showTerminal)}
              >
                <div className="flex items-center gap-2">
                  <TerminalIcon className="w-3 h-3 text-muted-foreground" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Terminal Output</span>
                </div>
                <Badge variant="outline" className="text-[8px] border-green-500/20 text-green-500">STABLE</Badge>
              </div>
              {showTerminal && (
                <ScrollArea className="h-38 p-4 font-mono text-[11px] text-muted-foreground">
                  {terminalOutput.map((line, i) => (
                    <div key={i} className="mb-1">
                      <span className="text-primary mr-2">❯</span>
                      {line}
                    </div>
                  ))}
                  {isBuilding && <div className="animate-pulse">_</div>}
                </ScrollArea>
              )}
            </div>
          </div>
        </div>

        {/* Right: Vibe Composer */}
        <div className="w-[400px] border-l border-white/5 bg-[#0a0a0a] flex flex-col relative">
          <div className="p-4 border-b border-white/5 flex items-center justify-between bg-black/20">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Vibe Composer</span>
            </div>
            <div className="flex gap-2">
              <Badge className="bg-primary/10 text-primary border-primary/20 text-[8px]">PRO</Badge>
            </div>
          </div>

          <ScrollArea className="flex-1 p-6 space-y-6">
            {chatHistory.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20">
                <div className="p-4 rounded-full bg-primary/5">
                  <MessageSquare className="w-10 h-10 text-primary/40" />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest mb-2">Initialize Vibe</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed max-w-[200px]">
                    Describe your intent. AI will handle the technical implementation across your workspace.
                  </p>
                </div>
              </div>
            )}

            {chatHistory.map((msg, i) => (
              <div key={i} className={cn(
                "p-4 rounded-xl max-w-[90%]",
                msg.role === 'user' ? "ml-auto bg-primary/10 border border-primary/10" : "mr-auto bg-white/5 border border-white/5"
              )}>
                <p className="text-xs leading-relaxed">
                  {msg.content}
                </p>
              </div>
            ))}

            {aiResult && (
              <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
                <div className="p-5 rounded-2xl bg-primary/5 border border-primary/20">
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="w-3 h-3 text-primary" />
                    <span className="text-[10px] font-bold text-primary uppercase">Proposal Ready</span>
                  </div>
                  <p className="text-xs text-muted-foreground italic mb-4 leading-relaxed">
                    "{aiResult.thought}"
                  </p>
                  <Button size="sm" className="w-full h-10 bg-primary text-white font-bold cobalt-glow" onClick={applyChanges}>
                    APPLY CHANGES ({aiResult.suggestedChanges.length})
                  </Button>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="p-3 rounded-xl bg-white/5 text-center border border-white/5">
                    <div className="text-[8px] font-bold uppercase text-muted-foreground mb-1">Build</div>
                    <div className="text-xs font-bold text-green-500">{aiResult.analysis.buildProbability}%</div>
                  </div>
                  <div className="p-3 rounded-xl bg-white/5 text-center border border-white/5">
                    <div className="text-[8px] font-bold uppercase text-muted-foreground mb-1">Impact</div>
                    <div className="text-xs font-bold uppercase">{aiResult.analysis.performanceImpact}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-white/5 text-center border border-white/5">
                    <div className="text-[8px] font-bold uppercase text-muted-foreground mb-1">Security</div>
                    <div className="text-xs font-bold text-blue-500">SAFE</div>
                  </div>
                </div>
              </div>
            )}
            
            {loading && (
              <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5">
                <Loader2 className="w-4 h-4 animate-spin text-primary" />
                <span className="text-[10px] font-bold uppercase tracking-widest animate-pulse">Consulting Vibe Engine...</span>
              </div>
            )}
          </ScrollArea>

          {/* Composer Input */}
          <div className="p-6 bg-black/60 border-t border-white/5 backdrop-blur-xl">
            <div className="relative">
              <Textarea
                placeholder="Talk to your code..."
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleComposerSubmit();
                  }
                }}
                className="min-h-[120px] bg-white/5 border-white/10 text-sm focus-visible:ring-primary rounded-2xl p-4 pr-12 leading-relaxed"
              />
              <Button 
                size="icon" 
                onClick={handleComposerSubmit}
                disabled={loading || !instruction}
                className="absolute bottom-4 right-4 h-10 w-10 bg-primary hover:bg-primary/90 rounded-xl shadow-xl"
              >
                {loading ? <Loader2 className="animate-spin w-4 h-4" /> : <ChevronRight className="w-5 h-5" />}
              </Button>
            </div>
            <div className="flex justify-between mt-4">
              <span className="text-[9px] text-muted-foreground uppercase font-bold tracking-widest">⌘+Enter to submit</span>
              <div className="flex gap-2">
                <Search className="w-3 h-3 text-muted-foreground cursor-pointer hover:text-white" />
                <Maximize2 className="w-3 h-3 text-muted-foreground cursor-pointer hover:text-white" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
