/**
 * Invex Confidential — Lace Wallet Deployment Guide for Midnight Preprod
 *
 * This script provides deployment guidance for the InvoiceAttestation contract
 * specifically for users with Lace wallet and unshielded tDUST on preprod.
 *
 * LACE WALLET DEPLOYMENT STEPS:
 * 
 * 1. Setup Lace Wallet:
 *    - Install Lace wallet extension or mobile app
 *    - Create/import wallet for Midnight preprod network
 *    - Ensure you have unshielded tDUST (testnet tokens)
 *
 * 2. Get Testnet Funds (if needed):
 *    - Visit Midnight faucet when available
 *    - Or request tDUST from Midnight community channels
 *    - Ensure funds are unshielded (not shielded/protected)
 *
 * 3. Deploy via Midnight CLI with Lace:
 *    midnight contract deploy \
 *      --network preprod \
 *      --contract-path ./managed/invoice_attestation \
 *      --wallet lace \
 *      --witnesses ./src/witnesses.ts
 *
 * 4. Alternative: Midnight Developer Portal:
 *    - Visit https://developer.midnight.network
 *    - Connect Lace wallet
 *    - Upload compiled contract from managed/invoice_attestation
 *    - Execute deployment from connected wallet
 *
 * 5. Record contract address and update:
 *    - README.md (Deployment section)
 *    - frontend/.env.local (CONTRACT_ADDRESS)
 *
 * Prerequisites:
 *   - Lace wallet installed and configured for Midnight preprod
 *   - Unshielded tDUST in Lace wallet
 *   - Proof server running: docker run -p 6300:6300 midnightntwrk/proof-server:latest
 *   - Contract compiled: npm run compile
 */

import { Contract, ledger } from '../managed/invoice_attestation/contract/index.js';
import { makeWitnesses, type InvexPrivateState } from './witnesses.js';
import { setNetworkId } from '@midnight-ntwrk/midnight-js-network-id';

setNetworkId('preprod');

console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log('  Invex Confidential — Lace Wallet Deployment Guide ');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

console.log('This script provides deployment guidance for Lace wallet on Midnight preprod.\n');
console.log('PREREQUISITES:');
console.log('  1. Lace wallet installed and configured for Midnight preprod');
console.log('  2. Unshielded tDUST in Lace wallet (not shielded/protected)');
console.log('  3. Proof server running: docker run -p 6300:6300 midnightntwrk/proof-server:latest');
console.log('  4. Contract compiled: npm run compile');
console.log('\nDEPLOYMENT OPTIONS:');
console.log('  1. Midnight CLI with Lace: midnight contract deploy --network preprod --wallet lace');
console.log('  2. Developer Portal: https://developer.midnight.network (connect Lace)');
console.log('  3. Programmatic: Use @midnight-ntwrk/wallet-sdk with Lace integration');
console.log('\nIMPORTANT NOTES FOR LACE:');
console.log('  - Ensure funds are UNSHIELDED (not protected/shielded)');
console.log('  - Lace must be connected to Midnight preprod network');
console.log('  - Sufficient tDUST for deployment fees (usually 1000+ tDUST)');
console.log('\nAfter deployment:');
console.log('  1. Record the contract address from Lace or CLI output');
console.log('  2. Update README.md with the address');
console.log('  3. Add CONTRACT_ADDRESS to frontend/.env.local');
console.log('\nFor detailed Lace + Midnight docs:');
console.log('  https://docs.midnight.network/wallets/lace\n');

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