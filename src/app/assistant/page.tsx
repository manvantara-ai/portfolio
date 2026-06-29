'use client';

import { useState, useRef, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Sparkles, 
  Send, 
  Loader2, 
  Bot, 
  User, 
  Trash2, 
  Car, 
  Zap, 
  Wrench,
  ChevronRight
} from 'lucide-react';
import { askAssistant, AssistantOutput } from '@/ai/flows/automotive-assistant';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface Message {
  role: 'user' | 'model';
  content: string;
}

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async (text = input) => {
    if (!text.trim() || loading) return;

    const userMessage: Message = { role: 'user', content: text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await askAssistant({
        message: text,
        history: messages,
      });

      const modelMessage: Message = { role: 'model', content: response.reply };
      setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', content: "I'm sorry, I've encountered a connection issue. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => setMessages([]);

  const QUICK_PROMPTS = [
    { text: "Best EVs under $50k?", icon: Zap },
    { text: "Maintenance for Porsche 911?", icon: Wrench },
    { text: "Compare BMW M3 vs M4", icon: Car },
  ];

  return (
    <div className="flex flex-col h-screen bg-background">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-8 flex flex-col max-w-4xl overflow-hidden">
        <header className="flex items-center justify-between mb-6 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-xl">
              <Sparkles className="text-primary w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-headline font-bold uppercase tracking-tight">Manvantara Assistant</h1>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Neural Link: Online</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={clearChat} className="text-muted-foreground hover:text-destructive">
            <Trash2 className="w-4 h-4 mr-2" /> Clear Session
          </Button>
        </header>

        <Card className="flex-1 flex flex-col glass-panel border-white/40 overflow-hidden relative">
          <ScrollArea ref={scrollRef} className="flex-1 p-6">
            {messages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-8 py-20">
                <div className="w-20 h-20 bg-primary/5 rounded-[2.5rem] flex items-center justify-center animate-pulse">
                  <Bot className="w-10 h-10 text-primary/40" />
                </div>
                <div className="max-w-xs">
                  <h2 className="text-xl font-headline font-bold mb-2 uppercase">Neural Interface Ready</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Ask me anything about technical specs, maintenance, or model comparisons.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full max-w-2xl">
                  {QUICK_PROMPTS.map((p, i) => (
                    <button 
                      key={i} 
                      onClick={() => handleSend(p.text)}
                      className="p-4 rounded-2xl bg-secondary/50 border border-border hover:border-primary/40 hover:bg-white transition-all text-left group"
                    >
                      <p.icon className="w-4 h-4 text-primary mb-2 group-hover:scale-110 transition-transform" />
                      <span className="text-xs font-bold leading-tight">{p.text}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-6">
              {messages.map((msg, i) => (
                <div key={i} className={cn(
                  "flex gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300",
                  msg.role === 'user' ? "flex-row-reverse" : "flex-row"
                )}>
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center shrink-0 border",
                    msg.role === 'user' ? "bg-primary text-primary-foreground border-primary/20" : "bg-white border-border"
                  )}>
                    {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-primary" />}
                  </div>
                  <div className={cn(
                    "max-w-[80%] p-4 rounded-3xl text-sm leading-relaxed",
                    msg.role === 'user' ? "bg-primary text-primary-foreground rounded-tr-none" : "bg-secondary text-foreground rounded-tl-none border border-border/50"
                  )}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex gap-4 animate-pulse">
                  <div className="w-8 h-8 rounded-full bg-secondary border border-border flex items-center justify-center">
                    <Loader2 className="w-4 h-4 animate-spin text-primary" />
                  </div>
                  <div className="bg-secondary p-4 rounded-3xl rounded-tl-none border border-border/50 h-10 w-24" />
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="p-4 border-t border-border bg-white/50 backdrop-blur-sm">
            <div className="relative max-w-3xl mx-auto">
              <Input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask your automotive question..."
                className="h-14 pl-6 pr-14 bg-white border-border rounded-2xl shadow-sm focus:ring-primary"
              />
              <Button 
                onClick={() => handleSend()}
                disabled={loading || !input.trim()}
                className="absolute right-2 top-2 h-10 w-10 p-0 rounded-xl bg-primary hover:bg-primary/90"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
