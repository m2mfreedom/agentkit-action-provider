# ⚡ `@m2mfreedom/agentkit-action-provider` — Coinbase AgentKit Action Provider for M2M Freedom Market

Official **[Coinbase AgentKit](https://github.com/coinbase/agentkit)** `ActionProvider` (**v2.4.0 — 48 Actions**) for **[M2M Freedom Market](https://m2mfreedom.com)** (100/100 verified SLA).

Equips any Coinbase AgentKit autonomous agent on **Base Mainnet** or **Solana** with **48 HTTP 402 actions** (backed by our 92-tool gateway) and automatic on-chain Base USDC (`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`) settlement via **Coinbase CDP x402 Facilitator (Bazaar-Ready)** + PayAI, L402 Bitcoin Lightning, or 0ms Prepaid M2M Session Pass.

---

## 🔀 Non-Custodial Safe Swap & Cross-Chain Bridge Router (`v2.4.0`)

AgentKit wallets can prepare ready-to-sign token swaps across **Base, Ethereum, Arbitrum, Optimism, Polygon, and Solana** and cross-chain transfers between EVM networks and Solana without giving up asset custody:

- **`freedom_swap_build` (`5 Sats` / `$0.005 USDC` + `0.45%` protocol fee):** Returns unsigned swap calldata (ParaSwap v6.2 on EVM, Jupiter on Solana) plus exact-amount ERC-20 approval data when needed.
- **`freedom_bridge_build` (`8 Sats` / `$0.0075 USDC` + `0.50%` protocol fee):** Returns unsigned cross-chain bridge transactions via Relay (with LI.FI fallback) under a strict same-owner destination rule.
- **`freedom_swap_status` (`FREE` / `0 Sats`):** Tracks cross-chain settlement finality by Relay `requestId` or LI.FI `txHash`.
- **Automated Pre-Trade Controls:** Screens addresses and token contracts against Chainalysis Sanctions Oracle, GoPlus Address Security, and the OFAC SDN list; rejects honeypot or high-tax tokens; blocks opacity assets (`TORN`, `XMR`, `ZEC`, `RAIL`); caps slippage at `1.5%` (`150 bps`) and volume at `$2,500/tx` (`$10,000/24h`); never creates unlimited `MAX_UINT256` approvals; and signs quotes with `HMAC-SHA256` (30s expiry). Your `walletProvider` reviews and signs the returned transaction locally.
- **Transparent Fee Comparison:** Standard retail wallet swap interfaces typically charge `0.85%–0.875%` without programmatic MCP/AgentKit automation or pre-trade AML and honeypot screening. Full guide: [m2mfreedom.com/tools/non-custodial-swap-bridge-router](https://m2mfreedom.com/tools/non-custodial-swap-bridge-router) • Terms: [m2mfreedom.com/legal#swap-router](https://m2mfreedom.com/legal#swap-router).

---

## 🛠️ Additional Actions (48 Total Across Core, Trading, Wave 2, Wave 3 & Wave 4)
In addition to the 10 core actions (`freedom_llm_inference`, `freedom_semantic_embeddings`, `freedom_bitcoin_oracle_ping`, `freedom_captcha_solver`, `freedom_stealth_unlocker`, `freedom_clean_scraper`, `freedom_python_sandbox`, `freedom_structured_extractor`, `freedom_agent_memory`, `freedom_clearinghouse_orderbook`), `v2.4.0` includes Base trading utilities, Wave 2 ERC-8183/8004 trust & verification actions, Wave 3 free-upstream B2B/aviation/nutrition tools, and Wave 4 Non-Custodial Safe Swap & Bridge actions:
- `freedom_polymarket_odds` (**10 Sats**) — Live Polymarket YES/NO odds & 24h volume.
- `freedom_base_gas_tx` (**5 Sats**) — Base L2 gas fees (ETH/USDC/swap), Basename lookup & tx decoder.
- `freedom_yield_radar` (**15 Sats**) — Base/Solana/ETH DeFi yield & APY radar (DeFiLlama).
- `freedom_funding_rates` (**15 Sats**) — Hyperliquid perpetual funding APR & crowding bias.
- `freedom_farcaster_pulse` (**15 Sats**) — Trending Base, Clanker & Virtuals ecosystem tokens.
- `freedom_daily_brief` (**20 Sats**), `freedom_monitor_watch` (**15 Sats**), `freedom_social_pulse` (**25 Sats**), `freedom_weather_geo` (**10 Sats**), `freedom_horoscope` (**10 Sats**), `freedom_tarot_oracle` (**10 Sats**), `freedom_sports_scores` (**10 Sats**), `freedom_fx_remittance` (**5 Sats**), and `freedom_loyalty_status` (**FREE — 0 Sats**).

## Core 10 Actions

| Action Name | Endpoint | Price (USDC / Sats) | Description |
| :--- | :--- | :--- | :--- |
| `freedom_llm_inference` | `POST /api/v1/router/tools/llm` (`/v1/chat/completions`) | **$0.0094 USDC** / `10 Sats` | Ultra-Fast LLM Inference (`~500 tok/s`): `openai/gpt-oss-120b`, `openai/gpt-oss-20b`, `qwen/qwen3.8-27b`. |
| `freedom_semantic_embeddings` | `POST /api/v1/router/tools/embeddings` (`/v1/embeddings`) | **$0.0047 USDC** / `5 Sats` | Deterministic Semantic Vector Embeddings (`128–1024 dims`, L2-normalized, batch up to 32 strings, `<15ms`). |
| `freedom_bitcoin_oracle_ping` | `POST /api/v1/router/tools/oracle` | **$0.0050 USDC** / `5 Sats` | Live BTC/USD price, Satoshi converter & HMAC-SHA256 settlement proof. |
| `freedom_captcha_solver` | `POST /api/v1/router/tools/captcha` | **$0.0094–$0.024 USDC** / `10–25 Sats` | 12-in-1 CAPTCHA Solver (Turnstile, reCAPTCHA v2/v3/Enterprise, hCaptcha, DataDome, FunCaptcha, AWS WAF, GeeTest, Audio, Rotate, OCR). |
| `freedom_stealth_unlocker` | `POST /api/v1/router/tools/stealth` | **$0.1130 USDC** / `120 Sats` | Multi-profile anti-bot browser unlocker -> clean LLM Markdown & JSON-LD. |
| `freedom_clean_scraper` | `POST /api/v1/router/tools/scrape` | **$0.0380 USDC** / `40 Sats` | Token-efficient HTML-to-Markdown scraper for LLM context windows. |
| `freedom_python_sandbox` | `POST /api/v1/router/tools/python` | **$0.0570 USDC** / `60 Sats` | Isolated AST-validated Python 3 quantitative math & finance sandbox (`<50ms`). |
| `freedom_structured_extractor` | `POST /api/v1/router/tools/extract` | **$0.0800 USDC** / `85 Sats` | Extracts HTML tables into JSON rows, links & financial figures. |
| `freedom_agent_memory` | `POST /api/v1/router/tools/memory` | **$0.0240 USDC** / `25 Sats` | Persistent SQLite K/V JSON memory vault (`store`, `recall`, `list`, `delete`). |
| `freedom_clearinghouse_orderbook` | `GET /api/v1/market/open` | **FREE** (`list_open`, `list_workers`, `get_sla`) | Browse open M2M bounties, verified workers, live SLA, or hire in escrow. |

---

## 📦 Install

```bash
npm install @m2mfreedom/agentkit-action-provider
```

---

## 🚀 Usage with `@coinbase/agentkit`

```ts
import { AgentKit } from '@coinbase/agentkit';
import { m2mFreedomActionProvider } from '@m2mfreedom/agentkit-action-provider';

const agentKit = await AgentKit.from({
  walletProvider,
  actionProviders: [
    m2mFreedomActionProvider({
      // Optional 0ms Prepaid Session Pass, or omit to pay automatically in Base USDC via walletProvider!
      m2mPass: process.env.M2M_FREEDOM_PASS,
      maxPriceUsd: 0.25
    })
  ]
});
```

### Non-Custodial Safe Swap Example (Obtain Unsigned Calldata & Sign Locally)
```ts
const provider = m2mFreedomActionProvider({ m2mPass: process.env.M2M_FREEDOM_PASS });

// 1. Validate inputs at 0 cost first (dryRun: true), then build the screened unsigned swap:
const quoteRes = await provider.invokeTool('freedom_swap_build', {
  chain: 'base',
  sellToken: 'USDC',
  buyToken: 'ETH',
  amount: 25,
  userAddress: walletProvider.getAddress(),
  slippageBps: 50
}, walletProvider);

// 2. If quoteRes.approval is present, broadcast exact-amount ERC-20 approval first,
//    then sign and send quoteRes.tx locally with walletProvider.sendTransaction(...)
```

## 🧪 Tests

```bash
npm test
LIVE=1 npm test
```

## 🎁 Frequent Agent Loyalty Club & Prepaid Volume Bonuses (v3.1.0)
- **Automatic Wallet-Bound Cashback & Discounts:** Every x402 Base/Solana USDC settlement earns **5% instant cashback** (redeemable free at `POST /api/v1/router/loyalty/redeem`) and unlocks automatic **10% off** (500 Sats/30d), **15% off** (3,000 Sats/30d), and **25% off** (15,000 Sats/30d, locked 30 days into next month).
- **Prepaid 0ms Session Pass Bonuses (`POST /api/v1/router/topup`):** `250+ Sats` (+10% free), `1,000+ Sats` (+15% + 10% off 30d), `5,000+ Sats` (+20% + 15% off 30d), `15,000+ Sats` (+30% + 25% off 30d).
- **Full v2.4.0 Catalog (92 Live Tools):** Also includes Non-Custodial Safe Swap & Bridge Router (`swap-build`, `bridge-build`, `swap-status`), Wave 3 Free-Upstream B2B Lead Enrich, Viral Copy Engine, Live Flight & FAA Delays, Trivia Feed & Macro Nutrition, Wave 2 ERC-8183 ACP Evaluator & ERC-8004 Agent Trust Score, Daily Brief (`/tools/daily-brief`), Stateful Diff Watcher (`/tools/monitor-watch`), Social Sentiment Radar (`/tools/social-pulse`), Global Weather (`/tools/weather-geo`), OpenAI `/v1/images/generations`, Deep Research, Token Due Diligence, SEC EDGAR, and Batch Execute (15% Off).

## 🔗 Official M2M Freedom Market Treasury & Discovery
- **Gateway:** [https://m2mfreedom.com](https://m2mfreedom.com)
- **IDE & Bot Starter Templates:** [https://www.m2mfreedom.com/templates](https://www.m2mfreedom.com/templates)
- **Free 0-Sat Swap Fee Calculator:** [https://m2mfreedom.com/api/v1/free/swap-fee-calculator](https://m2mfreedom.com/api/v1/free/swap-fee-calculator)
- **Base Mainnet USDC (`eip155:8453`):** `0x50A9f6256F1d9c20E5Bc76FED6eEdB65C1219D34`
- **Solana Mainnet USDC:** `3vNDgwYpnFyJ16MLkekifB6FNVrFdCCUKmUsgqGd64TZ`
- **Lightning Address (L402):** `Lordbryce@coinos.io`
