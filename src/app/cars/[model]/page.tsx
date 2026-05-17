import { Metadata } from 'next';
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
  CheckCircle2, 
  AlertCircle,
  FileText,
  Layers,
  ArrowLeft,
  Share2,
  Calculator
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CarReviews } from '@/components/cars/CarReviews';

type Props = {
  params: Promise<{ model: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { model } = await params;
  const decodedModel = decodeURIComponent(model);
  try {
    const details = await getCarDetails({ carModel: decodedModel });
    return {
      title: details.seo.metaTitle,
      description: details.seo.metaDescription,
      keywords: details.seo.keywords.join(', '),
      openGraph: {
        title: details.seo.metaTitle,
        description: details.seo.metaDescription,
        type: 'website',
      },
    };
  } catch (error) {
    return {
      title: `${decodedModel} Technical Specifications | GearScribe`,
    };
  }
}

export default async function CarDetailPage({ params }: Props) {
  const { model } = await params;
  const decodedModel = decodeURIComponent(model);
  const details = await getCarDetails({ carModel: decodedModel });
  const heroImage = PlaceHolderImages.find(img => img.id === 'car-action') || PlaceHolderImages[0];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    'name': details.modelName,
    'description': details.description,
    'brand': {
      '@type': 'Brand',
      'name': details.modelName.split(' ')[0],
    },
    'offers': {
      '@type': 'AggregateOffer',
      'priceCurrency': 'USD',
      'offerCount': details.variants.length.toString(),
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden">
        <Image 
          src={heroImage.imageUrl} 
          alt={details.modelName} 
          fill 
          className="object-cover opacity-60" 
          priority
          data-ai-hint={heroImage.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        
        <div className="container mx-auto px-4 absolute bottom-12 left-0 right-0 z-10">
          <Link href="/explore" className="inline-flex items-center gap-2 text-primary hover:text-white transition-colors mb-8 font-bold text-sm uppercase tracking-widest">
            <ArrowLeft className="w-4 h-4" /> Back to Intelligence
          </Link>
          <div className="max-w-4xl">
            <Badge variant="outline" className="mb-4 border-primary text-primary bg-primary/10 px-4 py-1">REAL-TIME TELEMETRY</Badge>
            <h1 className="text-5xl md:text-8xl font-headline font-bold mb-4 uppercase tracking-tighter accent-glow">{details.modelName}</h1>
            <p className="text-xl md:text-3xl text-accent font-medium mb-6 italic max-w-2xl leading-tight">{details.tagline}</p>
          </div>
        </div>
      </section>
      
      <main className="container mx-auto px-4 py-16 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* SEO Description */}
            <section className="prose prose-invert max-w-none">
              <h2 className="text-3xl font-headline font-bold mb-6 flex items-center gap-3">
                <span className="w-1.5 h-8 bg-primary rounded-full" />
                EXECUTIVE OVERVIEW
              </h2>
              <div className="text-muted-foreground text-lg leading-relaxed space-y-4">
                {details.description.split('\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </section>

            <Tabs defaultValue="specs" className="w-full">
              <TabsList className="bg-white/5 border border-white/10 p-1 h-14 w-full justify-start overflow-x-auto">
                <TabsTrigger value="specs" className="px-8 font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">SPECIFICATIONS</TabsTrigger>
                <TabsTrigger value="features" className="px-8 font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">CORE FEATURES</TabsTrigger>
                <TabsTrigger value="variants" className="px-8 font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">MARKET VARIANTS</TabsTrigger>
              </TabsList>

              <TabsContent value="specs" className="mt-8 animate-in fade-in duration-500">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: 'Engine/Motor', value: details.specs.engine, icon: Cpu },
                    { label: 'Max Power', value: details.specs.power, icon: Zap },
                    { label: 'Peak Torque', value: details.specs.torque, icon: Settings },
                    { label: '0-60 MPH', value: details.specs.acceleration, icon: Gauge },
                    { label: 'Top Speed', value: details.specs.topSpeed, icon: Gauge },
                    { label: 'Energy Type', value: details.specs.fuelType, icon: Zap },
                    { label: 'Transmission', value: details.specs.transmission, icon: Layers },
                    { label: 'Efficiency', value: details.specs.efficiency, icon: Settings },
                  ].map((spec, i) => (
                    <Card key={i} className="glass-panel border-white/5 hover:border-primary/20 transition-all">
                      <CardContent className="p-6">
                        <spec.icon className="w-5 h-5 text-primary mb-3" />
                        <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">{spec.label}</div>
                        <div className="text-sm font-bold text-foreground truncate">{spec.value}</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="features" className="mt-8">
                <Card className="glass-panel border-white/5">
                  <CardHeader>
                    <CardTitle className="text-xl font-headline flex items-center gap-2">
                      <CheckCircle2 className="text-primary w-5 h-5" />
                      STANDARD EQUIPMENT
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                      {details.keyFeatures.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-muted-foreground border-b border-white/5 pb-2">
                          <ChevronRight className="w-4 h-4 text-primary" />
                          <span className="font-medium">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="variants" className="mt-8">
                <div className="space-y-4">
                  {details.variants.map((variant, i) => (
                    <Card key={i} className="glass-panel hover:border-primary/30 transition-all group">
                      <CardContent className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                          <div className="text-2xl font-bold group-hover:text-primary transition-colors">{variant.name}</div>
                          <div className="text-sm text-muted-foreground">{variant.highlights}</div>
                        </div>
                        <div className="text-3xl font-headline font-bold text-accent whitespace-nowrap">{variant.price}</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>

            {/* User Reviews Section */}
            <section className="pt-8">
              <CarReviews carModel={decodedModel} />
            </section>

            {/* Verdict Section */}
            <div className="p-10 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-2xl font-headline font-bold mb-4 uppercase flex items-center gap-3">
                <FileText className="w-6 h-6 text-primary" />
                THE GEARSCRIBE VERDICT
              </h3>
              <p className="text-xl text-muted-foreground italic leading-relaxed">
                "{details.verdict}"
              </p>
            </div>
          </div>

          {/* Sidebar / Actions */}
          <div className="lg:col-span-4 space-y-8">
            <Card className="glass-panel border-primary/20 sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg font-headline">ENTITY ACTIONS</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button asChild className="w-full h-14 justify-between group" variant="secondary">
                  <Link href="/tools/emi">
                    <div className="flex items-center gap-3">
                      <Calculator className="w-5 h-5 text-primary" />
                      <span className="font-bold">FINANCING OPTIONS</span>
                    </div>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button className="w-full h-14 justify-between group bg-primary/10 hover:bg-primary/20 border-primary/20" variant="outline">
                  <div className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-accent" />
                    <span className="font-bold">INQUIRE AVAILABILITY</span>
                  </div>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button className="w-full h-14 justify-between group" variant="ghost">
                  <div className="flex items-center gap-3">
                    <Share2 className="w-5 h-5 text-muted-foreground" />
                    <span className="font-bold">SHARE DOSSIER</span>
                  </div>
                </Button>
              </CardContent>
              <div className="p-6 pt-0">
                <div className="p-6 rounded-2xl bg-accent/5 border border-accent/20">
                  <h4 className="font-bold text-accent mb-2 text-sm uppercase tracking-widest flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    MARKET SENTIMENT
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Automotive aggregation indicates a <span className="text-white font-bold">Strong Buy</span> status for the {details.modelName}. Resale stability index remains 15% above category average.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
