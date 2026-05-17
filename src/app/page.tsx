
"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ChevronRight, Zap, TrendingUp, Gauge, Car, DollarSign, Newspaper, ArrowUpRight } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-car");

  const categories = [
    { label: "SUV", icon: Car, href: "/explore?type=SUV" },
    { label: "Sedan", icon: Car, href: "/explore?type=Sedan" },
    { label: "Hatchback", icon: Car, href: "/explore?type=Hatchback" },
    { label: "Luxury", icon: Car, href: "/explore?type=Luxury" },
    { label: "EV", icon: Zap, href: "/explore?type=EV" },
  ];

  const featuredCars = [
    { name: "2024 Porsche Taycan Turbo S", desc: "The pinnacle of electric performance and luxury.", image: PlaceHolderImages[0].imageUrl },
    { name: "2024 Tesla Model S Plaid", desc: "Redefining acceleration and tech integration.", image: PlaceHolderImages[1].imageUrl },
    { name: "2024 BMW M5 Competition", desc: "The executive athlete with a twin-turbo heartbeat.", image: PlaceHolderImages[2].imageUrl },
    { name: "2024 Rivian R1S", desc: "Uncompromising electric adventure for the whole family.", image: PlaceHolderImages[3].imageUrl },
  ];

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!searchQuery.trim()) return;
    router.push(`/explore?q=${encodeURIComponent(searchQuery)}`);
  };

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
            </p>
            
            <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Analyze any car (e.g. BMW M3 2024)..." 
                  className="pl-12 h-14 bg-white/5 border-white/10 text-lg focus:ring-primary"
                />
              </div>
              <Button type="submit" size="lg" className="h-14 px-8 bg-primary hover:bg-primary/90 text-primary-foreground text-lg">
                Start Analysis
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Featured Dossiers */}
      <section className="py-24 bg-white/[0.02]">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-headline font-bold mb-4">FEATURED INTELLIGENCE</h2>
              <p className="text-muted-foreground">Deep technical dossiers on the world's most discussed vehicles.</p>
            </div>
            <Button asChild variant="ghost" className="text-primary hover:text-white group">
              <Link href="/explore">
                View All Analysis <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCars.map((car, i) => (
              <Card key={i} className="glass-panel border-white/5 overflow-hidden group hover:border-primary/40 transition-all">
                <div className="aspect-video relative overflow-hidden">
                  <Image src={car.image} alt={car.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{car.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{car.desc}</p>
                  <Button asChild size="sm" variant="outline" className="w-full border-primary/20 hover:bg-primary/10 text-primary">
                    <Link href={`/cars/${encodeURIComponent(car.name)}`}>
                      Technical Dossier <ArrowUpRight className="ml-2 w-3 h-3" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Feature Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Price Predictor */}
            <div className="md:col-span-4 glass-panel p-8 rounded-2xl flex flex-col justify-between hover:border-accent/40 transition-all group">
              <div>
                <DollarSign className="text-accent w-10 h-10 mb-4" />
                <h3 className="text-2xl font-headline font-bold mb-2 uppercase">Price Predictor</h3>
                <p className="text-muted-foreground text-sm">
                  Estimate on-road prices or used car values using our AI valuation engine.
                </p>
              </div>
              <Link href="/price" className="mt-6 inline-flex items-center text-accent font-bold hover:gap-2 transition-all">
                Check Value <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Comparison Tool */}
            <div className="md:col-span-8 bg-primary p-10 rounded-2xl flex flex-col md:flex-row items-center gap-10 cobalt-glow relative overflow-hidden group">
               <div className="flex-1 z-10">
                <h3 className="text-4xl font-headline font-bold mb-4 text-primary-foreground">SIDE-BY-SIDE ANALYSIS</h3>
                <p className="text-primary-foreground/80 mb-8 max-w-md leading-relaxed">
                  Deep technical trade-offs and maintenance forecasts for any two vehicles.
                </p>
                <Button asChild variant="secondary" className="font-bold">
                  <Link href="/compare">LAUNCH COMPARATOR</Link>
                </Button>
               </div>
               <TrendingUp className="absolute -right-10 -bottom-10 w-64 h-64 text-white/10 rotate-12 group-hover:rotate-0 transition-transform duration-700" />
            </div>

            {/* Auto Intel (News) */}
            <div className="md:col-span-12 glass-panel p-10 rounded-2xl flex items-center gap-10 hover:border-primary/40 transition-all">
              <div className="hidden md:block w-48 h-32 relative rounded-xl overflow-hidden grayscale group-hover:grayscale-0 transition-all">
                <Image src={PlaceHolderImages[2].imageUrl} alt="News" fill className="object-cover" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Newspaper className="w-5 h-5 text-primary" />
                  <span className="text-xs font-bold uppercase tracking-widest text-primary">Live Updates</span>
                </div>
                <h3 className="text-3xl font-headline font-bold mb-2">AUTOMOTIVE INTEL</h3>
                <p className="text-muted-foreground">Stay ahead with AI-curated news on the latest launches and tech shifts.</p>
              </div>
              <Button asChild variant="outline" className="h-12 border-primary/20 text-primary">
                <Link href="/news">READ FEED</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-12 border-t border-white/5 bg-black">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="flex items-center gap-2">
            <Gauge className="text-primary w-6 h-6" />
            <span className="font-headline text-xl font-bold tracking-tighter uppercase">
              GEARScribe
            </span>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground font-medium">
            <Link href="/explore" className="hover:text-foreground">Explore</Link>
            <Link href="/price" className="hover:text-foreground">Valuation</Link>
            <Link href="/compare" className="hover:text-foreground">Compare</Link>
            <Link href="/news" className="hover:text-foreground">News</Link>
          </div>
          <p className="text-xs text-muted-foreground">
            © 2024 GearScribe AI. All data is synthetic or aggregated.
          </p>
        </div>
      </footer>
    </div>
  );
}
