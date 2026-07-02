/**
 * Invex Confidential — Deployment Guide for Midnight Preprod
 *
 * This script provides a deployment template for the InvoiceAttestation contract.
 * For actual deployment, you'll need to use the Midnight CLI or web dashboard.
 *
 * MANUAL DEPLOYMENT STEPS:
 * 
 * 1. Get Midnight testnet funds:
 *    - Visit https://faucet.midnight.network
 *    - Connect your Midnight wallet
 *    - Request tDUST for preprod deployment
 *
 * 2. Deploy using Midnight CLI:
 *    midnight contract deploy \
 *      --network preprod \
 *      --contract-path ./managed/invoice_attestation \
 *      --witnesses ./src/witnesses.ts
 *
 * 3. Or deploy via Midnight Developer Portal:
 *    - Visit https://developer.midnight.network
 *    - Upload compiled contract from managed/invoice_attestation
 *    - Set deployment parameters
 *    - Execute deployment
 *
 * 4. Record the contract address and update:
 *    - README.md (Deployment section)
 *    - frontend/.env.local (CONTRACT_ADDRESS)
 *
 * Prerequisites:
 *   - Proof server running on localhost:6300
 *   - Contract compiled (npm run compile)
 *   - Midnight wallet with tDUST funds
 */

import { Contract, ledger } from '../managed/invoice_attestation/contract/index.js';
import { makeWitnesses, type InvexPrivateState } from './witnesses.js';
import { setNetworkId } from '@midnight-ntwrk/midnight-js-network-id';

setNetworkId('preprod');

console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log('  Invex Confidential — Deployment Guide ');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

console.log('This script provides deployment guidance for Midnight preprod.\n');
console.log('PREREQUISITES:');
console.log('  1. Midnight wallet with tDUST funds');
console.log('  2. Proof server running: docker run -p 6300:6300 midnightntwrk/proof-server:latest');
console.log('  3. Contract compiled: npm run compile');
console.log('\nDEPLOYMENT OPTIONS:');
console.log('  1. Midnight CLI: midnight contract deploy --network preprod');
console.log('  2. Developer Portal: https://developer.midnight.network');
console.log('  3. Programmatic: Use @midnight-ntwrk/wallet-sdk');
console.log('\nAfter deployment:');
console.log('  1. Record the contract address');
console.log('  2. Update README.md with the address');
console.log('  3. Add CONTRACT_ADDRESS to frontend/.env.local');
console.log('\nFor detailed deployment docs:');
console.log('  https://docs.midnight.network/develop/deploy\n');

// Export contract instance for potential programmatic use
export function createContractInstance(privateKey: Uint8Array): Contract {
  const privState: InvexPrivateState = {
    secretKey: privateKey,
    invoiceAmount: 0n,
    invoiceId: new Uint8Array(32),
    buyerIdHash: new Uint8Array(32),
    issuedDaysAgo: 0n,
  };
  return new Contract(makeWitnesses(privState));
}