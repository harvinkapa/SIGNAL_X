
"use client";

import { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { summarizeNetworkStatus, type NetworkStatusOutput } from '@/ai/flows/ai-powered-network-status-summarization';
import { MOCK_DEVICES, OBSTACLES } from '@/lib/mesh-simulator';
import { Activity, ShieldAlert, Cpu } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export function NetworkStatusPanel({ status, attempts, relays }: { status: string, attempts: number, relays: number }) {
  const [summary, setSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchSummary() {
      setLoading(true);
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
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }

    if (status !== 'Standby') {
      fetchSummary();
    }
  }, [status, attempts, relays]);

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
        ) : summary ? (
          <p className="text-muted-foreground italic">"{summary}"</p>
        ) : (
          <p className="text-muted-foreground">Analyzing network conditions...</p>
        )}
      </CardContent>
    </Card>
  );
}
