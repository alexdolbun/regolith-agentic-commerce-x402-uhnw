/**
 * Prognosis v2 model -- Regolith.com 2027-2030 (1M users / $1B).
 *
 * Run: bun scripts/prognosis-model.ts
 * See notes/prognosis-2027-2030-1m-users-1b-volume.md for the written version.
 *
 * Baseline is public (regolith.com counters, Dec 2026). Everything else is an
 * explicit assumption in ASSUMPTIONS -- this is an illustrative model, not
 * company guidance and not investment advice.
 */

type Scenario = { name: string; users: number[] };

const BASELINE = {
  date: "Dec 2026",
  users: 19_839,
  cumulativeVolumeUsd: 54_000_000,
  purchases: 54_097,
};

const ASSUMPTIONS = {
  activeShare: 0.3, // MAU / registered
  volumePerUserStart: 1_010, // USD, 2026: lifetime average $54M / 19.8k
  volumePerUserEnd: 1_200, // USD, 2030
  investmentTake: 0.015, // blended take on invested volume
  cardShare: 0.25, // share of users using a Regolith card
  cardTake: 0.017, // card interchange / margin
  inferenceSeats: 0.05, // share of users paying for private inference
  inferenceArpu: 2_400, // USD / seat / year
  inferenceGrossMargin: 0.5,
  peakConcurrency: 0.02, // share of MAU concurrent at peak
  gpusPer1000Concurrent: 128, // from tables/hardware-investment-1000-concurrent-arctic-scenarios.md
  gpuPriceUsd: 25_000, // indicative secondary-market H100/H200-class price
};

const YEARS = [2026, 2027, 2028, 2029, 2030];

const SCENARIOS: Scenario[] = [
  { name: "stall", users: [19_839, 30_000, 45_000, 60_000, 80_000] },
  { name: "base", users: [19_839, 90_000, 260_000, 560_000, 1_000_000] },
  { name: "bull", users: [19_839, 140_000, 460_000, 1_050_000, 2_000_000] },
  { name: "stretch", users: [19_839, 180_000, 650_000, 1_500_000, 3_000_000] },
];

function volumePerUser(year: number): number {
  const span = YEARS[YEARS.length - 1] - YEARS[0];
  const t = (year - YEARS[0]) / span;
  return (
    ASSUMPTIONS.volumePerUserStart +
    (ASSUMPTIONS.volumePerUserEnd - ASSUMPTIONS.volumePerUserStart) * t
  );
}

function grossRevenue(users: number, investedVolume: number): number {
  const investment = investedVolume * ASSUMPTIONS.investmentTake;
  const card = users * ASSUMPTIONS.cardShare * ASSUMPTIONS.cardTake * 1_000;
  const inferred = users * ASSUMPTIONS.inferenceSeats * ASSUMPTIONS.inferenceArpu *
    ASSUMPTIONS.inferenceGrossMargin;
  return investment + card + inferred;
}

type Row = {
  year: number;
  users: number;
  mau: number;
  annualVolume: number;
  cumulativeVolume: number;
  revenue: number;
  seats: number;
  concurrent: number;
  gpus: number;
  capex: number;
};

function project(scenario: Scenario): Row[] {
  let cumulative = BASELINE.cumulativeVolumeUsd;
  const rows: Row[] = [];
  for (let i = 1; i < scenario.users.length; i++) {
    const year = YEARS[i];
    const avgUsers = (scenario.users[i - 1] + scenario.users[i]) / 2;
    const annualVolume = avgUsers * volumePerUser(year);
    cumulative += annualVolume;
    const mau = scenario.users[i] * ASSUMPTIONS.activeShare;
    const concurrent = mau * ASSUMPTIONS.peakConcurrency;
    const gpus = Math.ceil((concurrent / 1_000) * ASSUMPTIONS.gpusPer1000Concurrent);
    rows.push({
      year,
      users: scenario.users[i],
      mau,
      annualVolume,
      cumulativeVolume: cumulative,
      revenue: grossRevenue(scenario.users[i], annualVolume),
      seats: scenario.users[i] * ASSUMPTIONS.inferenceSeats,
      concurrent,
      gpus,
      capex: gpus * ASSUMPTIONS.gpuPriceUsd,
    });
  }
  return rows;
}

const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });
const money = (n: number) =>
  n >= 1e9 ? `$${(n / 1e9).toFixed(2)}B` : n >= 1e6 ? `$${(n / 1e6).toFixed(1)}M` : `$${(n / 1e3).toFixed(1)}k`;
const pct = (x: number) => `${(x * 100).toFixed(0)}%`;

function printBaseline() {
  const perUser = BASELINE.cumulativeVolumeUsd / BASELINE.users;
  const perPurchase = BASELINE.cumulativeVolumeUsd / BASELINE.purchases;
  console.log(`\n## Baseline (${BASELINE.date})`);
  console.log(`- users ${fmt(BASELINE.users)}, purchases ${fmt(BASELINE.purchases)}, processed ${money(BASELINE.cumulativeVolumeUsd)}`);
  console.log(`- implied ${money(perUser)} per user, ${money(perPurchase)} per purchase`);
}

function printScenario(scenario: Scenario) {
  const rows = project(scenario);
  const last = rows[rows.length - 1];
  const cagr = Math.pow(last.users / BASELINE.users, 1 / (last.year - 2026)) - 1;
  const firstCum = rows.find((r) => r.cumulativeVolume >= 1e9);
  const firstAnnual = rows.find((r) => r.annualVolume >= 1e9);
  console.log(`\n### ${scenario.name} -- ${(1 + cagr).toFixed(2)}x/yr required (2026-2030)`);
  console.log("| Year | Registered | MAU | Annual volume | Cumulative volume | Gross revenue | Seats | Peak concurrent | GPUs | GPU capex |");
  console.log("|---|---|---|---|---|---|---|---|---|---|");
  for (const r of rows) {
    console.log(
      `| ${r.year} | ${fmt(r.users)} | ${fmt(r.mau)} | ${money(r.annualVolume)} | ${money(r.cumulativeVolume)} | ${money(r.revenue)} | ${fmt(r.seats)} | ${fmt(r.concurrent)} | ${fmt(r.gpus)} | ${money(r.capex)} |`,
    );
  }
  console.log(
    `- First cumulative $1B: ${firstCum ? firstCum.year : "after 2030"} | first annual $1B: ${firstAnnual ? firstAnnual.year : "after 2030"}`,
  );
}

function printSensitivity() {
  const base = project(SCENARIOS[1]).find((r) => r.year === 2030)!;
  const intensity = ASSUMPTIONS.volumePerUserEnd;
  console.log("\n## Sensitivity at base 2030 (1M registered users)");
  console.log("| Driver | Low | Base | High | 2030 effect |");
  console.log("|---|---|---|---|---|");
  console.log(`| Volume per user | ${money(800)} | ${money(intensity)} | ${money(1_800)} | annual volume ${money(base.users * 800)} / ${money(base.annualVolume)} / ${money(base.users * 1_800)} |`);
  console.log(`| Inference seats | ${pct(0.02)} | ${pct(ASSUMPTIONS.inferenceSeats)} | ${pct(0.10)} | gross margin ${money(base.users * 0.02 * 2_400 * 0.5)} / ${money(base.users * 0.05 * 2_400 * 0.5)} / ${money(base.users * 0.10 * 2_400 * 0.5)} |`);
  console.log(`| Investment take | ${pct(0.01)} | ${pct(ASSUMPTIONS.investmentTake)} | ${pct(0.025)} | ${money(base.annualVolume * 0.01)} / ${money(base.annualVolume * 0.015)} / ${money(base.annualVolume * 0.025)} |`);
  const concurrency = [0.01, ASSUMPTIONS.peakConcurrency, 0.05];
  const gpus = concurrency.map((c) => Math.ceil(((base.mau * c) / 1_000) * ASSUMPTIONS.gpusPer1000Concurrent));
  console.log(`| Peak concurrency | ${pct(0.01)} | ${pct(ASSUMPTIONS.peakConcurrency)} | ${pct(0.05)} of MAU | ${fmt(gpus[0])} / ${fmt(gpus[1])} / ${fmt(gpus[2])} GPUs; ${money(gpus[0] * 25_000)} / ${money(gpus[1] * 25_000)} / ${money(gpus[2] * 25_000)} capex |`);
}

printBaseline();
for (const s of SCENARIOS) printScenario(s);
printSensitivity();
console.log("\nIllustrative model from public counters + stated assumptions. Not company guidance. Not investment advice.");
