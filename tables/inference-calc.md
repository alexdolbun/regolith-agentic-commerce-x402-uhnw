# Private Inference Economics — Hot Aisle MI300X + Kazakhstan

**Pricing (Dec 8, 2026)**: Hot Aisle AMD Instinct MI300X from **$2.99/GPU-hr** on-demand (up to $3.39 reserved). Among tracked providers; competitive vs hyperscalers at $6+.

**Kazakhstan Ekibastuz Data Center Valley**: Power ~**$0.025/kWh** (2.5¢). Target up to 1 GW; first phases 2027. PUE ~1.2. Attractive for always-on clustered inference.

## Illustrative Throughput (public benchmarks)
| Model / Setup | Tok/s (approx) | Notes |
|---------------|----------------|-------|
| Llama 3.1 8B FP16 single | ~320 | Single-stream |
| Qwen 2.5 32B 4-bit | ~115 | Single-stream |
| Qwen3.8-27B FP8 (vLLM + AITER) | 85+ (1 conc) | Significant ROCm gains |
| Larger MoE / clustered | 1000+ single-node target; 100k+ clustered | Tuned megakernels + multi-node |

**Thesis**: Always-available uncensored / abliterated (Qwen/Gemma Heretic etc.) for UHNWIs who hit refusals on closed models. Cost edge from MI300X + low-power DC enables retention.

Sources: getdeploying.com, codesota.com, AMD ROCm blogs, gpueconomy.com.
