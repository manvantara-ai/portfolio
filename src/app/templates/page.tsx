
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Layout, 
  Rocket, 
  Sparkles, 
  Monitor, 
  Smartphone, 
  Zap, 
  ArrowRight,
  ChevronRight,
  Layers,
  Globe,
  ShoppingCart,
  MessageSquare
} from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";

const TEMPLATES = [
  {
    id: "saas-pro",
    title: "SaaS Enterprise Dashboard",
    description: "Multi-tenant architecture with real-time analytics, user management, and subscription handling.",
    category: "Full Stack",
    image: "template-saas",
    icon: Layers,
    difficulty: "Advanced",
    tags: ["Auth", "Firestore", "Recharts"]
  },
  {
    id: "ai-vision",
    title: "AI Chat Workspace",
    description: "Clean, collaborative chat interface optimized for generative AI interactions and prompt engineering.",
    category: "AI Native",
    image: "template-ai",
    icon: MessageSquare,
    difficulty: "Intermediate",
    tags: ["Genkit", "Markdown", "Glassmorphism"]
  },
  {
    id: "vibe-shop",
    title: "Modern E-Commerce",
    description: "High-performance storefront with dynamic product pages, cart logic, and Stripe-ready flow.",
    category: "E-Commerce",
    image: "template-ecommerce",
    icon: ShoppingCart,
    difficulty: "Intermediate",
    tags: ["Payments", "Images", "SEO"]
  },
  {
    id: "dev-nexus",
    title: "Developer Portfolio",
    description: "Minimalist, high-impact portfolio with blog integration and interactive project showcases.",
    category: "Personal",
    image: "template-portfolio",
    icon: Monitor,
    difficulty: "Beginner",
    tags: ["Next.js", "Motion", "Tailwind"]
  }
];

export default function TemplatesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#020202]">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-16">
        <header className="max-w-4xl mb-20">
          <Badge variant="outline" className="mb-6 border-primary/40 text-primary px-4 py-2 font-bold tracking-[0.3em] bg-primary/5 rounded-full uppercase text-[10px]">
            <Zap className="w-3 h-3 mr-2" /> Blueprint Repository
          </Badge>
          <h1 className="text-6xl md:text-8xl font-headline font-bold leading-tight mb-8 tracking-tighter uppercase text-white">
            PROJECT<br />
            <span className="text-primary italic">BLUEPRINTS.</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
            Skip the boilerplate. Choose a high-performance foundation and let the Vibe Engine scaffold your architecture in seconds.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {TEMPLATES.map((tpl) => {
            const templateImage = PlaceHolderImages.find(img => img.id === tpl.image);
            return (
              <Card key={tpl.id} className="group glass-panel border-white/5 hover:border-primary/20 transition-all duration-500 overflow-hidden flex flex-col">
                <div className="relative h-64 overflow-hidden">
                  {templateImage && (
                    <Image 
                      src={templateImage.imageUrl} 
                      alt={tpl.title} 
                      fill 
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      data-ai-hint={templateImage.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-transparent to-transparent opacity-80" />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-primary/20 text-primary border-primary/20 backdrop-blur-md uppercase text-[9px] font-bold tracking-widest px-3 py-1">
                      {tpl.category}
                    </Badge>
                  </div>
                </div>
                
                <CardHeader className="pt-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-xl bg-white/5 border border-white/10 group-hover:bg-primary/10 group-hover:border-primary/20 transition-colors">
                      <tpl.icon className="w-5 h-5 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-headline font-bold uppercase tracking-tight group-hover:text-primary transition-colors">{tpl.title}</CardTitle>
                  </div>
                  <CardDescription className="text-muted-foreground text-sm leading-relaxed min-h-[48px]">
                    {tpl.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col justify-end">
                  <div className="flex flex-wrap gap-2 mb-8">
                    {tpl.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="bg-white/5 text-[9px] font-mono border-white/5 text-muted-foreground">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between border-t border-white/5 pt-6">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Difficulty: <span className="text-white italic">{tpl.difficulty}</span></span>
                    <Button asChild size="sm" className="bg-primary text-primary-foreground font-bold rounded-xl group-hover:scale-105 transition-transform">
                      <Link href={`/studio?template=${tpl.id}`}>
                        OPEN IN STUDIO <ArrowRight className="ml-2 w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Community / GitHub CTA */}
        <section className="p-16 rounded-[4rem] bg-white/[0.02] border border-white/5 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl font-headline font-bold mb-6 uppercase tracking-tighter">Have a Custom Vision?</h2>
            <p className="text-muted-foreground text-lg mb-12 max-w-xl mx-auto">
              Open the Studio IDE and describe your project in natural language. The Vibe Engine will create a unique template for you.
            </p>
            <Button asChild size="lg" variant="outline" className="h-16 px-12 border-white/10 text-xl font-bold rounded-2xl bg-white/5 hover:bg-white/10">
              <Link href="/studio">START FROM SCRATCH</Link>
            </Button>
          </div>
          <Sparkles className="absolute -bottom-10 -left-10 w-40 h-40 text-primary/10 -rotate-12" />
          <Globe className="absolute -top-10 -right-10 w-40 h-40 text-accent/10 rotate-12" />
        </section>
      </main>
    </div>
  );
}
