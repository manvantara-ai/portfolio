"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { PenLine, CheckCircle2, Loader2, LogIn } from "lucide-react";
import { useFirestore, useUser, useAuth } from "@/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";

export default function SubmitReviewPage() {
  const { toast } = useToast();
  const db = useFirestore();
  const auth = useAuth();
  const { user, loading: userLoading } = useUser();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  // Form State
  const [carModel, setCarModel] = useState("");
  const [techRating, setTechRating] = useState([5]);
  const [comfortRating, setComfortRating] = useState([5]);
  const [driveRating, setDriveRating] = useState([5]);
  const [review, setReview] = useState("");

  const handleSignIn = async () => {
    if (!auth) return;
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (error) {
      console.error("Sign in error:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!carModel || !review || !user || !db) return;
    
    setLoading(true);
    try {
      const reviewsRef = collection(db, "reviews");
      await addDoc(reviewsRef, {
        userId: user.uid,
        userName: user.displayName,
        userPhoto: user.photoURL,
        carModel,
        techRating: techRating[0],
        comfortRating: comfortRating[0],
        driveRating: driveRating[0],
        content: review,
        createdAt: serverTimestamp(),
      });

      setSubmitted(true);
      toast({
        title: "Review Submitted",
        description: "Your data has been added to the GearScribe repository.",
      });
    } catch (error) {
      console.error("Error submitting review:", error);
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "Could not save your review. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 flex items-center justify-center container mx-auto px-4">
          <div className="max-w-md text-center">
            <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="text-primary w-10 h-10" />
            </div>
            <h1 className="text-4xl font-headline font-bold mb-4 uppercase">TRANSMISSION RECEIVED</h1>
            <p className="text-muted-foreground mb-8 text-lg">
              Your detailed technical profile has been saved. It will now influence our AI Consensus tool.
            </p>
            <Button variant="outline" onClick={() => setSubmitted(false)}>Submit Another Review</Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="container mx-auto px-4 py-12 flex-1">
        <div className="max-w-3xl mx-auto">
          <header className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <PenLine className="text-primary w-8 h-8" />
              <h1 className="text-4xl font-headline font-bold">STRUCTURED SUBMISSION</h1>
            </div>
            <p className="text-muted-foreground text-lg">
              Contribute your ownership data to the repository. Your technical perspective helps other enthusiasts.
            </p>
          </header>

          {!user ? (
            <Card className="glass-panel border-white/10 p-12 text-center">
              <div className="max-w-xs mx-auto space-y-6">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                  <PenLine className="text-muted-foreground w-8 h-8" />
                </div>
                <h2 className="text-2xl font-headline font-bold">SIGN IN TO CONTRIBUTE</h2>
                <p className="text-muted-foreground">
                  Authentication is required to verify ownership data and maintain repository integrity.
                </p>
                <Button onClick={handleSignIn} className="w-full h-14 font-bold" disabled={userLoading}>
                  {userLoading ? <Loader2 className="animate-spin" /> : <><LogIn className="mr-2" /> Sign In with Google</>}
                </Button>
              </div>
            </Card>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <Card className="glass-panel border-white/10">
                <CardHeader>
                  <CardTitle>VEHICLE IDENTIFICATION</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input 
                    value={carModel}
                    onChange={(e) => setCarModel(e.target.value)}
                    placeholder="Make, Model, and Year (e.g. 2023 Rivian R1S)" 
                    className="bg-white/5 border-white/10 h-14 text-lg"
                    required
                  />
                </CardContent>
              </Card>

              <Card className="glass-panel border-white/10">
                <CardHeader>
                  <CardTitle>TECHNICAL DIMENSIONS</CardTitle>
                </CardHeader>
                <CardContent className="space-y-12 py-8">
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Tech Stack & UX</label>
                      <span className="text-accent font-mono text-xl">{techRating[0]}/10</span>
                    </div>
                    <Slider value={techRating} onValueChange={setTechRating} max={10} step={1} className="py-2" />
                  </div>

                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Cabin Comfort & Noise</label>
                      <span className="text-accent font-mono text-xl">{comfortRating[0]}/10</span>
                    </div>
                    <Slider value={comfortRating} onValueChange={setComfortRating} max={10} step={1} className="py-2" />
                  </div>

                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Drivetrain & Dynamics</label>
                      <span className="text-accent font-mono text-xl">{driveRating[0]}/10</span>
                    </div>
                    <Slider value={driveRating} onValueChange={setDriveRating} max={10} step={1} className="py-2" />
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-panel border-white/10">
                <CardHeader>
                  <CardTitle>DETAILED ANALYSIS</CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea 
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                    placeholder="Describe your long-term experience, specific mechanical quirks, or software glitches..." 
                    className="bg-white/5 border-white/10 min-h-[200px] text-lg leading-relaxed p-6"
                    required
                  />
                </CardContent>
              </Card>

              <Button 
                type="submit" 
                disabled={loading}
                className="w-full h-16 text-xl font-headline font-bold bg-primary hover:bg-primary/90 text-primary-foreground cobalt-glow"
              >
                {loading ? <Loader2 className="animate-spin" /> : "PUBLISH TO REPOSITORY"}
              </Button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
