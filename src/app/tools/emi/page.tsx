
"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Calculator, DollarSign, Percent, Calendar, PieChart } from "lucide-react";

export default function EMICalculatorPage() {
  const [amount, setAmount] = useState(50000);
  const [interest, setInterest] = useState(7.5);
  const [tenure, setTenure] = useState(5);
  const [monthlyEMI, setMonthlyEMI] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);

  useEffect(() => {
    const p = amount;
    const r = interest / 12 / 100;
    const n = tenure * 12;
    
    if (r === 0) {
      setMonthlyEMI(p / n);
      setTotalInterest(0);
      return;
    }

    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    setMonthlyEMI(emi);
    setTotalInterest((emi * n) - p);
  }, [amount, interest, tenure]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="container mx-auto px-4 py-12 flex-1">
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/20 rounded-lg">
              <Calculator className="text-primary w-6 h-6" />
            </div>
            <h1 className="text-4xl font-headline font-bold uppercase">FINANCE CALCULATOR</h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Calculate your monthly liability and total interest costs for any vehicle purchase.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Inputs */}
          <div className="lg:col-span-7 space-y-8">
            <Card className="glass-panel border-white/5">
              <CardContent className="p-8 space-y-10">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                      <DollarSign className="w-4 h-4" /> Loan Amount
                    </label>
                    <span className="text-2xl font-headline font-bold text-white">${amount.toLocaleString()}</span>
                  </div>
                  <Slider 
                    value={[amount]} 
                    onValueChange={(v) => setAmount(v[0])} 
                    max={250000} 
                    min={5000} 
                    step={1000} 
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                      <Percent className="w-4 h-4" /> Interest Rate (p.a)
                    </label>
                    <span className="text-2xl font-headline font-bold text-white">{interest}%</span>
                  </div>
                  <Slider 
                    value={[interest]} 
                    onValueChange={(v) => setInterest(v[0])} 
                    max={20} 
                    min={1} 
                    step={0.1} 
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                      <Calendar className="w-4 h-4" /> Tenure (Years)
                    </label>
                    <span className="text-2xl font-headline font-bold text-white">{tenure} Yrs</span>
                  </div>
                  <Slider 
                    value={[tenure]} 
                    onValueChange={(v) => setTenure(v[0])} 
                    max={10} 
                    min={1} 
                    step={1} 
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results Display */}
          <div className="lg:col-span-5">
            <Card className="glass-panel border-primary/20 bg-primary/5 h-full flex flex-col justify-center">
              <CardContent className="p-10 space-y-8 text-center">
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground mb-4">Estimated Monthly EMI</div>
                  <div className="text-6xl font-headline font-bold text-primary accent-glow">
                    ${Math.round(monthlyEMI).toLocaleString()}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 pt-8 border-t border-white/10">
                  <div>
                    <div className="text-[10px] font-bold uppercase text-muted-foreground mb-1">Principal</div>
                    <div className="text-lg font-bold">${amount.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase text-muted-foreground mb-1">Total Interest</div>
                    <div className="text-lg font-bold text-accent">${Math.round(totalInterest).toLocaleString()}</div>
                  </div>
                </div>

                <div className="pt-8">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-4 text-left">
                    <PieChart className="text-primary w-6 h-6 shrink-0" />
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Total repayment over {tenure} years will be <span className="text-white font-bold">${Math.round(amount + totalInterest).toLocaleString()}</span>. Figures are indicative.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
