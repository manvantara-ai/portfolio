"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ChevronRight, Sparkles, Terminal, Code2, Play, Layout, Command, Cpu, Rocket } from "lucide-react";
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
      <section className="relative h-[95vh] flex items-center overflow-hidden">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt="Hero Background"
            fill
            className="object-cover opacity-30 scale-110 blur-[2px]"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#020202]/80 to-[#020202]" />
        
        <div className="container mx-auto px-4 relative z-10 text-center md:text-left">
          <div className="max-w-5xl">
            <Badge variant="outline" className="mb-6 border-primary/40 text-primary px-4 py-2 font-bold tracking-[0.3em] bg-primary/5 rounded-full uppercase text-[10px]">
              <Sparkles className="w-3 h-3 mr-2" /> The Vibe Coding Revolution
            </Badge>
            <h1 className="text-7xl md:text-[10rem] font-headline font-bold leading-[0.85] mb-8 tracking-tighter uppercase text-white accent-glow">
              NATURAL<br />
              <span className="text-primary italic">INTELLIGENCE.</span>
            </h1>
            <p className="text-xl md:text-3xl text-muted-foreground mb-12 max-w-3xl leading-relaxed">
              Experience the world's first AI-Native Workspace. Stop typing code, start communicating intent. Welcome to DevStream.
            </p>
            
            <div className="flex flex-col md:flex-row gap-6">
              <Button asChild size="lg" className="h-18 px-12 bg-primary hover:bg-primary/90 text-primary-foreground text-2xl font-bold rounded-2xl shadow-2xl transition-all hover:scale-105">
                <Link href="/tutorials/1">Launch Workspace</Link>
              </Button>
              <Button variant="outline" size="lg" className="h-18 px-12 border-white/10 text-xl font-bold rounded-2xl bg-white/5 hover:bg-white/10">
                View Intelligence Report
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Bento */}
      <section className="py-24 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* AI Composer */}
          <div className="md:col-span-8 glass-panel p-16 rounded-[3rem] relative overflow-hidden group border-primary/20 bg-primary/5">
            <div className="relative z-10 max-w-lg">
              <Rocket className="text-primary w-14 h-14 mb-8" />
              <h3 className="text-6xl font-headline font-bold mb-6 text-white uppercase tracking-tighter">Vibe Composer</h3>
              <p className="text-muted-foreground text-xl mb-12 leading-relaxed">
                A project-aware agent that understands your "vibe." Describe architectural changes in plain English and watch the workspace evolve.
              </p>
              <Button asChild size="lg" className="h-14 px-10 font-bold bg-white text-black hover:bg-primary hover:text-white transition-colors">
                <Link href="/tutorials/1">OPEN COMPOSER</Link>
              </Button>
            </div>
            <Code2 className="absolute -right-20 -bottom-20 w-[40rem] h-[40rem] text-primary/5 -rotate-12 group-hover:rotate-0 transition-transform duration-1000" />
          </div>

          {/* Performance Analysis */}
          <div className="md:col-span-4 glass-panel p-12 rounded-[3rem] border-white/5 flex flex-col justify-between group bg-white/5">
            <div>
              <Cpu className="text-accent w-14 h-14 mb-8" />
              <h3 className="text-4xl font-headline font-bold mb-4 uppercase text-white">Full-Stack Context</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                The Composer isn't just a chatbot; it's an engineer that reads your entire directory structure and dependency graph.
              </p>
            </div>
            <div className="mt-12 space-y-4">
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full w-4/5 bg-primary animate-pulse" />
              </div>
              <div className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest flex justify-between">
                <span>Parsing Project Root...</span>
                <span className="text-primary">82%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-20 border-y border-white/5 bg-white/[0.01]">
        <div className="container mx-auto px-4 flex flex-col items-center">
          <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground mb-12">Engineered for the elite</div>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
             <div className="text-2xl font-bold tracking-tighter italic">VIBE_CORE</div>
             <div className="text-2xl font-bold tracking-tighter italic">NEXT_JS_15</div>
             <div className="text-2xl font-bold tracking-tighter italic">GENKIT_AI</div>
             <div className="text-2xl font-bold tracking-tighter italic">SHADCN_PRO</div>
             <div className="text-2xl font-bold tracking-tighter italic">FIREBASE_EXT</div>
          </div>
        </div>
      </section>
    </div>
  );
}
