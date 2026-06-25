
"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ChevronRight, Sparkles, Terminal, Video, Code, ArrowUpRight, Play, Layers } from "lucide-react";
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

  const featuredTutorials = [
    { id: "1", title: "Mastering Next.js 15 App Router", author: "Sarah Dev", tags: ["NextJS", "React"], image: PlaceHolderImages[1].imageUrl },
    { id: "2", title: "Full-Stack Python with FastAPI", author: "John Code", tags: ["Python", "FastAPI"], image: PlaceHolderImages[2].imageUrl },
    { id: "3", title: "Cybersecurity Essentials 2024", author: "Alex Hack", tags: ["Security", "Linux"], image: PlaceHolderImages[3].imageUrl },
  ];

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!searchQuery.trim()) return;
    router.push(`/tutorials?q=${encodeURIComponent(searchQuery)}`);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover opacity-30 scale-105"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <Badge variant="outline" className="mb-6 border-primary text-primary px-4 py-1.5 font-bold tracking-widest bg-primary/10">
              <Sparkles className="w-3 h-3 mr-2" /> NEW: AI PAIR PROGRAMMING SESSIONS
            </Badge>
            <h1 className="text-6xl md:text-9xl font-headline font-bold leading-[0.9] mb-8 tracking-tighter uppercase">
              Stream. Code.<br />
              <span className="text-primary accent-glow">Deploy.</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl leading-relaxed">
              Professional video tutorials for the next generation of full-stack engineers. Guided by AI.
            </p>
            
            <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 max-w-2xl">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search frameworks, languages, or concepts..." 
                  className="pl-12 h-16 bg-white/5 border-white/10 text-lg rounded-xl focus:ring-primary"
                />
              </div>
              <Button type="submit" size="lg" className="h-16 px-10 bg-primary hover:bg-primary/90 text-primary-foreground text-xl font-bold rounded-xl shadow-2xl">
                Explore Lessons
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Featured Lessons */}
      <section className="py-24 bg-white/[0.02]">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-5xl font-headline font-bold mb-4 uppercase tracking-tighter">LATEST TUTORIALS</h2>
              <p className="text-muted-foreground text-lg">Fresh repositories, updated for 2025 development standards.</p>
            </div>
            <Button asChild variant="ghost" className="text-primary hover:text-white group text-lg font-bold">
              <Link href="/tutorials">
                See All Lessons <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredTutorials.map((tutorial, i) => (
              <Card key={i} className="glass-panel border-white/5 overflow-hidden group hover:border-primary/40 transition-all rounded-3xl">
                <div className="aspect-video relative overflow-hidden">
                  <Image src={tutorial.image} alt={tutorial.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-2xl scale-75 group-hover:scale-100 transition-transform">
                      <Play className="fill-current" />
                    </div>
                  </div>
                </div>
                <CardContent className="p-8">
                  <div className="flex gap-2 mb-4">
                    {tutorial.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="bg-white/5 text-xs">{tag}</Badge>
                    ))}
                  </div>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors leading-tight">{tutorial.title}</h3>
                  <p className="text-sm text-muted-foreground mb-6">by {tutorial.author}</p>
                  <Button asChild className="w-full h-12 rounded-xl font-bold" variant="outline">
                    <Link href={`/tutorials/${tutorial.id}`}>
                      START LESSON <ArrowUpRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Bento */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* AI Tutor */}
            <div className="md:col-span-8 bg-primary/10 border border-primary/20 p-12 rounded-[2.5rem] relative overflow-hidden group">
              <div className="relative z-10 max-w-lg">
                <Sparkles className="text-primary w-12 h-12 mb-6" />
                <h3 className="text-5xl font-headline font-bold mb-6 text-white uppercase tracking-tighter">AI-POWERED ADVISOR</h3>
                <p className="text-muted-foreground text-xl mb-10 leading-relaxed">
                  Stuck on a line of code? Our integrated AI analyzes the tutorial context and explains complex snippets in real-time.
                </p>
                <Button asChild size="lg" className="h-14 px-8 font-bold">
                  <Link href="/ai-tutor">LEARN ABOUT AI SESSIONS</Link>
                </Button>
              </div>
              <Code className="absolute -right-20 -bottom-20 w-[30rem] h-[30rem] text-primary/5 -rotate-12 group-hover:rotate-0 transition-transform duration-1000" />
            </div>

            {/* Cloud Playground */}
            <div className="md:col-span-4 glass-panel p-10 rounded-[2.5rem] border-accent/20 flex flex-col justify-between group">
              <div>
                <Terminal className="text-accent w-12 h-12 mb-6" />
                <h3 className="text-3xl font-headline font-bold mb-4 uppercase">CLOUD PLAYGROUND</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Run and test your code directly in the browser with pre-configured environments for every lesson.
                </p>
              </div>
              <Button variant="ghost" className="mt-10 p-0 text-accent hover:text-white font-bold text-lg group-hover:gap-2 transition-all">
                LAUNCH SANDBOX <ChevronRight className="w-5 h-5" />
              </Button>
            </div>

            {/* Roadmap */}
            <div className="md:col-span-12 glass-panel p-12 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-12 group">
              <div className="p-6 bg-white/5 rounded-3xl shrink-0">
                <Layers className="w-20 h-20 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-4xl font-headline font-bold mb-4 uppercase">CURATED ROADMAPS</h3>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Follow structured paths from absolute beginner to senior staff engineer. Verified by top industry experts.
                </p>
              </div>
              <Button className="h-16 px-12 rounded-2xl text-xl font-bold bg-white text-black hover:bg-primary hover:text-white transition-colors">
                EXPLORE PATHS
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-16 border-t border-white/5 bg-black">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-xs">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <Terminal className="text-primary w-8 h-8" />
              <span className="font-headline text-2xl font-bold tracking-tighter uppercase">
                DEVSTREAM
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Accelerating development careers through professional video education and AI-assisted learning.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
            <div className="space-y-4">
              <h4 className="font-bold uppercase tracking-widest text-xs text-primary">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/courses">Courses</Link></li>
                <li><Link href="/tutorials">Tutorials</Link></li>
                <li><Link href="/playground">Playground</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold uppercase tracking-widest text-xs text-primary">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/careers">Careers</Link></li>
                <li><Link href="/blog">Dev Blog</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold uppercase tracking-widest text-xs text-primary">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/help">Help Center</Link></li>
                <li><Link href="/privacy">Privacy</Link></li>
                <li><Link href="/terms">Terms</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© 2025 DevStream Education Inc.</p>
          <div className="flex gap-6">
            <span>Twitter</span>
            <span>GitHub</span>
            <span>Discord</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
