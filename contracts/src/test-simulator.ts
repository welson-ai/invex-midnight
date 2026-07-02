/**
 * Invex Confidential — Simulator Test
 *
 * Runs the full invoice-attestation flow in the Midnight compact-runtime
 * simulator (no live node, no proof server required).
 *
 * Scenario:
 *   1.  Admin deploys the contract.
 *   2.  Admin adds Kenya Power & Lighting Co. to the buyer allowlist.
 *   3.  SME (Nairobi Fresh Produce Ltd) attests an invoice against KPLC.
 *   4.  We read the on-chain attestation record and verify the proof outputs.
 *   5.  We confirm double-financing is blocked (same invoice cannot be re-attested).
 *   6.  Financier closes the attestation after committing funds.
 *   7.  We confirm double-closing is blocked.
 *
 * Run with:  npm test
 */

import { createHash, randomBytes } from 'node:crypto';
import {
  sampleContractAddress,
  createConstructorContext,
  createCircuitContext,
  ChargedState,
} from '@midnight-ntwrk/compact-runtime';
import { setNetworkId } from '@midnight-ntwrk/midnight-js-network-id';
import {
  Contract,
  ledger,
  pureCircuits,
} from '../managed/invoice_attestation/contract/index.js';
import { makeWitnesses, type InvexPrivateState } from './witnesses.js';

// ─── Helpers ──────────────────────────────────────────────────────────────────

setNetworkId('undeployed');

/** SHA-256 of a string or Buffer → Uint8Array (32 bytes) */
function sha256(data: string | Uint8Array): Uint8Array {
  return new Uint8Array(createHash('sha256').update(data).digest());
}

/** Short hex preview for display. */
function hex(bytes: Uint8Array): string {
  return Buffer.from(bytes).toString('hex').slice(0, 14) + '…';
}

/** Read the public ledger from a circuit context returned after a call. */
function readLedger(ctx: ReturnType<typeof createCircuitContext>) {
  // The contract state lives at ctx.currentQueryContext.state.state (StateValue).
  // We wrap it in ChargedState to satisfy the ledger() type signature.
  const stateValue = (ctx as any).currentQueryContext.state.state;
  return ledger(new ChargedState(stateValue));
}

// ─── Test actors ──────────────────────────────────────────────────────────────

// Admin = Invex platform deployer
const adminKey = new Uint8Array(randomBytes(32));

// SME = Nairobi Fresh Produce Ltd
const smeKey = new Uint8Array(randomBytes(32));

// Buyer = Kenya Power & Lighting Co.  (off-chain registration ID hashed)
const BUYER_REG_ID = 'KE-BUS-0001-KENYA-POWER-LIGHTING';
const buyerIdHash  = sha256(BUYER_REG_ID); // What goes on-chain (never the raw ID)

// Invoice data — ALL of this stays private, never touches the public ledger
const INVOICE_AMOUNT   = 350_000n;          // 350 000 minor units = KES 3 500 → band 1
const INVOICE_ID       = new Uint8Array(randomBytes(32));
const ISSUED_DAYS_AGO  = 21n;               // 3 weeks old

// Claimed band: 1 (KES 1 001 – 5 000)
// The ZK proof will verify 100 000 < 350 000 ≤ 500 000 without revealing 350 000.
const CLAIMED_BAND     = 1n;

// ─── Deploy ───────────────────────────────────────────────────────────────────

console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log('  Invex Confidential — InvoiceAttestation Simulator Test ');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

const adminPrivState: InvexPrivateState = {
  secretKey: adminKey,
  invoiceAmount: 0n,
  invoiceId: new Uint8Array(32),
  buyerIdHash: new Uint8Array(32),
  issuedDaysAgo: 0n,
};

const adminContract = new Contract(makeWitnesses(adminPrivState));
const contractAddr  = sampleContractAddress();
const initial       = adminContract.initialState(createConstructorContext({}, contractAddr));

// Create the initial circuit context from the constructor output
let ctx = createCircuitContext(
  contractAddr,
  initial.currentZswapLocalState,
  initial.currentContractState,
  initial.currentPrivateState,
);

const adminPk = pureCircuits.callerPk(adminKey);
console.log(`✔  Contract deployed`);
console.log(`   admin pubkey     : ${hex(adminPk)}`);

// Verify admin was written to ledger
const l0 = readLedger(ctx);
console.log(`   ledger admin     : ${hex(l0.admin)}`);
console.log(`   admin match      : ${Buffer.from(l0.admin).toString('hex') === Buffer.from(adminPk).toString('hex')}`);

// ─── Step 1: Admin adds verified buyer ────────────────────────────────────────

console.log('\n── Step 1: Add verified buyer (admin) ──');

const r1 = adminContract.impureCircuits.addVerifiedBuyer(ctx, buyerIdHash);
ctx = r1.context;

const l1 = readLedger(ctx);
console.log(`✔  Buyer added`);
console.log(`   buyer hash       : ${hex(buyerIdHash)}`);
console.log(`   verifiedBuyers   : ${l1.verifiedBuyers.size()} entries`);
console.log(`   member check     : ${l1.verifiedBuyers.member(buyerIdHash)}`);

// ─── Step 2: SME attests invoice ──────────────────────────────────────────────

console.log('\n── Step 2: SME attests invoice ──');
console.log('   [private] amount       : KES', (Number(INVOICE_AMOUNT) / 100).toLocaleString());
console.log('   [private] invoiceId    :', hex(INVOICE_ID));
console.log('   [private] buyer reg ID : ' + BUYER_REG_ID);
console.log('   [private] issued       :', ISSUED_DAYS_AGO.toString(), 'days ago');
console.log('   [public]  claimed band : ', CLAIMED_BAND, '(KES 1 001 – 5 000)');

const smePrivState: InvexPrivateState = {
  secretKey: smeKey,
  invoiceAmount: INVOICE_AMOUNT,
  invoiceId: INVOICE_ID,
  buyerIdHash: buyerIdHash,
  issuedDaysAgo: ISSUED_DAYS_AGO,
};
const smeContract = new Contract(makeWitnesses(smePrivState));

const r2 = smeContract.impureCircuits.attestInvoice(ctx, CLAIMED_BAND);
ctx = r2.context;

const attestId = r2.result as Uint8Array;
const l2 = readLedger(ctx);
const record = l2.attestations.lookup(attestId);

console.log(`\n✔  Invoice attested — ZK proof generated`);
console.log(`   attestationId    : ${hex(attestId)}`);
console.log('\n   ── On-chain attestation record (what a financier sees) ──');
console.log(`   amountBand       : ${record.amountBand}  (KES 1 001 – 5 000)`);
console.log(`   buyerVerified    : ${record.buyerVerified}  (buyer is on allowlist)`);
console.log(`   ageOk            : ${record.ageOk}  (invoice is ≥1 day old)`);
console.log(`   active           : ${record.active}`);
console.log(`   nullifiers total : ${l2.nullifiers.size()}`);

// Sanity checks
console.log('\n   ── Proof output checks ──');
console.log(`   band correct     : ${record.amountBand === 1n ? '✔' : '✘ FAIL'}`);
console.log(`   buyer verified   : ${record.buyerVerified     ? '✔' : '✘ FAIL'}`);
console.log(`   age ok           : ${record.ageOk             ? '✔' : '✘ FAIL'}`);
console.log(`   active           : ${record.active            ? '✔' : '✘ FAIL'}`);

if (record.amountBand !== 1n || !record.buyerVerified || !record.ageOk || !record.active) {
  console.error('\n✘  ASSERTION FAILED — unexpected attestation record');
  process.exit(1);
}

// ─── Step 3: Double-financing guard ──────────────────────────────────────────

console.log('\n── Step 3: Double-financing guard ──');
console.log('   Submitting the same invoice a second time (must be rejected)…');

try {
  smeContract.impureCircuits.attestInvoice(ctx, CLAIMED_BAND);
  console.error('✘  FAIL — double-financing was NOT blocked');
  process.exit(1);
} catch (e: unknown) {
  const msg = e instanceof Error ? e.message : String(e);
  console.log(`✔  Rejected: "${msg.slice(0, 60)}"`);
}

// ─── Step 4: Financier closes attestation ────────────────────────────────────

console.log('\n── Step 4: Financier closes attestation ──');

const r3 = smeContract.impureCircuits.closeAttestation(ctx, attestId);
ctx = r3.context;

const l3     = readLedger(ctx);
const closed = l3.attestations.lookup(attestId);
console.log(`✔  Attestation closed`);
console.log(`   active           : ${closed.active}  (no longer available for funding)`);

if (closed.active) {
  console.error('✘  FAIL — attestation should be inactive after close');
  process.exit(1);
}

// ─── Step 5: Double-close guard ───────────────────────────────────────────────

console.log('\n── Step 5: Double-close guard ──');
console.log('   Closing an already-closed attestation (must be rejected)…');

try {
  smeContract.impureCircuits.closeAttestation(ctx, attestId);
  console.error('✘  FAIL — double-close was NOT blocked');
  process.exit(1);
} catch (e: unknown) {
  const msg = e instanceof Error ? e.message : String(e);
  console.log(`✔  Rejected: "${msg.slice(0, 60)}"`);
}

// ─── Done ─────────────────────────────────────────────────────────────────────

console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log('  ✔  All 5 steps passed — contract behaves correctly      ');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
