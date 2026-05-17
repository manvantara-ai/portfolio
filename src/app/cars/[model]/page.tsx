'use client';

import { useEffect, useState, use } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { getCarDetails, AiCarDetailsOutput } from '@/ai/flows/ai-car-details';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Gauge, 
  Zap, 
  Cpu, 
  Settings, 
  ChevronRight, 
  Loader2, 
  CheckCircle2, 
  AlertCircle,
  FileText,
  Layers
} from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function CarDetailPage({ params }: { params: Promise<{ model: string }> }) {
  const { model } = use(params);
  const decodedModel = decodeURIComponent(model);
  const [details, setDetails] = useState<AiCarDetailsOutput | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCarDetails({ carModel: decodedModel })
      .then(setDetails)
      .finally(() => setLoading(false));
  }, [decodedModel]);

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center gap-4">
          <Loader2 className="w-12 h-12 animate-spin text-primary" />
          <p className="font-mono text-muted-foreground animate-pulse">EXTRACTING TECHNICAL DATA...</p>
        </div>
      </div>
    );
  }

  if (!details) return null;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 flex-1">
        {/* Header Section */}
        <header className="mb-12">
          <Badge variant="outline" className="mb-4 border-primary text-primary">TECHNICAL DOSSIER</Badge>
          <h1 className="text-5xl md:text-7xl font-headline font-bold mb-4 uppercase">{details.modelName}</h1>
          <p className="text-2xl text-accent font-medium mb-6 italic">{details.tagline}</p>
          <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed">
            {details.description}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Specs Column */}
          <div className="lg:col-span-8 space-y-8">
            <Tabs defaultValue="specs" className="w-full">
              <TabsList className="bg-white/5 border border-white/10 p-1 h-12">
                <TabsTrigger value="specs" className="px-8 font-bold">SPECIFICATIONS</TabsTrigger>
                <TabsTrigger value="features" className="px-8 font-bold">FEATURES</TabsTrigger>
                <TabsTrigger value="variants" className="px-8 font-bold">VARIANTS</TabsTrigger>
              </TabsList>

              <TabsContent value="specs" className="mt-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: 'Engine/Motor', value: details.specs.engine, icon: Cpu },
                    { label: 'Power', value: details.specs.power, icon: Zap },
                    { label: 'Torque', value: details.specs.torque, icon: Settings },
                    { label: '0-60 mph', value: details.specs.acceleration, icon: Gauge },
                    { label: 'Top Speed', value: details.specs.topSpeed, icon: Gauge },
                    { label: 'Fuel/Energy', value: details.specs.fuelType, icon: Zap },
                    { label: 'Transmission', value: details.specs.transmission, icon: Layers },
                    { label: 'Drivetrain', value: details.specs.driveType, icon: Settings },
                  ].map((spec, i) => (
                    <Card key={i} className="glass-panel border-white/5">
                      <CardContent className="p-6">
                        <spec.icon className="w-5 h-5 text-primary mb-3" />
                        <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">{spec.label}</div>
                        <div className="text-sm font-semibold text-foreground truncate">{spec.value}</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="features" className="mt-8">
                <Card className="glass-panel">
                  <CardHeader>
                    <CardTitle className="text-xl font-headline flex items-center gap-2">
                      <CheckCircle2 className="text-primary w-5 h-5" />
                      KEY EQUIPMENT
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {details.keyFeatures.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-muted-foreground">
                          <ChevronRight className="w-4 h-4 text-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="variants" className="mt-8">
                <div className="space-y-4">
                  {details.variants.map((variant, i) => (
                    <Card key={i} className="glass-panel hover:border-primary/30 transition-all">
                      <CardContent className="p-6 flex justify-between items-center">
                        <div>
                          <div className="text-xl font-bold">{variant.name}</div>
                          <div className="text-sm text-muted-foreground">{variant.highlights}</div>
                        </div>
                        <div className="text-2xl font-headline font-bold text-accent">{variant.price}</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>

            {/* Verdict Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="glass-panel border-accent/20 bg-accent/5">
                <CardHeader>
                  <CardTitle className="text-lg font-headline flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                    THE HIGHLIGHTS
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {details.pros.map((pro, i) => (
                      <li key={i} className="text-sm text-muted-foreground">• {pro}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="glass-panel border-destructive/20 bg-destructive/5">
                <CardHeader>
                  <CardTitle className="text-lg font-headline flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-destructive" />
                    CONSIDERATIONS
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {details.cons.map((con, i) => (
                      <li key={i} className="text-sm text-muted-foreground">• {con}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Sidebar / Actions */}
          <div className="lg:col-span-4 space-y-6">
            <Card className="glass-panel border-primary/20">
              <CardHeader>
                <CardTitle className="text-lg font-headline">QUICK ACTIONS</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <button className="w-full flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all border border-white/5">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-primary" />
                    <span className="font-bold">DOWNLOAD BROCHURE</span>
                  </div>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button className="w-full flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all border border-white/5">
                  <div className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-accent" />
                    <span className="font-bold">BOOK TEST DRIVE</span>
                  </div>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </CardContent>
            </Card>

            <div className="p-8 rounded-2xl bg-primary/10 border border-primary/20">
              <h4 className="font-bold mb-2">AI ADVISOR NOTE</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The {details.modelName} represents a significant {details.specs.fuelType.toLowerCase() === 'electric' ? 'shift in electrification' : 'evolution in performance'}. Based on current market trends, this vehicle holds a high reliability forecast compared to its immediate peers.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
