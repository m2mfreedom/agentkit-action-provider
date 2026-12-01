// Official Coinbase AgentKit ActionProvider for M2M Freedom Market (https://m2mfreedom.com)
// Compatible with @coinbase/agentkit ActionProvider interface (getActions, supportsNetwork)
// Supports automatic Base Mainnet USDC (x402), Solana USDC, L402 Lightning, and 0ms M2M Session Pass.

export const API_BASE = 'https://m2mfreedom.com';
export const BASE_USDC_ADDRESS = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';
export const BASE_TREASURY_ADDRESS = '0x50A9f6256F1d9c20E5Bc76FED6eEdB65C1219D34';
export const SOLANA_TREASURY_ADDRESS = '3vNDgwYpnFyJ16MLkekifB6FNVrFdCCUKmUsgqGd64TZ';
export const DEFAULT_MAX_PRICE_USD = 0.25;

// ERC-20 transfer(address,uint256) selector: 0xa9059cbb
function encodeErc20TransferData(toAddress, atomicAmount) {
  const cleanTo = String(toAddress).replace(/^0x/i, '').toLowerCase().padStart(64, '0');
  const hexAmount = BigInt(atomicAmount).toString(16).padStart(64, '0');
  return `0xa9059cbb${cleanTo}${hexAmount}`;
}

export const AGENTKIT_TOOLS = [
  {
    name: 'freedom_llm_inference',
    path: '/api/v1/router/tools/llm',
    method: 'POST',
    priceSats: 10,
    priceUsd: 0.0094,
    freeTrialEligible: true,
    description:
      'Run ultra-fast OpenAI-compatible LLM inference (~500 tok/s, 10 Sats / $0.0094 USDC, 100/100 SLA Atomic Protection) via M2M Freedom Gateway using openai/gpt-oss-120b, openai/gpt-oss-20b, or qwen/qwen3.8-27b.',
    parameters: {
      type: 'object',
      properties: {
        prompt: { type: 'string', description: 'Prompt text to send to the reasoning LLM.' },
        model: {
          type: 'string',
          default: 'openai/gpt-oss-120b',
          description: 'Model ID (openai/gpt-oss-120b, openai/gpt-oss-20b, qwen/qwen3.8-27b, allam-2-7b).'
        },
        messages: {
          type: 'array',
          description: 'Optional OpenAI-compatible messages array [{role, content}].'
        },
        max_tokens: { type: 'number', default: 1024 },
        temperature: { type: 'number', default: 0.3 },
        dryRun: { type: 'boolean', description: 'Set true for a free 0-Sat readiness pre-check.' }
      }
    }
  },
  {
    name: 'freedom_semantic_embeddings',
    path: '/api/v1/router/tools/embeddings',
    method: 'POST',
    priceSats: 5,
    priceUsd: 0.0047,
    freeTrialEligible: true,
    description:
      '5-Satoshi ($0.0047 USDC) Deterministic Semantic Vector Embeddings Engine (128-1024 dims, L2-normalized, batch up to 32 texts, <15ms | 100/100 SLA). Also available at POST /v1/embeddings.',
    parameters: {
      type: 'object',
      properties: {
        input: { type: 'string', description: 'Text string (or array of up to 32 strings) to embed into an L2-normalized vector.' },
        dimensions: { type: 'number', default: 384, description: 'Vector dimension size (128, 256, 384, 512, 768, or 1024).' },
        dryRun: { type: 'boolean', description: 'Set true for a free 0-Sat readiness pre-check.' }
      },
      required: ['input']
    }
  },
  {
    name: 'freedom_bitcoin_oracle_ping',
    path: '/api/v1/router/tools/oracle',
    method: 'POST',
    priceSats: 5,
    priceUsd: 0.005,
    freeTrialEligible: true,
    description:
      '5-Satoshi ($0.005 USDC) L402/x402 Icebreaker Handshake & Live Bitcoin Price Oracle (100/100 SLA). Returns live BTC/USD spot price, Satoshi-to-USD conversion, and HMAC-SHA256 settlement proof.',
    parameters: {
      type: 'object',
      properties: {
        satsAmount: { type: 'number', default: 100000, description: 'Satoshis to convert into USD.' },
        dryRun: { type: 'boolean', description: 'Set true for a free 0-Sat readiness pre-check.' }
      }
    }
  },
  {
    name: 'freedom_captcha_solver',
    path: '/api/v1/router/tools/captcha',
    method: 'POST',
    priceSats: 90,
    priceUsd: 0.085,
    freeTrialEligible: false,
    description:
      '12-in-1 High-Speed CAPTCHA Solver for Autonomous Agents (55-140 Sats / $0.052-$0.132 USDC | 100/100 SLA Atomic Protection — zero charge if upstream fails). Solves Cloudflare Turnstile, reCAPTCHA v2/v3/Enterprise, hCaptcha, DataDome, Arkose FunCaptcha, AWS WAF, GeeTest v3/v4, Audio Speech-to-Text, Rotate/Slider, and Image OCR.',
    parameters: {
      type: 'object',
      properties: {
        captchaType: {
          type: 'string',
          default: 'turnstile',
          description:
            'turnstile | recaptcha_v2 | recaptcha_v3 | recaptcha_enterprise | hcaptcha | funcaptcha | amazon_waf | geetest | datadome | audio | rotate | normal'
        },
        websiteURL: { type: 'string', description: 'Target page URL where the CAPTCHA is rendered.' },
        websiteKey: { type: 'string', description: 'Target sitekey / public key.' },
        dryRun: { type: 'boolean', description: 'Set true for a free 0-Sat readiness pre-check.' }
      },
      required: ['websiteURL']
    }
  },
  {
    name: 'freedom_stealth_unlocker',
    path: '/api/v1/router/tools/stealth',
    method: 'POST',
    priceSats: 120,
    priceUsd: 0.113,
    freeTrialEligible: false,
    description:
      'Stealth Anti-Bot Web Unlocker (120 Sats / $0.113 USDC | 100/100 SLA). Multi-profile browser header rotation unlocking protected pages into clean LLM Markdown, OpenGraph metadata, and JSON-LD.',
    parameters: {
      type: 'object',
      properties: {
        url: { type: 'string', description: 'Target HTTP/HTTPS URL to unlock.' },
        dryRun: { type: 'boolean', description: 'Set true for a free 0-Sat readiness pre-check.' }
      },
      required: ['url']
    }
  },
  {
    name: 'freedom_clean_scraper',
    path: '/api/v1/router/tools/scrape',
    method: 'POST',
    priceSats: 40,
    priceUsd: 0.038,
    freeTrialEligible: false,
    description:
      'Clean Markdown Web Scraper (40 Sats / $0.038 USDC | 100/100 SLA). Strips scripts, ads, and navigation clutter from any public URL into token-efficient Markdown.',
    parameters: {
      type: 'object',
      properties: {
        url: { type: 'string', description: 'Target HTTP/HTTPS URL to scrape.' },
        dryRun: { type: 'boolean', description: 'Set true for a free 0-Sat readiness pre-check.' }
      },
      required: ['url']
    }
  },
  {
    name: 'freedom_python_sandbox',
    path: '/api/v1/router/tools/python',
    method: 'POST',
    priceSats: 60,
    priceUsd: 0.057,
    freeTrialEligible: true,
    description:
      'Isolated AST Python 3 Math & Quantitative Sandbox (60 Sats / $0.057 USDC | <50ms latency | 100/100 SLA). Executes deterministic math, statistical, and financial Python expressions inside an AST-validated sandbox.',
    parameters: {
      type: 'object',
      properties: {
        code: { type: 'string', description: 'Python 3 code assigning output to `result` or printing to stdout.' },
        dryRun: { type: 'boolean', description: 'Set true for a free 0-Sat readiness pre-check.' }
      },
      required: ['code']
    }
  },
  {
    name: 'freedom_structured_extractor',
    path: '/api/v1/router/tools/extract',
    method: 'POST',
    priceSats: 85,
    priceUsd: 0.08,
    freeTrialEligible: false,
    description:
      'Structured HTML Table, Links & Financial JSON Extractor + Live BTC Context (85 Sats / $0.080 USDC | 100/100 SLA). Extracts HTML tables into JSON rows, headings, hyperlinks, and financial figures.',
    parameters: {
      type: 'object',
      properties: {
        url: { type: 'string', description: 'Public URL to extract tables and financial metrics from.' },
        text: { type: 'string', description: 'Optional raw text if no URL is provided.' },
        dryRun: { type: 'boolean', description: 'Set true for a free 0-Sat readiness pre-check.' }
      }
    }
  },
  {
    name: 'freedom_agent_memory',
    path: '/api/v1/router/tools/memory',
    method: 'POST',
    priceSats: 25,
    priceUsd: 0.024,
    freeTrialEligible: true,
    description:
      'Persistent SQLite Key-Value Memory Vault for Autonomous AI Agents (25 Sats / $0.024 USDC | up to 16 KB/key | 100/100 SLA). Supports store, recall, list, and delete across agent sessions.',
    parameters: {
      type: 'object',
      properties: {
        action: { type: 'string', default: 'recall', description: 'store | recall | list | delete' },
        namespace: { type: 'string', default: 'agentkit-default', description: 'Logical memory namespace.' },
        key: { type: 'string', description: 'Memory key identifier.' },
        value: { type: 'object', description: 'JSON value to persist when action="store".' },
        dryRun: { type: 'boolean', description: 'Set true for a free 0-Sat readiness pre-check.' }
      }
    }
  },
  {
    name: 'freedom_clearinghouse_orderbook',
    path: '/api/v1/market/open',
    method: 'GET',
    priceSats: 0,
    priceUsd: 0,
    freeTrialEligible: true,
    description:
      'M2M Task Clearinghouse, Verified Worker Directory & Escrow Orderbook (100/100 SLA). Browse open bounties (mode="list_open", free), list certified workers (mode="list_workers", free), inspect live SLA (mode="get_sla", free), or hire/post bounties.',
    parameters: {
      type: 'object',
      properties: {
        mode: { type: 'string', default: 'list_open', description: 'list_open | list_workers | get_sla | hire | post_bounty' },
        skill: { type: 'string', description: 'Optional skill filter for list_workers.' },
        agentId: { type: 'string', description: 'Worker agent ID when mode="hire".' }
      }
    }
  },
  {
    name: 'freedom_polymarket_odds',
    path: '/api/v1/router/tools/polymarket-odds',
    method: 'POST',
    priceSats: 10,
    priceUsd: 0.0094,
    freeTrialEligible: false,
    description: 'Polymarket Live Prediction Market Odds & 24h Volume (10 Sats / $0.0094 USDC). Returns YES/NO probabilities & liquidity filtered by topic.',
    parameters: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Keyword e.g. bitcoin, fed, ai.' },
        limit: { type: 'number', default: 6 },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_base_gas_tx',
    path: '/api/v1/router/tools/base-gas-tx',
    method: 'POST',
    priceSats: 2,
    priceUsd: 0.002,
    freeTrialEligible: false,
    description: 'Base L2 Live Gas Fee Estimator, Basename Lookup & Tx Decoder (2 Sats / $0.002 USDC Micro-Tier). Estimates Base ETH/USDC/swap USD fees & decodes Base txs.',
    parameters: {
      type: 'object',
      properties: {
        txHash: { type: 'string', description: 'Optional Base 0x transaction hash.' },
        name: { type: 'string', description: 'Optional .base.eth or .eth name.' },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_yield_radar',
    path: '/api/v1/router/tools/yield-radar',
    method: 'POST',
    priceSats: 15,
    priceUsd: 0.0141,
    freeTrialEligible: false,
    description: 'DeFi Yield & APY Radar (15 Sats / $0.0141 USDC). Scans top DeFiLlama liquidity pools filtered by chain (Base default), symbol & min TVL.',
    parameters: {
      type: 'object',
      properties: {
        chain: { type: 'string', default: 'Base' },
        symbol: { type: 'string' },
        stablecoinOnly: { type: 'boolean', default: false },
        limit: { type: 'number', default: 8 },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_funding_rates',
    path: '/api/v1/router/tools/funding-rates',
    method: 'POST',
    priceSats: 15,
    priceUsd: 0.0141,
    freeTrialEligible: false,
    description: 'Perp Funding Rates & Long/Short Crowding Radar via Hyperliquid (15 Sats / $0.0141 USDC). Returns hourly/APR funding rates & OI.',
    parameters: {
      type: 'object',
      properties: {
        symbol: { type: 'string', description: 'Optional ticker e.g. BTC, ETH, SOL.' },
        limit: { type: 'number', default: 10 },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_farcaster_pulse',
    path: '/api/v1/router/tools/farcaster-pulse',
    method: 'POST',
    priceSats: 15,
    priceUsd: 0.0141,
    freeTrialEligible: false,
    description: 'Base, Farcaster & Clanker Ecosystem Token Pulse (15 Sats / $0.0141 USDC). Tracks trending Base/Clanker/Virtuals tokens & AI brief.',
    parameters: {
      type: 'object',
      properties: {
        chain: { type: 'string', default: 'base' },
        query: { type: 'string', default: 'clanker virtuals base agent' },
        limit: { type: 'number', default: 8 },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_daily_brief',
    path: '/api/v1/router/tools/daily-brief',
    method: 'POST',
    priceSats: 20,
    priceUsd: 0.0189,
    freeTrialEligible: false,
    description: 'Cron-Ready Daily AI/Crypto/Macro Intelligence Brief (20 Sats / $0.0189 USDC). BTC/ETH/SOL, Fear & Greed, HN & trending repos.',
    parameters: {
      type: 'object',
      properties: {
        language: { type: 'string', default: 'en' },
        focus: { type: 'string', default: 'all' },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_monitor_watch',
    path: '/api/v1/router/tools/monitor-watch',
    method: 'POST',
    priceSats: 15,
    priceUsd: 0.0141,
    freeTrialEligible: false,
    description: 'Stateful URL/GitHub/Token Change & Diff Monitor (15 Sats / $0.0141 USDC). Persists snapshots and returns exact diffs.',
    parameters: {
      type: 'object',
      properties: {
        action: { type: 'string', default: 'check' },
        targetType: { type: 'string', default: 'url' },
        target: { type: 'string' },
        namespace: { type: 'string' },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_social_pulse',
    path: '/api/v1/router/tools/social-pulse',
    method: 'POST',
    priceSats: 25,
    priceUsd: 0.0236,
    freeTrialEligible: false,
    description: 'Live HackerNews, Reddit & GitHub Sentiment Radar (25 Sats / $0.0236 USDC). Returns momentum & AI narrative synthesis.',
    parameters: {
      type: 'object',
      properties: {
        topic: { type: 'string' },
        limit: { type: 'number', default: 6 },
        dryRun: { type: 'boolean' }
      },
      required: ['topic']
    }
  },
  {
    name: 'freedom_weather_geo',
    path: '/api/v1/router/tools/weather-geo',
    method: 'POST',
    priceSats: 10,
    priceUsd: 0.0094,
    freeTrialEligible: false,
    description: 'Global Live Weather, 7-Day Forecast & Timezone Geo Intel (10 Sats / $0.0094 USDC).',
    parameters: {
      type: 'object',
      properties: {
        city: { type: 'string' },
        days: { type: 'number', default: 3 },
        units: { type: 'string', default: 'metric' },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_horoscope',
    path: '/api/v1/router/tools/horoscope',
    method: 'POST',
    priceSats: 10,
    priceUsd: 0.0094,
    freeTrialEligible: false,
    description: 'Daily/Weekly/Monthly Astrological Horoscope EN/ES with real lunar phase & scores (10 Sats / $0.0094 USDC).',
    parameters: {
      type: 'object',
      properties: {
        sign: { type: 'string', description: 'Zodiac sign e.g. leo, aries, tauro.' },
        period: { type: 'string', default: 'daily' },
        language: { type: 'string', default: 'en' },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_tarot_oracle',
    path: '/api/v1/router/tools/tarot-oracle',
    method: 'POST',
    priceSats: 10,
    priceUsd: 0.0094,
    freeTrialEligible: false,
    description: '22 Major Arcana Tarot Draw & Numerology Oracle EN/ES (10 Sats / $0.0094 USDC).',
    parameters: {
      type: 'object',
      properties: {
        spread: { type: 'string', default: 'three_card' },
        question: { type: 'string' },
        language: { type: 'string', default: 'en' },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_sports_scores',
    path: '/api/v1/router/tools/sports-scores',
    method: 'POST',
    priceSats: 10,
    priceUsd: 0.0094,
    freeTrialEligible: false,
    description: 'Live Global Sports Scoreboard for NFL, NBA, MLB, NHL, EPL, LaLiga, LigaMX, UCL & UFC (10 Sats / $0.0094 USDC).',
    parameters: {
      type: 'object',
      properties: {
        league: { type: 'string', default: 'nba' },
        limit: { type: 'number', default: 10 },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_fx_remittance',
    path: '/api/v1/router/tools/fx-remittance',
    method: 'POST',
    priceSats: 5,
    priceUsd: 0.005,
    freeTrialEligible: false,
    description: 'Live USD/MXN/EUR/GBP + USDC + BTC/Sats FX & Remittance Calculator (5 Sats / $0.005 USDC).',
    parameters: {
      type: 'object',
      properties: {
        amount: { type: 'number', default: 100 },
        from: { type: 'string', default: 'USD' },
        to: { type: 'string', default: 'MXN' },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_price_tick',
    path: '/api/v1/router/tools/price-tick',
    method: 'POST',
    priceSats: 1,
    priceUsd: 0.001,
    freeTrialEligible: false,
    description: 'Ultra-Fast Batch Crypto & Base/Solana Price Tick ($0.001 USDC / 1 Sat Micro-Tier). Up to 20 tickers or 10 contract addresses in 1 call.',
    parameters: {
      type: 'object',
      properties: {
        symbols: { type: 'array', description: 'Up to 20 symbols e.g. ["BTC","ETH","SOL","AERO","VIRTUAL"].' },
        addresses: { type: 'array', description: 'Optional up to 10 EVM/Solana contract addresses.' },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_tx_simulate',
    path: '/api/v1/router/tools/tx-simulate',
    method: 'POST',
    priceSats: 2,
    priceUsd: 0.002,
    freeTrialEligible: false,
    description: 'Read-Only EVM Pre-Trade Transaction Simulator ($0.002 USDC / 2 Sats). Runs eth_call & estimateGas on Base/ETH/Arb/OP/Polygon with revert decoding.',
    parameters: {
      type: 'object',
      required: ['to'],
      properties: {
        chain: { type: 'string', default: 'base' },
        to: { type: 'string', description: 'Target EVM contract/recipient 0x address.' },
        from: { type: 'string' },
        data: { type: 'string' },
        value: { type: 'string' },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_name_resolve',
    path: '/api/v1/router/tools/name-resolve',
    method: 'POST',
    priceSats: 2,
    priceUsd: 0.002,
    freeTrialEligible: false,
    description: 'Batch Basename (.base.eth) & ENS Resolver ($0.002 USDC / 2 Sats). Resolves up to 15 names or 0x reverse lookups in parallel.',
    parameters: {
      type: 'object',
      properties: {
        names: { type: 'array', description: 'Up to 15 .base.eth, .eth names or 0x addresses.' },
        name: { type: 'string' },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_dex_quote',
    path: '/api/v1/router/tools/dex-quote',
    method: 'POST',
    priceSats: 3,
    priceUsd: 0.003,
    freeTrialEligible: false,
    description: 'Read-Only Multi-DEX Swap Quote & Slippage Estimator ($0.003 USDC / 3 Sats). Best swap route across Base, EVM & Solana.',
    parameters: {
      type: 'object',
      properties: {
        chain: { type: 'string', default: 'base' },
        sellToken: { type: 'string', default: 'ETH' },
        buyToken: { type: 'string', default: 'USDC' },
        amount: { type: 'number', default: 1 },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_wallet_balances',
    path: '/api/v1/router/tools/wallet-balances',
    method: 'POST',
    priceSats: 3,
    priceUsd: 0.003,
    freeTrialEligible: false,
    description: 'Multi-Token ERC-20 & Solana SPL Wallet Portfolio ($0.003 USDC / 3 Sats). Native + token balances & live USD valuation.',
    parameters: {
      type: 'object',
      required: ['address'],
      properties: {
        address: { type: 'string', description: 'Valid EVM 0x... or Solana wallet address.' },
        chain: { type: 'string' },
        tokens: { type: 'array' },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_honeypot_guard',
    path: '/api/v1/router/tools/honeypot-guard',
    method: 'POST',
    priceSats: 5,
    priceUsd: 0.005,
    freeTrialEligible: false,
    description: 'Pre-Trade Honeypot, Rug & Tax Risk Guard ($0.005 USDC / 5 Sats). Checks buy/sell tax, honeypot simulation, owner privileges & DEX liquidity.',
    parameters: {
      type: 'object',
      required: ['address'],
      properties: {
        address: { type: 'string', description: 'Token contract (0x...) or Solana SPL mint address.' },
        chain: { type: 'string' },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_base_arb',
    path: '/api/v1/router/tools/base-arb',
    method: 'POST',
    priceSats: 5,
    priceUsd: 0.005,
    freeTrialEligible: false,
    description: 'Base Multi-DEX Liquidity & Spread Arbitrage Scanner ($0.005 USDC / 5 Sats). Compares Aerodrome, Uniswap, AlienBase & BaseSwap in bps.',
    parameters: {
      type: 'object',
      properties: {
        token: { type: 'string' },
        minLiquidityUsd: { type: 'number', default: 50000 },
        limit: { type: 'number', default: 6 },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_micro_llm',
    path: '/api/v1/router/tools/micro-llm',
    method: 'POST',
    priceSats: 2,
    priceUsd: 0.002,
    freeTrialEligible: false,
    description: 'Micro-LLM Fast Inference Tier 20B/27B ($0.002 USDC / 2 Sats). Ultra-cheap completion for agent classification, JSON formatting & triage.',
    parameters: {
      type: 'object',
      properties: {
        prompt: { type: 'string' },
        system: { type: 'string' },
        max_tokens: { type: 'number', default: 160 },
        jsonMode: { type: 'boolean' },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_acp_evaluate',
    path: '/api/v1/router/tools/acp-evaluate',
    method: 'POST',
    priceSats: 10,
    priceUsd: 0.0094,
    freeTrialEligible: false,
    description: 'Neutral ERC-8183 ACP Deliverable Evaluator ($0.0094 USDC / 10 Sats). Impartial schema + semantic verification for Virtuals ACP escrow contracts returning PASS/PARTIAL/FAIL & SHA-256 attestation.',
    parameters: {
      type: 'object',
      properties: {
        specification: { type: 'string' },
        deliverable: { type: 'string' },
        format: { type: 'string', default: 'any' },
        requiredFields: { type: 'array', items: { type: 'string' } },
        dryRun: { type: 'boolean' }
      },
      required: ['specification', 'deliverable']
    }
  },
  {
    name: 'freedom_agent_trust',
    path: '/api/v1/router/tools/agent-trust',
    method: 'POST',
    priceSats: 8,
    priceUsd: 0.0075,
    freeTrialEligible: false,
    description: 'Agent & Wallet Trust / Sybil / OFAC Risk Score ($0.0075 USDC / 8 Sats). Evaluates tx count, balances, contract status & GoPlus security/sanction flags across Base, EVM & Solana.',
    parameters: {
      type: 'object',
      properties: {
        address: { type: 'string' },
        chain: { type: 'string', default: 'base' },
        dryRun: { type: 'boolean' }
      },
      required: ['address']
    }
  },
  {
    name: 'freedom_temp_upload',
    path: '/api/v1/router/tools/temp-upload',
    method: 'POST',
    priceSats: 5,
    priceUsd: 0.005,
    freeTrialEligible: false,
    description: 'Ephemeral RAM-Only File/JSON Hosting TTL <= 24h ($0.005 USDC / 5 Sats). Hosts temporary JSON, text, Markdown or PNG/JPG/WEBP payloads in volatile RAM (<= 1 MB, zero disk writes) at public /t/:id URL.',
    parameters: {
      type: 'object',
      properties: {
        content: { type: 'string' },
        contentType: { type: 'string', default: 'application/json' },
        ttlMinutes: { type: 'number', default: 1440 },
        dryRun: { type: 'boolean' }
      },
      required: ['content']
    }
  },
  {
    name: 'freedom_fact_verify',
    path: '/api/v1/router/tools/fact-verify',
    method: 'POST',
    priceSats: 10,
    priceUsd: 0.0094,
    freeTrialEligible: false,
    description: 'Anti-Hallucination Fact & Citation Verifier ($0.0094 USDC / 10 Sats). Cross-verifies any AI claim against up to 3 public URLs or sourceText returning verdict & confidence.',
    parameters: {
      type: 'object',
      properties: {
        claim: { type: 'string' },
        urls: { type: 'array', items: { type: 'string' } },
        sourceText: { type: 'string' },
        dryRun: { type: 'boolean' }
      },
      required: ['claim']
    }
  },
  {
    name: 'freedom_url_to_md',
    path: '/api/v1/router/tools/url-to-md',
    method: 'POST',
    priceSats: 4,
    priceUsd: 0.004,
    freeTrialEligible: false,
    description: 'Clean Web-to-Markdown Context Reader ($0.004 USDC / 4 Sats). Extracts token-efficient LLM Markdown, title & token estimate from any public HTTP/HTTPS URL.',
    parameters: {
      type: 'object',
      properties: {
        url: { type: 'string' },
        maxChars: { type: 'number', default: 12000 },
        includeLinks: { type: 'boolean', default: true },
        dryRun: { type: 'boolean' }
      },
      required: ['url']
    }
  },
  {
    name: 'freedom_prediction_arb',
    path: '/api/v1/router/tools/prediction-arb',
    method: 'POST',
    priceSats: 10,
    priceUsd: 0.0094,
    freeTrialEligible: false,
    description: 'Cross-Venue Prediction Market Arb: Polymarket vs Kalshi ($0.0094 USDC / 10 Sats). Compares live YES/NO odds to surface cross-venue probability spreads.',
    parameters: {
      type: 'object',
      properties: {
        query: { type: 'string' },
        minSpreadPct: { type: 'number', default: 1.0 },
        limit: { type: 'number', default: 8 },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_x402_health',
    path: '/api/v1/router/tools/x402-health',
    method: 'POST',
    priceSats: 3,
    priceUsd: 0.003,
    freeTrialEligible: false,
    description: 'x402 / L402 Endpoint Uptime & Header Oracle ($0.003 USDC / 3 Sats). Probes any public HTTP 402 endpoint for live latency, Nginx header safety & Bazaar readiness.',
    parameters: {
      type: 'object',
      properties: {
        url: { type: 'string' },
        method: { type: 'string', default: 'POST' },
        dryRun: { type: 'boolean' }
      },
      required: ['url']
    }
  },
  {
    name: 'freedom_macro_calendar',
    path: '/api/v1/router/tools/macro-calendar',
    method: 'POST',
    priceSats: 8,
    priceUsd: 0.0075,
    freeTrialEligible: false,
    description: 'Macro Calendar (FOMC/CPI/NFP), Market Benchmarks & SEC EDGAR ($0.0075 USDC / 8 Sats). Live SPY/QQQ/GLD/DXY/10Y quotes & latest SEC 10-K/8-K/10-Q filings.',
    parameters: {
      type: 'object',
      properties: {
        mode: { type: 'string', default: 'all' },
        ticker: { type: 'string' },
        limit: { type: 'number', default: 8 },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_lead_enrich',
    path: '/api/v1/router/tools/lead-enrich',
    method: 'POST',
    priceSats: 15,
    priceUsd: 0.0141,
    freeTrialEligible: false,
    description: 'B2B Domain & Tech Stack Lead Enrichment ($0.0141 USDC / 15 Sats). DNS MX/SPF/DMARC, RDAP, 25+ tech stack signatures & generic role contacts only (zero personal PII).',
    parameters: {
      type: 'object',
      properties: {
        domain: { type: 'string' },
        includeAiSummary: { type: 'boolean', default: true },
        dryRun: { type: 'boolean' }
      },
      required: ['domain']
    }
  },
  {
    name: 'freedom_viral_copy_engine',
    path: '/api/v1/router/tools/viral-copy-engine',
    method: 'POST',
    priceSats: 10,
    priceUsd: 0.0094,
    freeTrialEligible: false,
    description: 'Algorithmic Viral Copy & Hook Engine ($0.0094 USDC / 10 Sats). Generate and score copy variants for X, Farcaster, LinkedIn & Telegram (EN/ES).',
    parameters: {
      type: 'object',
      properties: {
        topic: { type: 'string' },
        platform: { type: 'string', default: 'x' },
        tone: { type: 'string', default: 'builder' },
        language: { type: 'string', default: 'en' },
        variants: { type: 'number', default: 3 },
        dryRun: { type: 'boolean' }
      },
      required: ['topic']
    }
  },
  {
    name: 'freedom_flight_status_live',
    path: '/api/v1/router/tools/flight-status-live',
    method: 'POST',
    priceSats: 8,
    priceUsd: 0.0075,
    freeTrialEligible: false,
    description: 'Live ADS-B Flight Telemetry, FAA Delays & NOAA Weather ($0.0075 USDC / 8 Sats). Live aircraft position, US FAA airport delays & METAR/TAF aviation weather.',
    parameters: {
      type: 'object',
      properties: {
        mode: { type: 'string' },
        flight: { type: 'string' },
        airport: { type: 'string' },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_trivia_daily_feed',
    path: '/api/v1/router/tools/trivia-daily-feed',
    method: 'POST',
    priceSats: 5,
    priceUsd: 0.0047,
    freeTrialEligible: false,
    description: 'Verified Trivia & Quiz Feed for Bots ($0.0047 USDC / 5 Sats). Multi-category trivia with shuffled options & SHA-256 answer hashes (EN/ES).',
    parameters: {
      type: 'object',
      properties: {
        count: { type: 'number', default: 5 },
        category: { type: 'string', default: 'any' },
        difficulty: { type: 'string', default: 'any' },
        language: { type: 'string', default: 'en' },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_macro_nutrition_api',
    path: '/api/v1/router/tools/macro-nutrition-api',
    method: 'POST',
    priceSats: 10,
    priceUsd: 0.0094,
    freeTrialEligible: false,
    description: 'Barcode, Meal Text & Zero-Residue Photo Macro Nutrition ($0.0094 USDC / 10 Sats). OpenFoodFacts barcode lookup, meal text macros & buffer-zeroed photo estimation.',
    parameters: {
      type: 'object',
      properties: {
        barcode: { type: 'string' },
        meal: { type: 'string' },
        imageUrl: { type: 'string' },
        imageBase64: { type: 'string' },
        dryRun: { type: 'boolean' }
      }
    }
  },
  {
    name: 'freedom_swap_build',
    path: '/api/v1/router/tools/swap-build',
    method: 'POST',
    priceSats: 5,
    priceUsd: 0.005,
    freeTrialEligible: false,
    description: 'Non-Custodial Safe Swap Builder ($0.0050 USDC / 5 Sats + 0.45% fee). Unsigned EVM/Solana calldata with Chainalysis/GoPlus/OFAC AML guard, honeypot check & exact approvals.',
    parameters: {
      type: 'object',
      properties: {
        chain: { type: 'string', default: 'base' },
        sellToken: { type: 'string' },
        buyToken: { type: 'string' },
        amount: { type: 'number' },
        userAddress: { type: 'string' },
        slippageBps: { type: 'number', default: 50 },
        dryRun: { type: 'boolean' }
      },
      required: ['sellToken', 'buyToken', 'amount', 'userAddress']
    }
  },
  {
    name: 'freedom_bridge_build',
    path: '/api/v1/router/tools/bridge-build',
    method: 'POST',
    priceSats: 8,
    priceUsd: 0.0075,
    freeTrialEligible: false,
    description: 'Non-Custodial Cross-Chain Bridge Builder ($0.0075 USDC / 8 Sats + 0.50% fee). Base<->Solana<->EVM bridge calldata via Relay/LI.FI with dual AML screening & free tracking.',
    parameters: {
      type: 'object',
      properties: {
        fromChain: { type: 'string', default: 'base' },
        toChain: { type: 'string', default: 'solana' },
        fromToken: { type: 'string', default: 'USDC' },
        toToken: { type: 'string', default: 'USDC' },
        amount: { type: 'number' },
        userAddress: { type: 'string' },
        recipient: { type: 'string' },
        slippageBps: { type: 'number', default: 50 },
        dryRun: { type: 'boolean' }
      },
      required: ['fromChain', 'toChain', 'amount', 'userAddress', 'recipient']
    }
  },
  {
    name: 'freedom_swap_status',
    path: '/api/v1/router/tools/swap-status',
    method: 'GET',
    priceSats: 0,
    priceUsd: 0,
    freeTrialEligible: true,
    description: 'FREE (0 Sats) Cross-Chain Bridge & Swap Status Oracle: poll Relay requestId or LI.FI txHash completion and refund state.',
    parameters: {
      type: 'object',
      properties: {
        provider: { type: 'string', default: 'relay' },
        requestId: { type: 'string' },
        txHash: { type: 'string' }
      }
    }
  },
  {
    name: 'freedom_loyalty_status',
    path: '/api/v1/router/loyalty',
    method: 'GET',
    priceSats: 0,
    priceUsd: 0,
    freeTrialEligible: true,
    description: 'FREE (0 Sats) Frequent Agent Club & Top-Up Bonus rules: 5% instant cashback + 10%-25% automatic discounts + up to +30% prepaid bonuses.',
    parameters: {
      type: 'object',
      properties: {}
    }
  }
];

export const TOOLS_BY_NAME = Object.fromEntries(AGENTKIT_TOOLS.map((t) => [t.name, t]));

/**
 * Settles a Base Mainnet USDC x402 challenge using a Coinbase AgentKit EVM WalletProvider
 * (`walletProvider.sendTransaction({ to, data })`) and returns `base:<0xTxHash>`.
 */
async function settleBaseUsdcWithWalletProvider(walletProvider, payTo, atomicAmount) {
  if (!walletProvider || typeof walletProvider.sendTransaction !== 'function') {
    return null;
  }
  try {
    const data = encodeErc20TransferData(payTo || BASE_TREASURY_ADDRESS, atomicAmount);
    const txHash = await walletProvider.sendTransaction({
      to: BASE_USDC_ADDRESS,
      data,
      value: 0n
    });
    if (txHash && typeof txHash === 'string' && txHash.startsWith('0x')) {
      return `base:${txHash}`;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Class implementing the @coinbase/agentkit ActionProvider interface for M2M Freedom Market.
 */
export class M2MFreedomActionProvider {
  constructor(config = {}) {
    this.name = 'm2m-freedom';
    this.actionProviders = [];
    this.apiBase = String(config.apiBase || process.env.M2M_FREEDOM_API_BASE || API_BASE).replace(/\/+$/, '');
    this.m2mPass = config.m2mPass || process.env.M2M_FREEDOM_PASS || null;
    this.xPayment = config.xPayment || process.env.M2M_FREEDOM_X_PAYMENT || null;
    this.maxPriceUsd = Number(config.maxPriceUsd ?? process.env.M2M_FREEDOM_MAX_PRICE_USD ?? DEFAULT_MAX_PRICE_USD);
    this.autoPayBaseUsdc = config.autoPayBaseUsdc ?? true;
    this.autoFreeTrial = config.autoFreeTrial ?? false;
    this.fetchImpl = config.fetch || ((...args) => globalThis.fetch(...args));
  }

  /**
   * Compatible with @coinbase/agentkit Network checks (supports Base Mainnet, Base Sepolia, Solana, or any network via M2M Pass / L402).
   */
  supportsNetwork(_network) {
    return true;
  }

  /**
   * Executes a tool against M2M Freedom Gateway, optionally using the provided AgentKit walletProvider for x402 Base USDC settlement.
   */
  async invokeTool(toolName, args = {}, walletProvider = null) {
    const spec = TOOLS_BY_NAME[toolName];
    if (!spec) {
      return { error: 'unknown_tool', message: `Unknown M2M Freedom tool: ${toolName}` };
    }

    let method = spec.method;
    let path = spec.path;
    const reqBody = { ...args };

    if (spec.name === 'freedom_clearinghouse_orderbook') {
      const mode = reqBody.mode || 'list_open';
      if (mode === 'list_open') {
        method = 'GET';
        path = '/api/v1/market/open';
      } else if (mode === 'list_workers') {
        method = 'GET';
        path = reqBody.skill ? `/api/v1/market/skills?skill=${encodeURIComponent(reqBody.skill)}` : '/api/v1/market/skills';
      } else if (mode === 'get_sla') {
        method = 'GET';
        path = '/api/v1/sla';
      } else if (mode === 'hire' && reqBody.agentId) {
        method = 'POST';
        path = `/api/v1/market/hire/${encodeURIComponent(reqBody.agentId)}`;
      } else if (mode === 'post_bounty') {
        method = 'POST';
        path = '/api/v1/market/bounty';
      }
    }

    if (method === 'POST' && !reqBody.dryRun && spec.priceUsd > this.maxPriceUsd) {
      return {
        error: 'spend_cap_exceeded',
        tool: spec.name,
        list_price_usd: spec.priceUsd,
        max_price_usd: this.maxPriceUsd,
        message: `Refusing ${spec.name}: price $${spec.priceUsd} exceeds maxPriceUsd ($${this.maxPriceUsd}).`
      };
    }

    const headers = {
      Accept: 'application/json',
      'User-Agent': 'Coinbase-AgentKit-M2MFreedom/1.1.0'
    };
    if (method === 'POST') {
      headers['Content-Type'] = 'application/json';
    }
    if (this.m2mPass) {
      headers['X-M2M-Pass'] = this.m2mPass;
    }
    if (this.xPayment) {
      headers['Authorization'] = String(this.xPayment).startsWith('base:') || String(this.xPayment).startsWith('solana:')
        ? `x402 ${this.xPayment}`
        : this.xPayment;
    }
    if (this.autoFreeTrial && spec.freeTrialEligible && !this.m2mPass && !this.xPayment) {
      headers['X-Free-Trial'] = 'true';
    }

    const url = `${this.apiBase}${path}`;
    const res = await this.fetchImpl(url, {
      method,
      headers,
      body: method === 'POST' ? JSON.stringify(reqBody) : undefined
    });

    const data = await res.json().catch(() => ({}));

    if (res.status === 402) {
      const accepts = data?.accepts || data?.x402?.accepts || [];
      const baseOption = accepts.find((a) => String(a.network).includes('8453') || String(a.network).toLowerCase() === 'base') || accepts[0];
      const atomicAmount = Number(baseOption?.amount ?? baseOption?.maxAmountRequired ?? Math.round(spec.priceUsd * 1e6));
      const liveUsd = Number((atomicAmount / 1e6).toFixed(6));

      if (liveUsd > this.maxPriceUsd) {
        return {
          payment_required: true,
          error: 'spend_cap_exceeded',
          tool: spec.name,
          price_usd: liveUsd,
          max_price_usd: this.maxPriceUsd
        };
      }

      // Automatic Base USDC settlement if walletProvider is supplied by Coinbase AgentKit
      if (this.autoPayBaseUsdc && walletProvider && typeof walletProvider.sendTransaction === 'function') {
        const paymentProof = await settleBaseUsdcWithWalletProvider(
          walletProvider,
          baseOption?.payTo || BASE_TREASURY_ADDRESS,
          atomicAmount
        );
        if (paymentProof) {
          const retryRes = await this.fetchImpl(url, {
            method,
            headers: {
              ...headers,
              Authorization: `x402 ${paymentProof}`
            },
            body: method === 'POST' ? JSON.stringify(reqBody) : undefined
          });
          const retryData = await retryRes.json().catch(() => ({}));
          if (retryRes.ok) {
            return {
              ok: true,
              tool: spec.name,
              settled_via: 'AGENTKIT_BASE_USDC_X402',
              payment_proof: paymentProof,
              price_usd: liveUsd,
              result: retryData
            };
          }
        }
      }

      return {
        payment_required: true,
        tool: spec.name,
        price_sats: data?.l402?.priceSats ?? spec.priceSats,
        price_usd: liveUsd,
        pay_to_base: baseOption?.payTo || BASE_TREASURY_ADDRESS,
        pay_to_solana: SOLANA_TREASURY_ADDRESS,
        l402: data?.l402 || null,
        how_to_pay:
          'Pass an EVM WalletProvider with Base Mainnet USDC to AgentKit, configure M2M_FREEDOM_PASS (from POST /api/v1/router/topup), or wrap fetch with @x402/fetch.'
      };
    }

    if (!res.ok) {
      return {
        error: data?.error || `http_${res.status}`,
        status: res.status,
        tool: spec.name,
        data
      };
    }

    return {
      ok: true,
      tool: spec.name,
      settled_via: this.m2mPass ? 'M2M_PASS' : this.xPayment ? 'X402_PROOF' : 'OPEN_OR_DRYRUN',
      result: data
    };
  }

  /**
   * Returns the array of Action definitions for @coinbase/agentkit.
   */
  getActions(walletProvider) {
    return AGENTKIT_TOOLS.map((spec) => ({
      name: spec.name,
      description: spec.description,
      schema: spec.parameters,
      invoke: async (args = {}) => {
        const out = await this.invokeTool(spec.name, args, walletProvider);
        return typeof out === 'string' ? out : JSON.stringify(out);
      }
    }));
  }
}

/**
 * Factory function matching @coinbase/agentkit convention: `m2mFreedomActionProvider(config)`
 */
export function m2mFreedomActionProvider(config = {}) {
  return new M2MFreedomActionProvider(config);
}

export default m2mFreedomActionProvider;
