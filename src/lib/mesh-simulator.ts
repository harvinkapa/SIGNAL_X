
export type MeshDevice = {
  deviceId: string;
  name: string;
  location: { latitude: number; longitude: number };
  signalStrength: number;
  batteryLevel: number;
  canAccessInternet: boolean;
  status: 'Connected' | 'Disconnected' | 'Relaying';
};

export const MOCK_DEVICES: MeshDevice[] = [
  {
    deviceId: 'PHONE_SENDER',
    name: 'Your Device',
    location: { latitude: 34.0522, longitude: -118.2437 },
    signalStrength: 100,
    batteryLevel: 85,
    canAccessInternet: false,
    status: 'Connected'
  },
  {
    deviceId: 'DEVICE_001',
    name: 'Relay Node A',
    location: { latitude: 34.0530, longitude: -118.2440 },
    signalStrength: 75,
    batteryLevel: 92,
    canAccessInternet: false,
    status: 'Connected'
  },
  {
    deviceId: 'DEVICE_002',
    name: 'Relay Node B',
    location: { latitude: 34.0545, longitude: -118.2455 },
    signalStrength: 45,
    batteryLevel: 65,
    canAccessInternet: false,
    status: 'Connected'
  },
  {
    deviceId: 'GATEWAY_EXIT',
    name: 'Internet Gateway Node',
    location: { latitude: 34.0560, longitude: -118.2470 },
    signalStrength: 88,
    batteryLevel: 98,
    canAccessInternet: true,
    status: 'Connected'
  },
  {
    deviceId: 'STATION_X',
    name: 'Emergency Outpost',
    location: { latitude: 34.0600, longitude: -118.2500 },
    signalStrength: 20,
    batteryLevel: 40,
    canAccessInternet: true,
    status: 'Disconnected'
  }
];

export const OBSTACLES = [
  "Dense forest terrain blocking Wi-Fi Direct",
  "Severe weather interference",
  "Low battery on intermediate relay node B",
  "High distance between gateway and node B"
];
