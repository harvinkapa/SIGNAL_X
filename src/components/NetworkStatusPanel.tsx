
"use client";

import { useEffect, useState, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { summarizeNetworkStatus } from '@/ai/flows/ai-powered-network-status-summarization';
import { MOCK_DEVICES, OBSTACLES } from '@/lib/mesh-simulator';
import { Activity, Cpu, AlertCircle } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export function NetworkStatusPanel({ status, attempts, relays }: { status: string, attempts: number, relays: number }) {
  const [summary, setSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cooldownUntil, setCooldownUntil] = useState(0);
  
  const lastStatusRef = useRef<string>('');
  const isFetchingRef = useRef(false);

  useEffect(() => {
    async function fetchSummary() {
      // Prevent redundant calls
      if (isFetchingRef.current) return;
      if (Date.now() < cooldownUntil) return;

      const isStatusChanged = lastStatusRef.current !== status;
      // If nothing changed and we already have a summary, don't re-fetch
      if (!isStatusChanged && summary) return;

      setLoading(true);
      setError(null);
      isFetchingRef.current = true;
      
      try {
        const result = await summarizeNetworkStatus({
          currentStatus: status,
          nearbyDevices: MOCK_DEVICES.map(d => ({
            id: d.deviceId,
            status: d.status,
            signalStrength: d.signalStrength,
            lastSeen: new Date().toISOString()
          })),
          messageDeliveryAttempts: attempts,
          successfulRelays: relays,
          potentialObstacles: OBSTACLES
        });
        setSummary(result.summary);
        lastStatusRef.current = status;
      } catch (e: any) {
        console.error(e);
        if (e.message?.includes('429') || e.message?.includes('quota')) {
          setError('AI analysis on cooldown (Quota exceeded). Retrying in 60s...');
          setCooldownUntil(Date.now() + 60000); // 60s cooldown
        } else {
          setError('Failed to analyze network status.');
        }
      } finally {
        setLoading(false);
        isFetchingRef.current = false;
      }
    }

    if (status !== 'Standby') {
      fetchSummary();
    }
  }, [status, attempts, relays, cooldownUntil, summary]);

  if (status === 'Standby') return null;

  return (
    <Card className="border-secondary/20 shadow-lg overflow-hidden relative">
      <div className="absolute top-0 right-0 p-2">
         <Cpu className="w-4 h-4 text-secondary/40 animate-pulse" />
      </div>
      <CardHeader className="bg-secondary/5 py-3">
        <CardTitle className="text-sm font-headline flex items-center gap-2">
          <Activity className="w-4 h-4 text-secondary" />
          AI Network Intelligence
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 text-sm leading-relaxed">
        {loading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-[90%]" />
            <Skeleton className="h-4 w-[80%]" />
          </div>
        ) : error ? (
          <div className="flex items-center gap-2 text-amber-600 font-bold bg-amber-50 p-2 rounded border border-amber-200">
            <AlertCircle className="w-4 h-4" />
            <span className="text-[11px]">{error}</span>
          </div>
        ) : summary ? (
          <p className="text-muted-foreground italic">"{summary}"</p>
        ) : (
          <p className="text-muted-foreground">Analyzing network conditions...</p>
        )}
      </CardContent>
    </Card>
  );
}
