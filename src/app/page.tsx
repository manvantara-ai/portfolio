
"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ChevronRight, Sparkles, Terminal, Code2, Play, Layout, Command, Cpu } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const heroImage = PlaceHolderImages.find(img => img.id === "coding-hero");

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!searchQuery.trim()) return;
    router.push(`/tutorials?q=${encodeURIComponent(searchQuery)}`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#020202]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt="Hero Background"
            fill
            className="object-cover opacity-20"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#020202]/80 to-[#020202]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <Badge variant="outline" className="mb-6 border-primary/30 text-primary px-4 py-1.5 font-bold tracking-widest bg-primary/5 rounded-full">
              <Command className="w-3 h-3 mr-2" /> NEXT-GEN AI WORKSPACE
            </Badge>
            <h1 className="text-7xl md:text-9xl font-headline font-bold leading-[0.85] mb-8 tracking-tighter uppercase text-white">
              The AI-Native<br />
              <span className="text-primary accent-glow">Learning IDE.</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl leading-relaxed">
              Experience tutorials like never before. Watch coding sessions in a full-featured workspace with an AI Composer that codes with you.
            </p>
            
            <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 max-w-2xl">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Ask AI to find a workspace (e.g. 'Next.js 15 Auth')" 
                  className="pl-12 h-16 bg-white/5 border-white/10 text-lg rounded-2xl focus:ring-primary text-white"
                />
              </div>
              <Button type="submit" size="lg" className="h-16 px-10 bg-primary hover:bg-primary/90 text-primary-foreground text-xl font-bold rounded-2xl shadow-2xl">
                Open Workspace
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Feature Bento */}
      <section className="py-24 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* AI Composer */}
          <div className="md:col-span-8 glass-panel p-12 rounded-[2.5rem] relative overflow-hidden group border-primary/20 bg-primary/5">
            <div className="relative z-10 max-w-lg">
              <Sparkles className="text-primary w-12 h-12 mb-6" />
              <h3 className="text-5xl font-headline font-bold mb-6 text-white uppercase tracking-tighter italic">AI Composer</h3>
              <p className="text-muted-foreground text-xl mb-10 leading-relaxed">
                Cursor-inspired pair programming. Paste code from the video, and let AI refactor, fix, or expand it in your local workspace instantly.
              </p>
              <Button asChild size="lg" className="h-14 px-8 font-bold bg-white text-black hover:bg-primary hover:text-white transition-colors">
                <Link href="/tutorials/1">TRY THE WORKSPACE</Link>
              </Button>
            </div>
            <Code2 className="absolute -right-20 -bottom-20 w-[35rem] h-[35rem] text-primary/5 -rotate-12 group-hover:rotate-0 transition-transform duration-1000" />
          </div>

          {/* Performance Analysis */}
          <div className="md:col-span-4 glass-panel p-10 rounded-[2.5rem] border-white/5 flex flex-col justify-between group bg-white/5">
            <div>
              <Cpu className="text-accent w-12 h-12 mb-6" />
              <h3 className="text-3xl font-headline font-bold mb-4 uppercase text-white">Deep Analysis</h3>
              <p className="text-muted-foreground leading-relaxed">
                Get real-time insights into complexity, performance, and security for every code change suggested.
              </p>
            </div>
            <div className="mt-8 space-y-2">
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full w-2/3 bg-primary animate-pulse" />
              </div>
              <div className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Optimizing...</div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Workspaces */}
      <section className="py-24 bg-white/[0.01]">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-5xl font-headline font-bold text-white uppercase tracking-tighter">Active Workspaces</h2>
            <Button variant="ghost" className="text-primary hover:text-white font-bold">SEE ALL</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { id: "1", title: "Next.js 15 Streaming", level: "Expert" },
              { id: "2", title: "Genkit AI Agents", level: "Advanced" },
              { id: "3", title: "TypeScript Core", level: "Intermediate" }
            ].map((ws, i) => (
              <Card key={i} className="bg-black border-white/5 hover:border-primary/40 transition-all rounded-3xl group overflow-hidden">
                <CardContent className="p-8">
                  <Badge variant="outline" className="mb-4 border-white/10 text-muted-foreground uppercase text-[10px] tracking-widest">{ws.level}</Badge>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors uppercase">{ws.title}</h3>
                  <Button asChild className="w-full h-12 rounded-xl font-bold border-white/10" variant="outline">
                    <Link href={`/tutorials/${ws.id}`}>ENTER WORKSPACE <ChevronRight className="w-4 h-4 ml-2" /></Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
