
"use client";

import { MOCK_DEVICES } from '@/lib/mesh-simulator';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Wifi, Battery, Radio } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export function DeviceScanner({ scanning }: { scanning: boolean }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-sm font-headline uppercase tracking-wider text-muted-foreground">Nearby Mesh Nodes</h3>
        {scanning && (
          <div className="flex items-center gap-2">
            <span className="text-[10px] animate-pulse font-bold text-secondary">SCANNING...</span>
            <div className="w-2 h-2 rounded-full bg-secondary animate-ping" />
          </div>
        )}
      </div>
      
      <div className="grid gap-3">
        {MOCK_DEVICES.filter(d => d.deviceId !== 'PHONE_SENDER').map((device) => (
          <Card key={device.deviceId} className="border-muted hover:border-secondary/40 transition-colors shadow-sm">
            <CardContent className="p-3">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="font-bold text-sm">{device.name}</div>
                  <div className="text-[10px] text-muted-foreground font-mono">{device.deviceId}</div>
                </div>
                <Badge variant={device.status === 'Connected' ? 'default' : 'outline'} className={device.status === 'Connected' ? 'bg-green-600' : ''}>
                  {device.status}
                </Badge>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1">
                   <div className="flex items-center gap-1 text-[10px] text-muted-foreground uppercase font-bold">
                      <Radio className="w-3 h-3" /> Signal
                   </div>
                   <Progress value={device.signalStrength} className="h-1 bg-muted" />
                </div>
                <div className="space-y-1">
                   <div className="flex items-center gap-1 text-[10px] text-muted-foreground uppercase font-bold">
                      <Battery className="w-3 h-3" /> Power
                   </div>
                   <Progress value={device.batteryLevel} className="h-1 bg-muted" />
                </div>
                <div className="flex flex-col items-end justify-center">
                   {device.canAccessInternet && (
                     <div className="flex items-center gap-1 text-[10px] text-blue-600 font-bold uppercase">
                        <Wifi className="w-3 h-3" /> Internet
                     </div>
                   )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
