import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ChevronRight, Zap, Shield, Cpu, TrendingUp, Gauge } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-car");

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover opacity-40"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-6xl md:text-8xl font-headline font-bold leading-none mb-6">
              THE <span className="text-primary accent-glow">INTELLIGENT</span><br />
              DRIVE STARTS HERE
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-xl">
              Distilling thousands of automotive reviews into a single AI-powered truth. 
              Precision analysis for every make, model, and year.
            </p>
            
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input 
                  placeholder="Enter car make and model (e.g. Tesla Model 3 2024)..." 
                  className="pl-12 h-14 bg-white/5 border-white/10 text-lg focus:ring-primary"
                />
              </div>
              <Button size="lg" className="h-14 px-8 bg-primary hover:bg-primary/90 text-primary-foreground text-lg">
                Analyze Model
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Stats Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-16">
            <h2 className="text-3xl font-headline font-bold mb-2">PRECISION INSIGHTS</h2>
            <div className="w-20 h-1 bg-primary" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[250px]">
            {/* Feature 1: AI Consensus */}
            <div className="md:col-span-8 glass-panel p-8 rounded-2xl flex flex-col justify-between group cursor-pointer hover:border-primary/40 transition-all">
              <div>
                <Cpu className="text-accent w-10 h-10 mb-4" />
                <h3 className="text-2xl font-headline font-bold mb-2">AI Consensus Tool</h3>
                <p className="text-muted-foreground max-w-lg">
                  Leverage GenAI to scan thousands of user testimonials. Get structured pros, cons, and maintenance forecasts in seconds.
                </p>
              </div>
              <Link href="/explore" className="inline-flex items-center text-accent font-semibold hover:gap-2 transition-all">
                Try Analyzer <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Feature 2: Trending */}
            <div className="md:col-span-4 bg-primary p-8 rounded-2xl flex flex-col justify-between cobalt-glow">
              <TrendingUp className="text-primary-foreground w-10 h-10" />
              <div>
                <h3 className="text-2xl font-headline font-bold mb-2 text-primary-foreground">Trending Models</h3>
                <p className="text-primary-foreground/80">
                  Most analyzed vehicles this week.
                </p>
              </div>
            </div>

            {/* Feature 3: Specs */}
            <div className="md:col-span-4 glass-panel p-8 rounded-2xl flex flex-col justify-center items-center text-center gap-4">
              <Zap className="text-accent w-12 h-12" />
              <h3 className="text-xl font-headline font-bold">Dynamic Specs</h3>
              <p className="text-sm text-muted-foreground">High-fidelity technical sheets for every enthusiast.</p>
            </div>

            {/* Feature 4: Comparisons */}
            <div className="md:col-span-8 glass-panel p-8 rounded-2xl flex items-center gap-8 group cursor-pointer hover:border-accent/40 transition-all overflow-hidden relative">
              <div className="flex-1">
                <h3 className="text-3xl font-headline font-bold mb-2">Side-by-Side Comparative AI</h3>
                <p className="text-muted-foreground">
                  Select two vehicles for deep technical trade-offs and specific component life-cycle forecasts.
                </p>
                <Link href="/compare" className="inline-flex mt-6 bg-accent text-accent-foreground px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest">
                  Start Comparison
                </Link>
              </div>
              <div className="hidden lg:block w-1/3 h-full relative">
                 <Image 
                    src={PlaceHolderImages[1].imageUrl} 
                    alt="Compare" 
                    fill 
                    className="object-cover rounded-xl"
                    data-ai-hint="car comparison"
                 />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-12 border-t border-white/5 bg-black">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Gauge className="text-primary w-6 h-6" />
            <span className="font-headline text-xl font-bold tracking-tighter uppercase">
              GEARScribe
            </span>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground font-medium">
            <Link href="#" className="hover:text-foreground transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Terms</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Support</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Contact</Link>
          </div>
          <p className="text-xs text-muted-foreground">
            © 2024 GearScribe AI. All technical data is synthetic or aggregated for demonstration purposes.
          </p>
        </div>
      </footer>
    </div>
  );
}
