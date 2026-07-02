# Invex Confidential

**Privacy-preserving invoice financing on Midnight Network.**

Invex Confidential is a zero-knowledge smart contract that lets African SMEs prove the properties of an invoice — *amount bracket, buyer verification, invoice age* — without ever putting the raw commercial data on a public ledger. Financiers see enough to make a funding decision; they see nothing they don't need.

Built with [Compact](https://docs.midnight.network/develop/reference/compact-lang), Midnight's dedicated ZK smart contract language.

---

## Product Idea

Invoice financing is one of the most important working-capital tools for African SMEs, but it has failed to move on-chain for one structural reason: every party involved has data they cannot afford to expose publicly. The SME doesn't want competitors or tax authorities seeing their real revenue; the buyer doesn't want their vendor list visible; the financier just needs to know the invoice is real and hasn't already been sold twice. **Invex Confidential** resolves this tension directly — it uses Midnight's ZK proof layer to prove the *facts a financier needs* (invoice is genuine, unpaid, within a size band, buyer is registered) without revealing the invoice amount, buyer identity, or SME financials on-chain. Settlement stays on Stellar/Soroban where existing Invex payment rails already live; Midnight handles only the trust layer.

---

## Contract Architecture

```
contracts/
  src/
    invoice_attestation.compact   ← ZK smart contract (Compact)
    witnesses.ts                  ← private data → ZK circuit bridge
    test-simulator.ts             ← full end-to-end test (no node needed)
  managed/
    invoice_attestation/
      contract/index.js + .d.ts  ← auto-generated TypeScript API
      keys/*.prover + *.verifier  ← ZK proving & verifying keys
      zkir/*.zkir                 ← ZK intermediate representation
```

### Circuits

| Circuit | k | Rows | Role |
|---|---|---|---|
| `attestInvoice` | 14 | 12,806 | SME — submits invoice, receives `attestationId` |
| `addVerifiedBuyer` | 13 | 4,457 | Admin — adds buyer hash to allowlist |
| `removeVerifiedBuyer` | 13 | 4,457 | Admin — removes buyer from allowlist |
| `closeAttestation` | 9 | 310 | Financier — marks proof as funded |

---

## Public State vs Private Witness

This is the core privacy design of the contract. Compact enforces a strict boundary between what is public on-chain and what stays private on the client.

### What goes on-chain (public, visible to anyone)

```
AttestationRecord {
  amountBand:    1       // which KES bracket (0–4), NOT the exact amount
  buyerVerified: true    // buyer hash was on the allowlist, NOT who the buyer is
  ageOk:         true    // invoice is ≥1 day old, NOT the exact issue date
  active:        true    // available for financing
}

nullifiers: Set<Bytes<32>>   // opaque markers — prevent double-financing
verifiedBuyers: Set<Bytes<32>> // SHA-256 hashes of buyer IDs, NOT the IDs themselves
```

### What stays private (witnesses — never leave the client)

```typescript
interface InvexPrivateState {
  secretKey:      Uint8Array  // caller identity (used to derive their public key)
  invoiceAmount:  bigint      // exact KES amount — NEVER disclosed
  invoiceId:      Uint8Array  // internal invoice ID — NEVER disclosed
  buyerIdHash:    Uint8Array  // SHA-256(buyerRegistrationId) — only the hash disclosed
  issuedDaysAgo:  bigint      // exact age — only the ≥1 day result disclosed
}
```

### How `disclose()` controls the boundary

In Compact, all circuit parameters are **private by default**. You must call `disclose()` explicitly to make a value public. The compiler rejects any attempt to write a private value to the ledger without it.

```compact
// ✗ Private — amount is a witness value, never touches the ledger
const amount = getInvoiceAmount();

// ✓ Private check — verifies amount is in the claimed band, result is a private Boolean
assert(disclose(checkBand(amount, claimedBand)), "Amount not in claimed band");
//              ↑ only the Boolean result is disclosed, not `amount` itself

// ✓ Public — claimedBand is disclosed and written to the attestation record
attestations.insert(discId, AttestationRecord {
  amountBand: disclose(claimedBand),   // ← band (0–4) goes on-chain
  //          amount itself never appears anywhere on-chain
});
```

The ZK proof guarantees: *"I know an `amount` that falls within `claimedBand`"* — without the verifier ever learning what `amount` is.

---

## Setup

### Prerequisites

| Tool | Version | Install |
|---|---|---|
| [Compact toolchain](https://docs.midnight.network/getting-started/installation) | 0.31.1+ | `curl --proto '=https' --tlsv1.2 -LsSf https://github.com/midnightntwrk/compact/releases/latest/download/compact-installer.sh \| sh` |
| Node.js | 22+ | [nodejs.org](https://nodejs.org) |
| Docker Desktop | any | [docker.com](https://www.docker.com/products/docker-desktop/) |

### 1. Clone and install

```bash
git clone <your-repo-url>
cd midnight-p/contracts
npm install
```

### 2. Start the proof server (required for on-chain proving)

```bash
docker run -p 6300:6300 midnightntwrk/proof-server:latest midnight-proof-server -v
```

Keep this running in a separate terminal.

### 3. Compile the contract

```bash
npm run compile
```

Expected output:
```
Compiling 4 circuits:
  circuit "addVerifiedBuyer" (k=13, rows=4457)
  circuit "attestInvoice" (k=14, rows=12806)
  circuit "closeAttestation" (k=9, rows=310)
  circuit "removeVerifiedBuyer" (k=13, rows=4457)
Overall progress [====================] 4/4
```

This generates:
- `managed/invoice_attestation/contract/` — TypeScript API
- `managed/invoice_attestation/keys/` — ZK proving & verifying keys

### 4. Run the simulator test (no node or proof server needed)

```bash
npm test
```

Expected output:
```
✔  Contract deployed
✔  Buyer added
✔  Invoice attested — ZK proof generated
     amountBand     : 1  (KES 1 001 – 5 000)
     buyerVerified  : true
     ageOk          : true
     active         : true
✔  Rejected: "failed assert: Invoice already attested"
✔  Attestation closed
✔  Rejected: "failed assert: Attestation already closed"
✔  All 5 steps passed — contract behaves correctly
```

### 5. Deploy to Preprod

> See [Deployment](#deployment) section below.

---

## Deployment

### Prerequisites

Before deploying to Midnight preprod, ensure you have:

1. **Lace Wallet** - Install Lace wallet extension or mobile app for Midnight
2. **Unshielded tDUST** - Get testnet tokens and ensure they are unshielded (not protected/shielded)
3. **Proof Server** - Running locally: `docker run -p 6300:6300 midnightntwrk/proof-server:latest midnight-proof-server -v`
4. **Compiled Contract** - Run `npm run compile` in the contracts directory

### Lace Wallet Setup

1. **Install Lace** - Download from [Lace Wallet](https://lace.io) for Midnight network
2. **Configure for Preprod** - Set network to Midnight preprod in wallet settings
3. **Get Testnet Funds** - Request tDUST from Midnight community channels or faucet
4. **Verify Unshielded** - Ensure funds are unshielded (not in shielded/protected state)

### Deployment Options

#### Option 1: Midnight CLI with Lace (Recommended)

```bash
# Install Midnight CLI
npm install -g @midnight-ntwrk/cli

# Deploy to preprod with Lace wallet
midnight contract deploy \
  --network preprod \
  --wallet lace \
  --contract-path ./managed/invoice_attestation \
  --witnesses ./src/witnesses.ts
```

#### Option 2: Midnight Developer Portal with Lace

1. Visit [Midnight Developer Portal](https://developer.midnight.network)
2. Connect your Lace wallet (ensure preprod network)
3. Upload the compiled contract from `managed/invoice_attestation/`
4. Configure deployment parameters
5. Execute deployment from Lace wallet and record the contract address

#### Option 3: Programmatic Deployment

The `src/deploy.ts` file provides a template for programmatic deployment using the Midnight SDK with Lace integration.

### Important Lace Wallet Notes

- **Unshielded Funds Only**: Deployment requires unshielded tDUST. Shielded funds cannot be used for contract deployment.
- **Network Selection**: Ensure Lace is connected to Midnight preprod (not mainnet or devnet)
- **Sufficient Balance**: Minimum 1000+ tDUST recommended for deployment fees
- **Gas Fees**: Deployment will consume tDUST for transaction fees

### Post-Deployment Steps

After successful deployment:

1. **Record the contract address** - Save it from Lace wallet or CLI output
2. **Update README.md** - Add the contract address to the "Preprod contract address" section
3. **Configure frontend** - Add `CONTRACT_ADDRESS=<your_address>` to `frontend/.env.local`
4. **Test contract** - Use the simulator test to verify functionality: `npm test`

### Preprod contract address

```
<address will appear here after deployment>
```

### Deployment Script

```bash
# View Lace-specific deployment guide
npm run deploy
```

---

## Frontend

The frontend is a Next.js 16 / Tailwind v4 dark fintech UI located in `frontend/`.

```bash
cd frontend
pnpm install
pnpm dev
```

It currently uses mock data. The next phase wires it to the deployed contract.

---

## Roadmap

- [x] `InvoiceAttestation` Compact contract — ZK proof of invoice properties
- [x] Nullifier registry — double-financing prevention
- [x] TypeScript witnesses + simulator test
- [ ] Deploy to Preprod
- [ ] Frontend ↔ contract wiring (upload wizard → `attestInvoice`, marketplace → `ledger.attestations`)
- [ ] `CreditBadge` contract — reusable ZK credit signal across financing rounds
- [ ] Stellar settlement bridge — funds movement on maturity
