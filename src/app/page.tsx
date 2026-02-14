
"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { AlertCircle, WifiOff, Share2, Info, Loader2, Power, AlertTriangle, ShieldCheck } from 'lucide-react';
import { OptimizedRouteVisualizer } from '@/components/OptimizedRouteVisualizer';
import { NetworkStatusPanel } from '@/components/NetworkStatusPanel';
import { DeviceScanner } from '@/components/DeviceScanner';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

export default function SignalXApp() {
  const [isSOSActive, setIsSOSActive] = useState(false);
  const [disasterMode, setDisasterMode] = useState(false);
  const [status, setStatus] = useState<'Standby' | 'Searching devices' | 'Broadcasting' | 'Message sent' | 'Cloud relay active'>('Standby');
  const [attempts, setAttempts] = useState(0);
  const [relays, setRelays] = useState(0);
  const [loading, setLoading] = useState(false);

  const triggerSOS = () => {
    setLoading(true);
    setTimeout(() => {
      setIsSOSActive(true);
      setDisasterMode(true);
      setStatus('Searching devices');
      setLoading(false);
    }, 1500);
  };

  const cancelSOS = () => {
    setIsSOSActive(false);
    setStatus('Standby');
    setAttempts(0);
    setRelays(0);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSOSActive) {
      // Increased interval to 10 seconds to be more quota-friendly for AI requests
      interval = setInterval(() => {
        setAttempts(prev => prev + 1);
        
        // Mock progression of status
        setStatus(current => {
          if (current === 'Searching devices') return 'Broadcasting';
          if (current === 'Broadcasting') {
            setRelays(prev => prev + 1);
            return 'Message sent';
          }
          if (current === 'Message sent' && attempts > 3) return 'Cloud relay active';
          return current;
        });
      }, 10000);
    }
    return () => clearInterval(interval);
  }, [isSOSActive, attempts]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground max-w-md mx-auto relative shadow-2xl overflow-hidden">
      {/* Header */}
      <header className="p-4 border-b flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Share2 className="text-white w-5 h-5" />
          </div>
          <h1 className="font-headline font-bold text-xl tracking-tighter">SIGNAL <span className="text-primary">X</span></h1>
        </div>
        <Badge variant={disasterMode ? "destructive" : "secondary"} className="animate-pulse">
           {disasterMode ? "DISASTER MODE ACTIVE" : "OFFLINE PROTECTION ON"}
        </Badge>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-4 space-y-6 overflow-y-auto">
        
        {/* Connection Status Card */}
        <Card className={`border-none ${isSOSActive ? 'bg-primary/10' : 'bg-muted/50'} transition-colors`}>
          <CardContent className="p-4 flex items-center gap-4">
            <div className={`p-3 rounded-full ${isSOSActive ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'} animate-pulse`}>
              {isSOSActive ? <AlertCircle className="w-6 h-6" /> : <WifiOff className="w-6 h-6" />}
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Current State</div>
              <div className="text-lg font-headline font-bold flex items-center gap-2">
                {status}
                {isSOSActive && <Loader2 className="w-4 h-4 animate-spin" />}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* The Big SOS Button */}
        {!isSOSActive ? (
          <div className="flex flex-col items-center py-8">
            <button 
              onClick={triggerSOS}
              disabled={loading}
              className="w-48 h-48 rounded-full bg-primary flex flex-col items-center justify-center text-white font-headline text-4xl font-black sos-pulse hover:bg-red-600 transition-all active:scale-95 disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="w-12 h-12 animate-spin" />
              ) : (
                <>
                  <span>SOS</span>
                  <span className="text-xs font-normal mt-2 opacity-80 uppercase tracking-widest">Hold to Signal</span>
                </>
              )}
            </button>
            <p className="mt-6 text-center text-sm text-muted-foreground px-8 leading-relaxed">
              No internet? No problem. Signal X uses Bluetooth mesh to route your emergency to the nearest gateway.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <NetworkStatusPanel status={status} attempts={attempts} relays={relays} />
            <OptimizedRouteVisualizer active={isSOSActive} />
            <Button 
              variant="outline" 
              className="w-full border-primary text-primary font-bold py-6 hover:bg-primary/10"
              onClick={cancelSOS}
            >
              CANCEL EMERGENCY
            </Button>
          </div>
        )}

        {/* Discovery & Management Section */}
        <DeviceScanner scanning={isSOSActive || status === 'Searching devices'} />

        {/* Controls */}
        <section className="space-y-4 pt-4 border-t">
          <h3 className="text-sm font-headline uppercase tracking-wider text-muted-foreground px-1">Settings & Information</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg border bg-card">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-accent" />
                <div className="text-sm font-bold">Automatic Disaster Mode</div>
              </div>
              <Switch checked={disasterMode} onCheckedChange={setDisasterMode} />
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg border bg-card">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-secondary" />
                <div className="text-sm font-bold">Store-and-Forward Protocol</div>
              </div>
              <Switch checked={true} disabled />
            </div>
          </div>
        </section>

      </main>

      {/* Footer Navigation (Mobile Style) */}
      <footer className="p-4 border-t grid grid-cols-3 gap-2 sticky bottom-0 bg-background z-50">
        <Button variant="ghost" className="flex flex-col gap-1 h-auto py-2">
          <Power className="w-5 h-5" />
          <span className="text-[10px] font-bold">ON/OFF</span>
        </Button>
        <Button variant="ghost" className="flex flex-col gap-1 h-auto py-2 text-primary">
          <AlertCircle className="w-5 h-5" />
          <span className="text-[10px] font-bold uppercase">SOS</span>
        </Button>
        <Button variant="ghost" className="flex flex-col gap-1 h-auto py-2">
          <Info className="w-5 h-5" />
          <span className="text-[10px] font-bold">HELP</span>
        </Button>
      </footer>
    </div>
  );
}
