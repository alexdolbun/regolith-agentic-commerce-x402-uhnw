# Prognosis v2 (2027-2030): Regolith.com to 1M Users / $1B

**Date: 17 December 2026.** Supersedes the 4-column growth table in `tables/prognosis-and-roi.md` (v1, Dec 11 2026). Reproduce every number with `bun scripts/prognosis-model.ts`. Illustrative model built on a public baseline and explicit assumptions -- not company guidance, not investment advice.

## What changed from v1

- v1 put 1M users in the 12-24 month band, i.e. 2028. That implicitly started Phase 1 from 100k users, but the platform is at ~19.8k (Dec 2026). From 19.8k, 1M by 2028 needs ~7.1x/yr for two straight years.
- v1 mixed cumulative and annual volume and never defined "users". v2 defines the counters, adds scenario bands, quarterly gates and a capex reconciliation.
- v2 keeps the Dec-11 levers (MCP distribution, KYC'd affiliates, travel incentives, inference retention) but treats each as a multiplier with a cap, not a guarantee.
- The stated 100k-by-end-2026 goal (announced Jul 2026) is not reflected in the public counter yet (~19.8k on Dec 17). v2 re-baselines on the counter and treats 100k as a 2027 milestone.

## 1. Definitions: what "1M users / $1B" can mean

| Reading | Definition | Where it lands in the v2 base case |
|---|---|---|
| Users | registered accounts / KYC'd payers / MAU | 1M registered = ~300k MAU at a 30% active share |
| $1B | **cumulative** processed volume | crossed 2030 (2029 bull, 2029 stretch) |
| $1B | **annual** processed volume | 2031 base, 2030 bull, 2029 stretch |
| $1B | client assets invested (AUM-like) | cumulative volume net of exits -- same order as the cumulative reading |
| $1B | company capital raised or valuation | not implied by 1M users -- see section 8 |

Report all counters separately. One number should never stand in for another.

## 2. Baseline reconciliation (public, Dec 2026)

| Item | Value | Implied |
|---|---|---|
| Registered users | ~19,839 (homepage; 19,593 in the Sep-2026 anniversary release) | -- |
| Purchases | 54,097 | ~2.73 purchases per user |
| Processed value | $54M+ | ~$2,725 per user, ~$999 per purchase |

The counters are lifetime and self-reported; the ~$1,000 average purchase is consistent with $50-$100 minimums plus HNWI/UHNWI tickets and Pre-IPO allocations. No audited AUM is public.

### Growth anchors

| Anchor | Users | Multiple per year |
|---|---|---|
| Lifetime 2021-2026 (near zero to 19.8k over 5 years) | 19.8k | ~7.2x average -- from a tiny base, not usable at 1M scale |
| Last quarter (Sep 19,593 -> Dec 19,839) | 19.8k | ~1.05x annualized |
| v1 Dec-11 plan (1M by 2028) | 1M | ~7.1x/yr |
| **v2 base** (1M by 2030) | 1M | **2.66x/yr** |
| v2 bull (2M by 2030) | 2M | 3.17x/yr |
| v2 stretch (3M by 2030) | 3M | 3.51x/yr |

The last quarter was essentially flat. The base case therefore depends on the agent/MCP channel producing a step change, not on extrapolating momentum.

## 3. Driver model

- Annual processed volume = average registered users in the year x volume per registered user (rising from ~$1,010 in 2026 to ~$1,200 in 2030 as product mix broadens).
- Gross revenue = 1.5% blended take on invested volume + 25% card share x 1.7% card take + 5% of users on a $2,400/yr inference seat at 50% gross margin.
- Capacity = 30% active share x 2% peak concurrency x 128 GPUs per 1,000 concurrent sessions x $25k/GPU (indicative secondary-market price from `tables/hardware-investment-1000-concurrent-arctic-scenarios.md`).

| Assumption | Value | Basis |
|---|---|---|
| Active share (MAU / registered) | 30% | Assumption |
| Volume per registered user, 2026 -> 2030 | $1,010 -> $1,200 | Derived from the public lifetime average, held roughly flat |
| Blended investment take | 1.5% | Assumption across funds, Pre-IPO, ETF fees |
| Card share / card take | 25% / 1.7% | Assumption |
| Inference seats / ARPU / gross margin | 5% / $2,400 / 50% | Assumption |
| Peak concurrency / MAU | 2% | Assumption |
| GPUs per 1,000 concurrent | 128 | Hardware scenario table |
| GPU price | $25k | Indicative H100/H200-class secondary market |

## 4. Scenarios 2027-2030

| Scenario | Year | Registered | MAU | Annual volume | Cumulative volume | Gross revenue |
|---|---|---|---|---|---|---|
| **stall** | 2027 | 30k | 9k | $26.4M | $80.4M | $2.3M |
| stall | 2028 | 45k | 13.5k | $41.4M | $121.8M | $3.5M |
| stall | 2029 | 60k | 18k | $60.5M | $182.3M | $4.8M |
| stall | 2030 | 80k | 24k | $84.0M | $266.3M | $6.4M |
| **base** | 2027 | 90k | 27k | $58.1M | $112.1M | $6.7M |
| base | 2028 | 260k | 78k | $193.4M | $305.5M | $19.6M |
| base | 2029 | 560k | 168k | $472.5M | $778.0M | $43.1M |
| base | 2030 | 1.00M | 300k | $936.0M | $1.71B | $78.3M |
| **bull** | 2027 | 140k | 42k | $84.5M | $138.5M | $10.3M |
| bull | 2028 | 460k | 138k | $331.5M | $470.0M | $34.5M |
| bull | 2029 | 1.05M | 315k | $870.1M | $1.34B | $80.5M |
| bull | 2030 | 2.00M | 600k | $1.83B | $3.17B | $155.9M |
| **stretch** | 2027 | 180k | 54k | $105.7M | $159.7M | $13.1M |
| stretch | 2028 | 650k | 195k | $458.6M | $618.2M | $48.6M |
| stretch | 2029 | 1.50M | 450k | $1.24B | $1.86B | $115.0M |
| stretch | 2030 | 3.00M | 900k | $2.70B | $4.56B | $233.3M |

### Inference capacity at 2030

| Scenario | Registered | Peak concurrent | GPUs | GPU capex |
|---|---|---|---|---|
| stall | 80k | 480 | 62 | $1.6M |
| base | 1.00M | 6,000 | 768 | $19.2M |
| bull | 2.00M | 12,000 | 1,536 | $38.4M |
| stretch | 3.00M | 18,000 | 2,304 | $57.6M |

## 5. Reading the model

- **The two halves of the goal are almost the same milestone.** In the base case, 1M users x today's per-user intensity is ~$0.94B annual and ~$1.7B cumulative. Users are the binding constraint; volume can be moved by a few large clients, users cannot. A 1M-user plan that is really a 200-whale plan should say so.
- **Revenue is the weaker number.** 2030 base gross revenue is ~$78M, of which ~$60M is inference gross margin -- an assumption, not a contract. At 10-15x that is $0.8-1.2B, i.e. the $1B line only if the inference margin holds; on the marketplace revenue alone (~$18M) it is $180-270M. A durable $1B valuation needs the inference layer to convert or a materially higher take.
- **The stall case never reaches the goal:** 80k users and $84M annual volume in 2030. That is the last quarter's flat counter extended.
- **Bull and stretch need the agent channel to deliver.** Meta Muse alone is estimated at ~21.6M MAU (First Page Sage, Nov 2026); converting 1-2% of its agent-driven commerce would be enough. No conversion evidence exists yet, which is why it is bull/stretch, not base.

## 6. Sensitivity (2030 base row, 1M users)

| Driver | Low | Base | High | 2030 effect |
|---|---|---|---|---|
| Volume per registered user | $800 | $1,200 | $1,800 | annual volume $624M / $936M / $1.40B |
| Paid inference seats | 2% | 5% | 10% | gross margin $24M / $60M / $120M |
| Blended investment take | 1.0% | 1.5% | 2.5% | $9.4M / $14.0M / $23.4M |
| Peak concurrency | 1% | 2% | 5% of MAU | 384 / 768 / 1,920 GPUs; $9.6M / $19.2M / $48M capex |

Seat conversion and take rate dominate revenue; concurrency dominates capex; user count dominates volume.

## 7. Gates: what must be true

| Checkpoint | Registered | KYC'd payers in quarter | Quarterly volume | Gate to pass |
|---|---|---|---|---|
| 2027 Q1 | 30k | 1,500 | $11M | MCP server live, KYC'd affiliate live |
| 2027 Q2 | 45k | 2,000 | $13M | Agent-originated volume >= 10% |
| 2027 Q3 | 65k | 2,500 | $15M | Inference beta retention uplift >= 15% |
| 2027 Q4 | 90k | 3,000 | $18M | Referral coefficient >= 1.5 |
| 2028 | 260k | -- | $193M | Multi-country KYC and stablecoin rails |
| 2029 | 560k | -- | $473M | Organic majority of volume |
| 2030 | 1.00M | -- | $936M | 30% active share |

End-2027 scenario classification: **<50k stall, 50-115k base, 115-160k bull, >160k stretch.**

Quality rule: count only KYC'd, settled, non-refunded volume; exclude x402 tests and wash; report net deposits alongside gross volume.

## 8. The $1B capital reading

- $1B at $25k/GPU = 40,000 GPUs = 312,500 concurrent sessions = ~52M registered users at today's concurrency assumptions. $1B of inference hardware is ~50x what 1M users need (~$19M).
- If $1B means money invested INTO Regolith, at 1M users it implies a $1,000/user valuation. Private-market comparables (iCapital >$7.5B, CAIS >$2B) serve advisor networks with large AUM, not 1M retail users; the base model's $78M gross revenue does not support $1B today.
- Practical split for 1M users: inference fleet ~$20M; the remainder of any $1B belongs to product, licences, BD and reserves -- or to volume and valuation targets, not capex.

## 9. What would falsify the base case

- Registered growth under 5% per quarter for two consecutive quarters after the MCP launch.
- Agent-originated volume share under 10% by end-2027.
- KYC'd payers under 20% of registered users.
- Organic x402 volume staying under 1% of platform volume (wash risk).
- Inference seats converting under 2% of users.
- A regulatory block on multi-country KYC or stablecoin rails.
- A public counter restatement that lowers the 19.8k baseline.

## 10. Maintaining this prognosis

- Rebase the two public counters (users, cumulative value) each quarter.
- Re-run `bun scripts/prognosis-model.ts`; replace assumptions with measured values as they appear (KYC'd payers, take rate, seat conversion, concurrency).
- Keep v1 in `tables/prognosis-and-roi.md` as history; do not silently edit past bands.

## Sources

- Regolith counters and news: regolith.com; https://regolith.com/news/regolith-5-years-156; https://regolith.com/news/regolith-community-feedback-2026-132
- x402 ecosystem: x402stats.io/reports/2026-12; agenteconomy.to/stats/x402-transactions
- Agent MAU estimates: First Page Sage agentic AI statistics (Nov 2026), collected in `sources.md`
- Hardware / power: `tables/hardware-investment-1000-concurrent-arctic-scenarios.md`, `tables/inference-calc.md`
- Platform profile: `notes/unicornsmap-regolith-investment-platform-profile-update-dec2026.md`

Public OSINT only. Not investment advice.
