"use client";

import Link from "next/link";
import { Gauge, Search, Layers, PenLine, DollarSign, Newspaper, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home", icon: Gauge },
    { href: "/explore", label: "Explore", icon: Search },
    { href: "/price", label: "Price Predictor", icon: DollarSign },
    { href: "/compare", label: "Compare", icon: Layers },
    { href: "/news", label: "News", icon: Newspaper },
    { href: "/submit", label: "Submit Review", icon: PenLine },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded bg-primary flex items-center justify-center transition-transform group-hover:scale-110">
            <Gauge className="text-primary-foreground w-6 h-6" />
          </div>
          <span className="font-headline text-2xl font-bold tracking-tighter">
            GEAR<span className="text-primary">SCRIBE</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden xl:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
            >
              <link.icon className="w-4 h-4" />
              {link.label}
            </Link>
          ))}
          <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10 h-9">
            Sign In
          </Button>
        </div>

        {/* Mobile Nav */}
        <div className="xl:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-l border-white/10">
              <div className="flex flex-col gap-6 mt-12">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-headline font-semibold flex items-center gap-4 text-foreground hover:text-primary"
                  >
                    <link.icon className="w-6 h-6" />
                    {link.label}
                  </Link>
                ))}
                <Button className="mt-4 bg-primary text-primary-foreground">
                  Sign In
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
