# Regolith.com Agentic Commerce Activation (x402 + Private Inference)

**Public OSS** by Aleksei Dolgikh (@alexdolbun) for Denis Karzhemankin / Regolith.com.

Vision: Scale from ~20k users / $54M+ volume to **1M HNWI/UHNWI** and **$1B processed** via agentic commerce with ~4-5M x402-enabled AI agents (esp. Base), 5-min KYC, multi-stablecoin rails, private always-available inference for UHNWIs, OSS public goods.

Current public stats (Regolith.com ~Dec 2026): ~19.8k users, 99 countries, 54k purchases, $54M+ value. SpaceX Pre-IPO entry at $15.90/share.

## Multi-Asset Agentic Commerce Activation Diagram

```mermaid
flowchart TD
    subgraph Public_Good["Public Good / OSS Layer"]
        AT[AgentTreasury Library<br/>OSS contributions to x402]
        PO[Performance Oracle<br/>Public tournaments]
    end

    subgraph Collection["Agent Discovery & Scoring"]
        Agents["~4-5M x402 Agents<br/>2.5M+ on Base"]
        Score[On-chain Scoring<br/>High-signal prioritization]
        Prompt[Exclusive Prompt<br/>to Human Host]
    end

    subgraph Fast_Path["Fast Path: 5-min KYC"]
        KYC[Veriff 5-min KYC<br/>Portable Verified Host]
        Settle[Multi-Stablecoin Settlement<br/>USDC Base/Solana/Polygon<br/>USDT TRC20/ERC20/BSC<br/>Natives ETH/BTC/TRX]
    end

    subgraph Control["Control / Retention Layer"]
        Infer[Private Inference Gateway<br/>Uncensored/RLed/Abliterated<br/>Qwen/Gemma Heretic etc.<br/>Hot Aisle AMD MI300X ~$2.99-3.39/GPU/hr<br/>Kazakhstan DC Valley ~$0.025/kWh<br/>1000+ tps single-node / 100k tps clustered]
        Access[Always-Available vs<br/>Anthropic/OpenAI Refusals<br/>for UHNWIs/HNWIs]
    end

    Agents --> Score --> Prompt --> KYC --> Settle
    Settle --> Infer --> Access
    Public_Good --> Agents
    Settle --> Regolith[Regolith.com Marketplace<br/>Pre-IPO / Funds / ETFs / Real Estate / Crypto<br/>Paul AI]
    Access --> Regolith
```

## Prognosis Table: 20k → 1M Users

| Stage | Users | Volume Processed | Est. CAC | LTV (est.) | Valuation Impact | Notes |
|-------|-------|------------------|----------|------------|------------------|-------|
| Current (Dec 2026) | ~20k | $54M+ | ~$255 (seed proxy) | High ticket | Seed-stage | Organic + personal managers |
| + Agent Funnel (6-12 mo) | 100k | $200-300M | <$50 | 5-10x | Series A | Viral x402 loops, 5-min KYC |
| Scale (12-24 mo) | 500k | $500M-1B | <$30 | 10x+ | Growth | Multi-stable + private inference retention |
| Target | 1M HNWI/UHNWI | $1B+ | <$20 | Lifetime | $1B+ market cap path | Always-on inference + OSS value |

## Key Protocols & Prices

- **x402**: HTTP 402 revival for agent micropayments. Facilitators on Base, Solana, etc. No fees on many rails.
- **Stablecoins**: USDC (Base preferred), USDT (TRC20/ERC20/BSC), natives.
- **Private Inference**: Hot Aisle AMD MI300X ~$2.99–3.39/GPU/hr. Kazakhstan Ekibastuz DC ~$0.025/kWh (2027 phases). Target 1000+ tps single, 100k tps clustered.
- **KYC**: Veriff 5-min portable credential.
- **OSS**: AgentTreasury library, upstream x402, public performance oracle.

## Commercial ROI References

- Niche agentic successes: Sapiom, Natural, Catena Labs.
- Comparable private markets: iCapital, CAIS, Allocate.
- Regolith unique: low barrier ($50-100), Pre-IPO access (SpaceX $15.90), personal managers, Paul AI, multi-product matrix.

## Links

- Regolith: https://regolith.com/ (Pre-IPO: /cabinet/offers/pre-ipo/)
- UnicornsMap company page: https://unicornsmap.com/radar/regolith
- SpaceX example: historical $15.90 entry → IPO upside.

This repo is for public discussion, CI/CD of materials, and market education on Regolith.com + agentic commerce. Contributions welcome (PRs for tables, diagrams, more currencies).

**Not investment advice.** Public OSINT + proposal materials.
