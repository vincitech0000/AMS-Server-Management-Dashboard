export interface VoipRoute {
  name: string;
  /** USD per minute. 0 means flat fee / enterprise pricing. */
  rate: number;
  pulse: string;
}

export const voipRoutes: VoipRoute[] = [
  { name: 'USA CLI', rate: 0.175, pulse: '6/6' },
  { name: 'USA CLI (ALL PASS)', rate: 0.23, pulse: '6/6' },
  { name: 'Canada IVR (Unlimited Available)', rate: 0, pulse: 'Flat Fee' },
  { name: 'USA IVR (Unlimited Available)', rate: 0, pulse: 'Flat Fee' },
  { name: 'Puerto Rico', rate: 0.03, pulse: '6/6' },
];

export const fusionPbxCapacities = [
  { value: '50', label: 'Up to 50 channels', price: '50$/month' },
  { value: '100', label: 'Up to 100 channels', price: '80$/month' },
  { value: '500', label: 'Up to 500 channels', price: '125$/month' },
] as const;

export const serverTypes = ['FusionPBX', 'VOS3000', 'VICIBOX', 'Bulk SMS', 'ASTPP', 'Magnus Billing', 'Other'] as const;

export function estimateMonthlyCost(route: VoipRoute | undefined, minutes: number): string {
  if (!route) return '$0.00';
  if (route.rate === 0) return 'Contact us for Pricing';
  const mins = Number.isFinite(minutes) ? minutes : 0;
  return `$${(route.rate * mins).toFixed(2)}`;
}
