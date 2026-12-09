# ERC-8004: Raw Registrations vs Live Agents (Dec 2026)

**Critical distinction** for agentic funnel sizing.

| Metric | Count | Source | Notes |
|--------|-------|--------|-------|
| Raw registrations (tracked) | ~2.38M | agenteconomy.to (Dec 8) | Across 24 chains; Base ~1.24M |
| Distinct profiled agents | ~27.4k | onchainagentintel.io | After dedup / placeholder filter |
| Live right now (Base + Ethereum) | ~2,795 | onchainagentintel.io (Dec 8) | Endpoint answers 2xx + readable protocol |
| Base live | ~1,333 | onchainagentintel.io | Of ~1.23M raw / ~24k distinct |
| Ethereum live | ~1,462 | onchainagentintel.io | Higher answer rate despite fewer raw |

**Key**: Vast majority of registrations are placeholders, tests, or non-responsive. Live agents that can actually receive x402 payments and respond are in the low thousands. Regolith activation should prioritize discovery/scoring of the live high-signal subset + new agent loops rather than raw registration totals.

Sources: https://onchainagentintel.io/ , https://agenteconomy.to/stats/erc-8004-agents
