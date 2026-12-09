# Engineering Sketches: Acquisition Algorithms, Julia Routing & Top-Up Flow

Practical pseudocode and sequence diagrams for implementing the customer-acquisition and payment-experience layers. These are starting points for agent plugins (Hermes, Grok Bot, Muse) and edge runtimes.

## 1. Agent Capability & Balance Scoring (Pseudocode)

```python
def score_agent_opportunity(agent_context: dict) -> dict:
    # agent_context: runtime (hermes/grok/muse/local), npu_tops, memory_gb,
    # wallet_signals (x402_ready, stablecoin_balance_est, prior_preipo),
    # kyc_status, local_edge_capable
    
    compute_score = min(1.0, (agent_context.get('npu_tops', 0) / 50) * 0.4 +
                             (agent_context.get('memory_gb', 0) / 32) * 0.3)
    
    balance_score = 0.0
    if agent_context.get('x402_ready'): balance_score += 0.3
    if agent_context.get('stablecoin_balance_est', 0) > 1000: balance_score += 0.4
    if agent_context.get('prior_preipo'): balance_score += 0.3
    
    kyc_score = 1.0 if agent_context.get('kyc_status') == 'verified' else 0.5
    edge_bonus = 0.2 if agent_context.get('local_edge_capable') else 0.0
    
    total = (compute_score * 0.3 + balance_score * 0.4 + kyc_score * 0.2 + edge_bonus * 0.1)
    
    tier = 'UHNW-sovereign' if total > 0.75 else 'HNWI-agent' if total > 0.45 else 'retail'
    return {'score': total, 'tier': tier, 'recommended_path': 'local_edge' if edge_bonus else 'private_gateway'}
```

## 2. Julia-Class Millisecond Decision Routing

```python
def route_decision(state: str, questions: list[dict]) -> dict:
    # Single-pass Julia-2 style: state once, multiple questions
    # questions: [{'id': 'risk_gate', 'options': ['approve', 'hold', 'deny']}, ...]
    
    # In production: call local ONNX / private gateway endpoint
    # Returns calibrated probabilities per option
    results = {}  # mock
    for q in questions:
        # Julia returns softmax over options in ~4.7 ms (high-end GPU) or local ms
        results[q['id']] = {'top': q['options'][0], 'probs': {opt: 0.5 for opt in q['options']}}
    return results

# Usage in hot path
routing = route_decision(user_mandate_text, [
    {'id': 'tool_approval', 'options': ['allow', 'require_confirm', 'deny']},
    {'id': 'allocation_size', 'options': ['micro', 'standard', 'large']},
    {'id': 'product_match', 'options': ['preipo', 'etf', 'realestate', 'hold']}
])
```

## 3. One-Tap Top-Up + Allocation Sequence (Mermaid)

```mermaid
sequenceDiagram
    participant User
    participant Agent as AI Agent (Edge or Cloud)
    participant Decision as Millisecond Model (Julia)
    participant Regolith as Regolith.com
    participant Rail as Apple Pay / x402 USDT

    User->>Agent: "Top up $500 and put half in SLAT"
    Agent->>Decision: Classify intent + risk gate (local or private)
    Decision-->>Agent: approve / size / product match (probs)
    Agent->>User: Confirm mandate (one-tap / biometric)
    User->>Agent: Confirm
    Agent->>Regolith: Portable AP2 mandate + KYC token
    Regolith->>Rail: Initiate settlement
    Rail-->>Regolith: Confirmed
    Regolith-->>Agent: Allocation complete + performance card
    Agent->>User: Shareable deal alert + referral code
```

## 4. Smart Network Selector Logic

```python
def recommend_usdt_network(wallet_history: list, current_gas: dict) -> str:
    # Prefer lowest effective cost + reliability
    scores = {
        'TRC20': 0.9 - current_gas.get('tron', 0.1),  # usually cheapest
        'BEP20': 0.8 - current_gas.get('bsc', 0.15),
        'ERC20': 0.6 - current_gas.get('eth', 0.4)
    }
    # Boost if user has recent successful txs on that chain
    for tx in wallet_history[-10:]:
        if tx['network'] in scores:
            scores[tx['network']] += 0.1
    return max(scores, key=scores.get)
```

## Implementation Roadmap (0-3 months)
1. **Week 1-2**: Hermes skill skeleton + x402 deposit endpoint (public repo template).
2. **Week 3-4**: Local Julia ONNX runtime example for iOS/macOS edge (capability scoring).
3. **Month 2**: One-tap mandate flow + smart network selector in web/app.
4. **Month 3**: Referral token tracking + organic volume dashboard (filter x402 wash).

These sketches keep the hot path under 50 ms (decision) and the full loop under user confirmation latency. Organic x402 focus remains critical — recent 30d organic volume is a small fraction of raw (~$1.7M vs higher raw figures as of Dec 2026).

See notes/customer-acquisition-algorithms-edge-agents.md for the full algorithm descriptions.
