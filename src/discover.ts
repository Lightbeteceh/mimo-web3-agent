/**
 * Web3 Service Discovery Engine
 * Discovers and catalogs Web3 services available for autonomous agent purchase
 */

export interface Service {
  id: string;
  name: string;
  type: 'rpc' | 'data' | 'audit' | 'defi' | 'storage' | 'oracle';
  endpoint: string;
  pricePerCall: string; // USDC
  currency: string;
  rating: number;
  provider: string;
  tags: string[];
  protocol: 'x402' | 'aep2' | 'direct';
}

export interface DiscoveryQuery {
  type?: string;
  maxPrice?: number;
  minRating?: number;
  tags?: string[];
  network?: string;
}

// Curated registry of x402-compatible Web3 services
const SERVICE_REGISTRY: Service[] = [
  {
    id: 'rpc-base-premium',
    name: 'Base Premium RPC',
    type: 'rpc',
    endpoint: 'https://rpc.base.io/premium',
    pricePerCall: '0.0001',
    currency: 'USDC',
    rating: 4.8,
    provider: 'Lava Network',
    tags: ['rpc', 'base', 'premium', 'low-latency'],
    protocol: 'x402',
  },
  {
    id: 'data-glassnode',
    name: 'Glassnode On-Chain Analytics',
    type: 'data',
    endpoint: 'https://api.glassnode.com/v2/metrics',
    pricePerCall: '0.01',
    currency: 'USDC',
    rating: 4.9,
    provider: 'Glassnode',
    tags: ['analytics', 'on-chain', 'defi', 'metrics'],
    protocol: 'x402',
  },
  {
    id: 'audit-slither',
    name: 'Smart Contract Security Scan',
    type: 'audit',
    endpoint: 'https://audit.x402.dev/scan',
    pricePerCall: '0.10',
    currency: 'USDC',
    rating: 4.5,
    provider: 'x402 Audit',
    tags: ['security', 'smart-contract', 'audit'],
    protocol: 'x402',
  },
  {
    id: 'oracle-chainlink',
    name: 'Chainlink Price Feeds',
    type: 'oracle',
    endpoint: 'https://api.chain