"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Sparkles, Code2, Rocket, Cpu, ChevronRight, Github, Bot } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const logo = PlaceHolderImages.find(img => img.id === "manvantara-logo");

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden py-20">
        <div className="absolute inset-0 bg-gradient-to-tr from-secondary/50 via-background to-background" />
        <div className="absolute top-[20%] right-[10%] w-[40rem] h-[40rem] bg-primary/5 rounded-full blur-[100px] -z-10 animate-pulse" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl">
            <Badge variant="outline" className="mb-6 border-primary/20 text-primary px-4 py-2 font-bold tracking-[0.3em] bg-primary/5 rounded-full uppercase text-[10px] animate-in fade-in slide-in-from-left-4 duration-500">
              <Sparkles className="w-3 h-3 mr-2" /> Powered by Manvantara AI
            </Badge>
            
            <div className="flex flex-col md:flex-row md:items-center gap-8 mb-12">
              <div className="relative w-24 h-24 md:w-32 md:h-32 shrink-0 architect-shadow rounded-[2rem] bg-white p-4 border border-border animate-in zoom-in-95 duration-700">
                {logo && (
                  <Image 
                    src={logo.imageUrl} 
                    alt="Manvantara Logo" 
                    fill 
                    className="object-contain p-4"
                    priority
                  />
                )}
              </div>
              <h1 className="text-5xl md:text-8xl font-headline font-bold leading-[0.9] tracking-tighter uppercase text-foreground sand-glow">
                MANVANTARA<br />
                <span className="text-primary italic">STUDIO.</span>
              </h1>
            </div>

            <p className="text-xl md:text-3xl text-muted-foreground mb-12 max-w-3xl leading-relaxed font-medium">
              The Architectural workspace for Natural Language Engineering. Move from abstract intent to professional full-stack implementation in seconds.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="h-16 px-10 bg-primary hover:bg-primary/90 text-primary-foreground text-xl font-bold rounded-2xl architect-shadow transition-all hover:scale-105 active:scale-95">
                <Link href="/studio">Open Studio IDE</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-16 px-10 border-border text-lg font-bold rounded-2xl bg-white/50 hover:bg-white shadow-sm hover:shadow-md transition-all">
                <Link href="/assistant">
                  <Bot className="w-5 h-5 mr-2" /> Talk to AI Assistant
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Bento */}
      <section className="py-24 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* AI Composer */}
          <div className="md:col-span-8 glass-panel p-10 md:p-16 rounded-[3rem] relative overflow-hidden group border-primary/10 hover:border-primary/20 transition-all">
            <div className="relative z-10 max-w-lg">
              <Rocket className="text-primary w-12 h-12 mb-8" />
              <h3 className="text-4xl md:text-6xl font-headline font-bold mb-6 text-foreground uppercase tracking-tighter">Vibe Composer</h3>
              <p className="text-muted-foreground text-lg md:text-xl mb-12 leading-relaxed font-medium">
                Describe high-level architectural intent—like enterprise dashboards or AI interfaces—and watch as the engine scaffolds your entire directory.
              </p>
              <Button asChild size="lg" className="h-14 px-8 font-bold bg-foreground text-background hover:bg-primary hover:text-white transition-colors rounded-xl">
                <Link href="/studio">START COMPOSING</Link>
              </Button>
            </div>
            <Code2 className="absolute -right-20 -bottom-20 w-[30rem] h-[30rem] text-primary/5 -rotate-12 group-hover:rotate-0 transition-transform duration-1000" />
          </div>

          {/* Live Preview */}
          <div className="md:col-span-4 glass-panel p-10 md:p-12 rounded-[3rem] border-border flex flex-col justify-between group bg-white/50 hover:border-accent/30 transition-all">
            <div>
              <Cpu className="text-accent w-12 h-12 mb-8" />
              <h3 className="text-3xl md:text-4xl font-headline font-bold mb-4 uppercase text-foreground">Reactive Runtime</h3>
              <p className="text-muted-foreground text-lg leading-relaxed font-medium">
                Experience instant feedback with our reactive preview engine. Every AI change is transpiled and rendered in real-time.
              </p>
            </div>
            <div className="mt-12 space-y-4">
              <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                <div className="h-full w-4/5 bg-primary animate-pulse" />
              </div>
              <div className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest flex justify-between">
                <span>Syncing Neural Link...</span>
                <span className="text-primary">82%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-20 border-y border-border bg-secondary/20">
        <div className="container mx-auto px-4 flex flex-col items-center">
          <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground mb-12">Engineered on a High-Performance Stack</div>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
             {['NEXT_JS_15', 'GENKIT_AI', 'FIREBASE_V4', 'SHADCN_UI', 'TAILWIND_CSS'].map((stack, i) => (
               <div key={i} className="text-xl font-bold tracking-tighter italic font-headline">{stack}</div>
             ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 container mx-auto px-4 border-t border-border mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
             <div className="relative w-8 h-8 rounded-lg bg-white border border-border p-1 shadow-sm">
               {logo && <Image src={logo.imageUrl} alt="Logo" fill className="object-contain p-1" />}
             </div>
             <span className="font-headline font-bold uppercase tracking-tight">Manvantara Studio v4.0</span>
          </div>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
             <Link href="/terms" className="hover:text-primary transition-colors">Terms</Link>
             <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
             <Link href="https://github.com" className="flex items-center gap-2 hover:text-primary transition-colors">
               <Github className="w-3 h-3" /> GitHub
             </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
