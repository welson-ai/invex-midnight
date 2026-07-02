/**
 * Invex Confidential — TypeScript witnesses for InvoiceAttestation contract.
 *
 * Witnesses are the bridge between private off-chain data and the ZK circuit.
 * Each witness function receives the current circuit context (which includes
 * the caller's private state) and returns [newPrivateState, witnessValue].
 *
 * In this implementation private state is stored in a closure — the circuit
 * context's privateState is passed through unchanged.  This keeps the API
 * simple and is the standard pattern for Midnight simulator tests.
 */

// The generated TypeScript types for the compiled contract.
// (path uses .js extension as required by NodeNext module resolution)
import type { Witnesses } from '../managed/invoice_attestation/contract/index.js';

// ─── Private state ────────────────────────────────────────────────────────────

/**
 * All private invoice data that the SME holds locally.
 * None of these fields ever leave the client — they are fed into
 * the ZK circuit via witnesses and the proofs are what go on-chain.
 */
export interface InvexPrivateState {
  /** 32-byte local secret key — used to derive the caller's public identity. */
  readonly secretKey: Uint8Array;

  /**
   * Invoice amount in KES minor units (100 units = 1 KES).
   * Band mapping:
   *   0 → ≤ 100 000   (≤ KES 1 000)
   *   1 → ≤ 500 000   (≤ KES 5 000)
   *   2 → ≤ 2 500 000 (≤ KES 25 000)
   *   3 → ≤ 10 000 000(≤ KES 100 000)
   *   4 → > 10 000 000(> KES 100 000)
   */
  readonly invoiceAmount: bigint;

  /** 32-byte invoice identifier (e.g. hash of internal invoice number). */
  readonly invoiceId: Uint8Array;

  /**
   * SHA-256(buyerRegistrationId) — 32 bytes.
   * The buyer's real identity stays private; only this hash touches the circuit.
   */
  readonly buyerIdHash: Uint8Array;

  /** Days since the invoice was issued (must be ≥ 1 for ageOk = true). */
  readonly issuedDaysAgo: bigint;
}

// ─── Witnesses factory ────────────────────────────────────────────────────────

/**
 * Build the witnesses object required by the Contract constructor.
 *
 * @param state  Private invoice data for this particular call.
 *               For admin-only calls (addVerifiedBuyer / removeVerifiedBuyer)
 *               you only need to populate `secretKey`; the other fields are
 *               ignored by those circuits.
 */
export function makeWitnesses(state: InvexPrivateState): Witnesses<InvexPrivateState> {
  return {
    /**
     * Provides the caller's 32-byte secret key.
     * Used by the contract to derive the caller's public identity:
     *   callerPk = SHA-256("invex:pk:v1" ‖ secretKey)
     */
    localSecretKey: ({ privateState }) => [privateState, state.secretKey],

    /**
     * Provides the exact invoice amount in KES minor units.
     * The circuit uses this to verify `claimedBand` without ever disclosing it.
     */
    getInvoiceAmount: ({ privateState }) => [privateState, state.invoiceAmount],

    /**
     * Provides the 32-byte invoice identifier.
     * Used inside the circuit to compute the nullifier:
     *   nullifier = SHA-256(invoiceId ‖ "invex:null:v1")
     * The invoice ID itself is never disclosed.
     */
    getInvoiceId: ({ privateState }) => [privateState, state.invoiceId],

    /**
     * Provides SHA-256(buyerRegistrationId) — 32 bytes.
     * The circuit discloses this hash to check allowlist membership;
     * the original registration ID is never revealed on-chain.
     */
    getBuyerIdHash: ({ privateState }) => [privateState, state.buyerIdHash],

    /**
     * Provides how many days ago the invoice was issued.
     * The circuit checks `daysAgo ≥ 1` and discloses only the Boolean result.
     */
    getIssuedDaysAgo: ({ privateState }) => [privateState, state.issuedDaysAgo],
  };
}
