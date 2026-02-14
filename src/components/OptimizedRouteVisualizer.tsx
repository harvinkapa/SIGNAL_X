
"use client";

import { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { intelligentSosRouteOptimization, type IntelligentSosRouteOptimizationOutput } from '@/ai/flows/intelligent-sos-route-optimization';
import { MOCK_DEVICES } from '@/lib/mesh-simulator';
import { Share2, MapPin, ChevronRight, Zap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

export function OptimizedRouteVisualizer({ active }: { active: boolean }) {
  const [route, setRoute] = useState<IntelligentSosRouteOptimizationOutput | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function getRoute() {
      setLoading(true);
      try {
        const result = await intelligentSosRouteOptimization({
          senderDeviceId: 'PHONE_SENDER',
          messageContent: 'SOS: Medical Emergency at coordinates (34.0522, -118.2437). Help required.',
          devices: MOCK_DEVICES
        });
        setRoute(result);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }

    if (active) {
      getRoute();
    }
  }, [active]);

  if (!active) return null;

  return (
    <Card className="border-primary/20 shadow-lg">
      <CardHeader className="bg-primary/5 py-3 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-sm font-headline flex items-center gap-2">
          <Share2 className="w-4 h-4 text-primary" />
          Multi-Hop Relay Optimization
        </CardTitle>
        {route && (
          <Badge variant="secondary" className="bg-primary text-white text-[10px] font-bold">
            {Math.round(route.confidenceScore * 100)}% Confidence
          </Badge>
        )}
      </CardHeader>
      <CardContent className="pt-4">
        {loading ? (
          <div className="space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-20 w-full" />
          </div>
        ) : route ? (
          <div className="space-y-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {route.optimizedRoute.map((id, index) => (
                <div key={id} className="flex items-center">
                   <div className="flex flex-col items-center gap-1">
                      <div className={`p-2 rounded-full ${index === 0 ? 'bg-primary' : index === route.optimizedRoute.length - 1 ? 'bg-green-500' : 'bg-secondary'} text-white`}>
                        <MapPin className="w-3 h-3" />
                      </div>
                      <span className="text-[10px] whitespace-nowrap text-muted-foreground font-bold">{id.split('_').pop()}</span>
                   </div>
                   {index < route.optimizedRoute.length - 1 && (
                     <ChevronRight className="w-4 h-4 mx-2 text-muted-foreground/40" />
                   )}
                </div>
              ))}
            </div>
            
            <div className="bg-muted p-3 rounded-md text-xs">
              <div className="flex items-center gap-1 font-bold mb-1 text-primary">
                <Zap className="w-3 h-3" />
                Strategic Explanation
              </div>
              <p className="text-muted-foreground leading-snug">
                {route.explanation}
              </p>
              <div className="mt-2 text-[10px] font-bold text-secondary uppercase tracking-wider">
                Est. Delivery: {route.estimatedDeliveryTimeSeconds}s
              </div>
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
