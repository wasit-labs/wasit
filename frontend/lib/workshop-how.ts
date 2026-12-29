/**
 * "How it works" on a project's page: short steps summarised from the project's README and description,
 * read on 2026-12-26. They describe what the builder says the project does; they are not Wasit results.
 */
export const HOW_IT_WORKS: Record<string, string[]> = {
  sealed: [
    "An agent asks about a Stellar contract address before it deposits into, approves or calls it.",
    "The service answers 402 with the price, $0.01 in USDC, and the agent pays over x402.",
    "Sealed reads the list of host functions the contract's WebAssembly imports, without running the code.",
    "The answer says whether the contract can still replace its own code, and by whom.",
  ],
  tender: [
    "The seller answers 402 with its price, token and address.",
    "Tender asks Stellar's exchange what that price costs in the agent's currency and compares it with the owner's limit.",
    "In one transaction it buys exactly the missing dollars.",
    "The agent signs one transfer to the seller, the facilitator settles it, and the answer is delivered.",
  ],
  "qris-guard": [
    "An agent sends the QRIS code to POST /check, with the merchant and amount it expects.",
    "It pays $0.01 in USDC over x402.",
    "The service checks the code's checksum, tags, currency and country, and compares the merchant and amount.",
    "It returns ok, caution or do_not_pay with the reasons.",
  ],
  tilik: [
    "Before signing, an agent sends the transaction XDR to POST /audit-xdr and pays $0.01 in USDC.",
    "Tilik simulates the Soroban calls through Soroban RPC to predict balance changes and reverts.",
    "It inspects the counterparties on Horizon and applies the spending rules the caller supplied.",
    "The agent gets a pre-sign verdict before anything is signed.",
  ],
  hashguard: [
    "The buyer reads the free catalog, which lists each item's price and content SHA-256.",
    "The buyer agent runs its pre-sign guards, then pays over x402.",
    "The seller checks the content against both hashes before settlement; a mismatch is refused and not charged.",
    "The buyer checks the transfer on the ledger and the content hash it received.",
  ],
  payguard: [
    "An agent gets a 402 offer from a seller it does not know.",
    "It sends that offer to PayGuard and pays $0.01.",
    "PayGuard reads the network, token, amount and address in the offer.",
    "It answers pay, caution or do_not_pay, with the reasons.",
  ],
  "anchor-finder": [
    "A client sends an anchor's home domain, or an asset as CODE:ISSUER, and pays $0.01 in USDC.",
    "For an asset, the service reads the issuer's home domain on Horizon.",
    "It reads the anchor's stellar.toml and transfer information.",
    "The answer lists currencies, SEP services, and deposit and withdrawal limits and fees.",
  ],
  "stellar-asset-risk": [
    "A wallet, agent or exchange asks about an asset before accepting it.",
    "It pays $0.01 over x402.",
    "The service reads the issuer's four flags from Horizon.",
    "The verdict says whether the issuer can freeze or claw back a holder's balance.",
  ],
  "hijri-date": [
    "A client sends a date and the direction, to Hijri or to Gregorian.",
    "It pays $0.01 in USDC per conversion, with no account or API key.",
    "The service converts the date with the calendar the client chose.",
    "An invalid date gets 400 and is not charged.",
  ],
  lunice: [
    "A client sends a Stellar transaction hash and pays $0.01 in USDC.",
    "Lunice reads the transaction from the ledger through Horizon.",
    "It returns a receipt: PAID, FAILED or NOT_FOUND, with the ledger, close time and transfers.",
    "A malformed hash or an unreachable Horizon is never charged.",
  ],
  peeza: [
    "A client sends a Stellar address to POST /paid and pays $0.01 in USDC.",
    "Peeza looks up the account and its USDC trustline on Horizon at that moment.",
    "It answers whether the address is ready to receive, with the reason.",
    "An invalid address or a Horizon failure is not charged.",
  ],
  "minimum-balance": [
    "A client sends the account's trustlines, offers, signers, data entries and sponsorships.",
    "It pays $0.01 in USDC over x402.",
    "The service applies Stellar's base reserve formula.",
    "The answer gives the minimum XLM balance and the formula behind it.",
  ],
  molarity: [
    "A client sends moles and volume in liters.",
    "Invalid or non-positive inputs are refused with 400 before settlement.",
    "For a valid request it pays $0.01 in USDC over x402.",
    "The service returns the molarity, M = n / V.",
  ],
  addie402: [
    "A buyer agent compares three demo campus stores; quotes are free.",
    "It picks a cart within its budget.",
    "The store answers 402 with exactly the cart total.",
    "The agent pays over x402 on Stellar and gets a receipt.",
  ],
  "faucet-lookup": [
    "A client sends a testnet's name, such as sepolia.",
    "It pays $0.01 in USDC over x402, with no account or API key.",
    "The answer gives the chain ID, faucet links, what each faucet asks for and short tips.",
    "Unknown or retired networks are refused and not charged.",
  ],
  vestra: [
    "A client asks for information about the Vestra competition.",
    "The service answers 402 with the price, $0.01.",
    "The client pays over x402 on Stellar.",
    "It receives the event details.",
  ],
  "error-translator": [
    "A client sends a terminal error message.",
    "For a recognised error the service answers 402, and the client pays $0.01.",
    "It returns the meaning and the steps to fix it, in Indonesian.",
    "Unrecognised or invalid input is not charged.",
  ],
  "stellar-fee-oracle": [
    "A client sends recent ledger telemetry and fee-bid buckets, and pays $0.01 in USDC.",
    "A FastAPI service runs an Extra Trees model on them.",
    "It predicts the next ledger's priority fee and congestion level.",
    "Invalid input, or a model that is down, is not charged.",
  ],
  "stellar-xlm-watcher": [
    "You list the Stellar addresses to watch and a Discord webhook.",
    "The Go service follows them through Horizon's event stream.",
    "When XLM comes in, it posts a message to Discord.",
    "It keeps its position, so payments are not missed after a restart.",
  ],
}
