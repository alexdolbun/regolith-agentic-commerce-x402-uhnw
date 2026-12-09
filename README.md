# Regolith.com Agentic Commerce Activation (x402 + Private Inference)

**Public OSS** by Aleksei Dolgikh (@alexdolbun) for Denis Karzhemankin / Regolith.com.

Vision: Scale from ~19.8k users / $54M+ volume to **1M HNWI/UHNWI** and **$1B processed** via agentic commerce with millions of x402-enabled AI agents (esp. Base), 5-min KYC, multi-stablecoin rails, private always-available inference for UHNWIs, OSS public goods.

**Current public stats (Regolith.com, Dec 2026):** ~19,838 users, 100 countries, 54,097 purchases, $54M+ value. Goal of 100k users by end of 2026. SpaceX Pre-IPO exposure. US trademark registered.

## High-Growth Path & Domain / Lunar Context
Strong organic base + agentic activation creates a realistic sprint path to 1M users and $1B processed volume. Brand value is further amplified by lunar regolith ISRU momentum (YC startups GRU Space & Ethos Space, Interlune He-3, NASA contracts, ICON simulants, SpaceX logistics). Premium one-word .com could reasonably command **$10M+** to a strategic buyer in space/finance. See `notes/domain-valuation-lunar-context.md` and Grokipedia page: https://grokipedia.com/page/Regolith.

## Multi-Asset Agentic Commerce Activation Diagram

```mermaid
flowchart TD
    subgraph Public_Good["Public Good / OSS Layer"]
        AT[AgentTreasury Library<br/>OSS contributions to x402]
        PO[Performance Oracle<br/>Public tournaments]
    end

    subgraph Collection["Agent Discovery & Scoring"]
        Agents["x402 Agents + ERC-8004<br/>~2.4M registrations<br/>~2.8k live profiled"]
        Score[On-chain Scoring<br/>High-signal prioritization]
        Prompt[Exclusive Prompt<br/>to Human Host]
    end

    subgraph Fast_Path["Fast Path: 5-min KYC"]
        KYC[Veriff 5-min KYC<br/>Portable Verified Host]
        Settle[Multi-Stablecoin Settlement<br/>USDC Base/Solana/Polygon<br/>USDT TRC20/ERC20/BSC<br/>Natives ETH/BTC/TRX]
    end

    subgraph Control["Control / Retention Layer"]
        Infer[Private Inference Gateway<br/>Uncensored/RLed/Abliterated<br/>Qwen/Gemma etc.<br/>Hot Aisle AMD MI300X $2.99-3.39/GPU/hr<br/>Kazakhstan DC Valley ~$0.025/kWh<br/>High tok/s single-node / clustered]
        Access[Always-Available vs<br/>Anthropic/OpenAI Refusals<br/>for UHNWIs/HNWIs]
    end

    Agents --> Score --> Prompt --> KYC --> Settle
    Settle --> Infer --> Access
    Public_Good --> Agents
    Settle --> Regolith[Regolith.com Marketplace<br/>Pre-IPO / Funds / ETFs / Real Estate / Crypto<br/>Paul AI]
    Access --> Regolith
```

## Key Verified Stats (Dec 2026)

| Metric | Value | Source |
|--------|-------|--------|
| x402 cumulative txs | 212,442,424 | agenteconomy.to (Dec 7) |
| x402 settled volume | $44.2M | agenteconomy.to |
| x402 daily txs (Dec 6) | ~446k | agenteconomy.to |
| x402 services listed | 1,629 | x402-list.com |
| ERC-8004 registrations | ~2.38M (multi-chain) | agenteconomy.to / satohub |
| ERC-8004 live agents | ~2.8k | onchainagentintel.io |
| Hot Aisle MI300X | $2.99/GPU-hr on-demand | Multiple trackers (Dec 8) |
| Kazakhstan power | $0.025/kWh | Official Data Center Valley |
| Regolith users | ~19,838 / 100 countries | regolith.com |

See `sources.md` for full citations and `tables/` for detailed data.

## Prognosis Table: 20k → 1M Users

| Stage | Users | Volume Processed | Est. CAC | LTV (est.) | Valuation Impact | Notes |
|-------|-------|------------------|----------|------------|------------------|-------|
| Current (Dec 2026) | ~19.8k | $54M+ | ~$255 (seed proxy) | High ticket | Seed-stage | Organic + personal managers |
| + Agent Funnel (6-12 mo) | 100k | $200-300M | <$50 | 5-10x | Series A | Viral x402 loops, 5-min KYC |
| Scale (12-24 mo) | 500k | $500M-1B | <$30 | 10x+ | Growth | Multi-stable + private inference retention |
| Target | 1M HNWI/UHNWI | $1B+ | <$20 | Lifetime | $1B+ market cap path | Always-on inference + OSS value + lunar brand equity |

## Key Protocols & Prices

- **x402**: HTTP 402 for agent micropayments. Linux Foundation governance since July 2026 (40 members incl. Visa, Mastercard, Stripe, Coinbase, AWS, Circle). Facilitators primarily Coinbase CDP on Base/Solana. Cumulative ~212M txs / $44M settled. Organic volume much smaller than raw.
- **ERC-8004**: Agent identity registry. Millions of registrations, thousands live.
- **Stablecoins**: USDC (Base dominant), USDT (TRC20/ERC20/BSC), natives.
- **Private Inference**: Hot Aisle AMD MI300X $2.99–3.39/GPU/hr. Kazakhstan Ekibastuz DC Valley ~$0.025/kWh (1 GW target, PUE 1.2, phases 2027). High-throughput for uncensored/abliterated models.
- **KYC**: Veriff 5-min portable credential.
- **OSS**: AgentTreasury library, upstream x402, public performance oracle.

## Commercial ROI References

- Niche agentic: Sapiom ($50M raised, 270M+ txs, Series A $35M Aug 2026, ~$300M est. val).
- Comparable private markets: iCapital (>$7.5B val, $1.5B+ raised), CAIS (>$2B val).
- Regolith unique: low barrier ($50-100), Pre-IPO access (SpaceX), personal managers, Paul AI, multi-product matrix, lunar category brand.

## Links

- Regolith: https://regolith.com/
- UnicornsMap: https://unicornsmap.com/radar/regolith
- Grokipedia Regolith: https://grokipedia.com/page/Regolith
- Domain & Lunar context: notes/domain-valuation-lunar-context.md
- x402: https://x402.org/ | https://agenteconomy.to/x402 | https://x402-list.com/
- Linux Foundation x402: https://www.linuxfoundation.org/press/linux-foundation-announces-operational-launch-of-x402-foundation-to-standardize-internet-native-payments-for-ai-agents-and-applications

This repo is for public discussion, CI/CD of materials, and market education on Regolith.com + agentic commerce. Contributions welcome (PRs for tables, diagrams, more currencies).

**Not investment advice.** Public OSINT + proposal materials.

Last updated: Dec 9, 2026.
