"use client";

import Link from "next/link";
import { Sparkles, Terminal, Code2, Layout, User, LogOut, Menu, Rocket, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { useAuth, useUser } from "@/firebase";
import { signInWithPopup, GoogleAuthProvider, signOut } from "firebase/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const auth = useAuth();
  const { user } = useUser();
  const logo = PlaceHolderImages.find(img => img.id === 'manvantara-logo');

  const navLinks = [
    { href: "/studio", label: "Studio IDE", icon: Code2 },
    { href: "/assistant", label: "AI Assistant", icon: Bot },
    { href: "/templates", label: "Templates", icon: Layout },
    { href: "/docs", label: "Documentation", icon: Terminal },
  ];

  const handleSignIn = async () => {
    if (!auth) return;
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (error) {
      console.error("Sign in error:", error);
    }
  };

  const handleSignOut = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 overflow-hidden rounded-xl bg-white border border-border p-1.5 shadow-sm transition-transform group-hover:scale-105">
            {logo && (
              <Image 
                src={logo.imageUrl} 
                alt="Manvantara Logo" 
                fill 
                className="object-contain p-1"
                priority
              />
            )}
          </div>
          <span className="font-headline text-xl font-bold tracking-tighter text-foreground uppercase">
            MANVANTARA<span className="text-primary italic">STUDIO</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden xl:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
            >
              <link.icon className="w-3.5 h-3.5" />
              {link.label}
            </Link>
          ))}
          
          <div className="h-4 w-[1px] bg-border mx-2" />

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8 border border-primary/20">
                    <AvatarImage src={user.photoURL || ""} alt={user.displayName || ""} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {user.displayName?.charAt(0) || <User className="w-4 h-4" />}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-white border-border text-foreground" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.displayName}</p>
                    <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-border" />
                <DropdownMenuItem asChild className="focus:bg-secondary focus:text-foreground">
                  <Link href="/settings">Studio Preferences</Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleSignOut} className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Exit Session</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button 
              onClick={handleSignIn}
              variant="default" 
              className="bg-primary text-primary-foreground font-bold h-9 px-6 rounded-xl text-xs uppercase tracking-widest shadow-md hover:shadow-lg transition-all"
            >
              Start Session
            </Button>
          )}
        </div>

        {/* Mobile Nav */}
        <div className="xl:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-foreground">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-l border-border">
              <SheetHeader className="text-left mb-6">
                <SheetTitle className="text-foreground uppercase tracking-widest text-sm">Navigation Menu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-headline font-semibold flex items-center gap-4 text-foreground hover:text-primary"
                  >
                    <link.icon className="w-6 h-6 text-primary" />
                    {link.label}
                  </Link>
                ))}
                
                {user ? (
                  <Button onClick={handleSignOut} variant="destructive" className="mt-4 w-full rounded-xl">
                    End Session
                  </Button>
                ) : (
                  <Button onClick={handleSignIn} className="mt-4 bg-primary text-primary-foreground w-full rounded-xl">
                    Start Session
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
