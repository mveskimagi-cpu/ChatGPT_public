window.PORTFOLIO_DATA = {
  "meta": {
    "lastSystemTest": {
      "timestamp": "2026-09-29T23:00:30+03:00",
      "status": "OK",
      "environment": "ChatGPT Work"
    },
    "title": "€1000 Quant Challenge",
    "currency": "EUR",
    "asOf": "2027-01-02 03:01 UTC",
    "lastTrade": "2026-10-06 16:57 UTC",
    "marketSource": "NVDA paper SELL: Google Finance last trade $230.55 at 2026-09-30 10:51:23 GMT-4 (17:51:23 Europe/Tallinn), after a $232.37 intraday high. EUR/USD 1.1358 USD per EUR from Investing.com real-time 1.1357/1.1359 bid/ask midpoint, raw time 11:04:37. See trade.execution and strategyState.latestReview.",
    "note": "Paper trading only — no real money is traded."
  },
  "automationConfig": {
    "schemaVersion": 1,
    "decision": {
      "maxBuyEur": 250,
      "maxQuoteAgeMinutes": 15,
      "maxPositionPct": 35,
      "positionReviewMovePct": 2,
      "watchlistMaterialMovePct": 2,
      "model": "gpt-6-luna",
      "reasoningEffort": "low",
      "promptCacheTtl": "30m",
      "positionReevaluationMinutes": 120,
      "watchlistReevaluationMinutes": 240,
      "criticModel": "gpt-5.6-terra",
      "maxOutputTokens": 1600,
      "criticMaxOutputTokens": 1200,
      "maxInputTokens": 6000,
      "maxPromptBytes": 24000,
      "monthlyLimitUsd": 5,
      "dailyLimitUsd": 0.16,
      "maxDailyRequests": 16,
      "pricingVerifiedAt": "2026-10-07",
      "mode": "BUDGETED_ANALYST_AND_TRADE_AUDIT"
    },
    "trigger": {
      "positionPriceMovePct": 2,
      "defaultConfirmation": {
        "timeframeMinutes": 60,
        "completedCloses": 2
      },
      "quote": {
        "equityInterval": "5m",
        "equityRange": "1d"
      }
    }
  },
  "summary": {
    "initial": 1000,
    "value": 859.78,
    "cash": 448.57,
    "realized": -1.43,
    "unrealized": -138.79,
    "total": -140.22,
    "totalPct": -14.02
  },
  "positions": [
    {
      "symbol": "ON",
      "qty": 2.6375123,
      "avgUsd": 85.34500122070312,
      "lastUsd": 65.45999908447266,
      "costEur": 200,
      "entryReason": "ON is the strongest supplied confirmed breakout candidate: fresh price $85.35 is above the $81.05 trigger, with positive 5-day (+9.5%) and 20-day (+10.2%) momentum, reported volume at 1.12x, comparatively moderate 10-day realized volatility (35%), and low selected correlation (0.27). Use reduced sizing because the broader regime remains mixed with fragile participation and tight-liquidity risks.",
      "openedAt": "2026-10-02T13:33:00.322Z",
      "timeHorizon": "1-3 trading days",
      "riskLevel": "MEDIUM",
      "thesis": "ON is the strongest supplied confirmed breakout candidate: fresh price $85.35 is above the $81.05 trigger, with positive 5-day (+9.5%) and 20-day (+10.2%) momentum, reported volume at 1.12x, comparatively moderate 10-day realized volatility (35%), and low selected correlation (0.27). Use reduced sizing because the broader regime remains mixed with fragile participation and tight-liquidity risks.",
      "target": "Maintain while the breakout structure holds; reassess/trim on momentum failure or at the next strategy review rather than using an invented profit target.",
      "invalidation": "Loss of $79.11 or failed breakout/reversal of the ranked momentum signal.",
      "lastDecision": "HOLD",
      "lastDecisionReason": "ON is at $84.39, modestly below the $85.35 entry but still above the $81.05 breakout trigger and $79.11 invalidation. No supplied fresh participation or reversal evidence justifies adding, reducing, or exiting.",
      "setupId": "ON-20261002-daily-quant",
      "value": 163.74,
      "pnl": -36.26,
      "pnlPct": -18.13,
      "fxUsdPerEur": 1.0544073581695557,
      "lastPriceAt": "2026-12-31T21:00:00.000Z"
    },
    {
      "symbol": "MSTR",
      "qty": 1.02771459,
      "avgUsd": 163.6999969482422,
      "lastUsd": 64.0999984741211,
      "costEur": 150,
      "entryReason": "MSTR has a fresh confirmed 5-minute breakout above the $163.17 entry level: completed close was $163.53 with participation at 1.084x baseline, and the latest quote remains above trigger at $163.70. The daily selection data retain strong 20-day momentum (+29.9%) and above-baseline volume (1.55x). Size is reduced due to high realized volatility (57%), relatively high selected correlation (0.66), marginal participation confirmation, and the fragile broader-risk backdrop.",
      "openedAt": "2026-10-05T18:46:52.781Z",
      "timeHorizon": "1-3 trading days",
      "riskLevel": "HIGH",
      "thesis": "MSTR has a fresh confirmed 5-minute breakout above the $163.17 entry level: completed close was $163.53 with participation at 1.084x baseline, and the latest quote remains above trigger at $163.70. The daily selection data retain strong 20-day momentum (+29.9%) and above-baseline volume (1.55x). Size is reduced due to high realized volatility (57%), relatively high selected correlation (0.66), marginal participation confirmation, and the fragile broader-risk backdrop.",
      "target": "Break above $163.17 with sustained participation.",
      "invalidation": "Loss of $156.85 or failed breakout/reversal of the ranked momentum signal.",
      "lastDecision": "HOLD",
      "lastDecisionReason": "Maintain the existing MSTR paper position. The supplied quote of $164.76 remains above its documented $163.17 breakout-entry level and no completed 5-minute close below the $156.85 invalidation, or independently evidenced reversal, is supplied. The target-level alert is not actionable because the recorded target duplicates the entry threshold rather than providing an independent profit-taking level. Do not BUY: MSTR has deteriorated to rank 7 from 5, with sub-baseline daily volume (0.934x), elevated ATR (5.782%), and the portfolio is already about 55% allocated to clustered short-horizon long-equity momentum exposure in a tight-liquidity range regime. Do not REDUCE or SELL without the documented invalidation or new confirmed reversal evidence.",
      "setupId": "MSTR-20261005-daily-quant",
      "entryRule": {
        "operator": "ABOVE",
        "level": 163.17,
        "timeframeMinutes": 5,
        "requiredCloses": 1,
        "requireParticipation": true
      },
      "invalidationRule": {
        "operator": "BELOW",
        "level": 156.85,
        "timeframeMinutes": 5,
        "requiredCloses": 1
      },
      "setupExpiresAt": "2026-10-08T12:10:16.000Z",
      "value": 62.48,
      "pnl": -87.52,
      "pnlPct": -58.35,
      "fxUsdPerEur": 1.0544073581695557,
      "lastPriceAt": "2026-12-31T21:00:00.000Z"
    },
    {
      "symbol": "HPE",
      "qty": 1.59808207,
      "avgUsd": 70.51499938964844,
      "lastUsd": 48.689998626708984,
      "costEur": 100,
      "entryReason": "Initiate a reduced paper position in HPE. The required entry condition is explicitly met: a completed 5-minute close of $70.73 exceeded the $69.39 trigger with 1.631x participation versus the 12-bar baseline, and the latest quote of $70.60 remains above the trigger. HPE remains a constructive ranked momentum candidate (rank 4, 5-day momentum +9.1%, 20-day momentum +25.6%) with moderate selected-set correlation (0.343). The €100 size is deliberately reduced for tight liquidity, weak daily volume participation (0.745x), rank deterioration from 1 to 4, high realized volatility/ATR, price extension above the trigger, and unverified overlap with existing ON and MSTR exposure. The risk report approves the allocation with no veto. The MSTR target-level event does not justify action because $163.17 is its documented entry trigger, not an evidence-backed profit target.",
      "openedAt": "2026-10-06T15:29:44.132Z",
      "timeHorizon": "1-3 trading days; reassess or exit by the setup expiry on 2026-10-09 if the thesis has not continued to validate.",
      "riskLevel": "HIGH",
      "thesis": "Initiate a reduced paper position in HPE. The required entry condition is explicitly met: a completed 5-minute close of $70.73 exceeded the $69.39 trigger with 1.631x participation versus the 12-bar baseline, and the latest quote of $70.60 remains above the trigger. HPE remains a constructive ranked momentum candidate (rank 4, 5-day momentum +9.1%, 20-day momentum +25.6%) with moderate selected-set correlation (0.343). The €100 size is deliberately reduced for tight liquidity, weak daily volume participation (0.745x), rank deterioration from 1 to 4, high realized volatility/ATR, price extension above the trigger, and unverified overlap with existing ON and MSTR exposure. The risk report approves the allocation with no veto. The MSTR target-level event does not justify action because $163.17 is its documented entry trigger, not an evidence-backed profit target.",
      "target": "Break above $69.39 with sustained participation.",
      "invalidation": "Loss of $67.33 or failed breakout/reversal of the ranked momentum signal.",
      "lastDecision": "HOLD",
      "lastDecisionReason": "Maintain the existing HPE paper position without adding. A completed 5-minute close at $70.735 remained above the $69.39 entry trigger with 1.364x baseline participation, while no completed 5-minute close below the documented $67.33 invalidation is supplied. The target-level alert is not actionable because the recorded target duplicates the entry threshold rather than providing an independent profit objective. Do not add despite the valid breakout: HPE fell from rank 1 to 4, daily volume participation is weak at 0.745x, realized volatility and ATR are elevated, and the portfolio already has roughly 55% exposure across four short-horizon long momentum equities in a tight-liquidity regime.",
      "setupId": "HPE-20261006-daily-quant",
      "entryRule": {
        "operator": "ABOVE",
        "level": 69.39,
        "timeframeMinutes": 5,
        "requiredCloses": 1,
        "requireParticipation": true
      },
      "invalidationRule": {
        "operator": "BELOW",
        "level": 67.33,
        "timeframeMinutes": 5,
        "requiredCloses": 1
      },
      "setupExpiresAt": "2026-10-09T12:15:49.745Z",
      "value": 73.8,
      "pnl": -26.2,
      "pnlPct": -26.2,
      "fxUsdPerEur": 1.0544073581695557,
      "lastPriceAt": "2026-12-31T21:00:00.000Z"
    },
    {
      "symbol": "SHOP",
      "qty": 0.68122656,
      "avgUsd": 165.2899932861328,
      "lastUsd": 172.11000061035156,
      "costEur": 100,
      "entryReason": "Initiate a reduced SHOP paper position. The documented entry rule is satisfied: the completed 5-minute close of $165.455 was above the $162.81 trigger with 1.132x participation, and the latest quote ($165.405) remains above the trigger. SHOP is rank 3 with positive 5-day and 20-day momentum (+11.2% and +9.8%), above-baseline daily volume (1.296x), high dollar liquidity, and low selected-set correlation (0.114). The €100 allocation is within cash, buy, and position limits and retains substantial cash. Existing MSTR and HPE target alerts are not profit-taking signals because their recorded targets duplicate entry triggers; neither has documented invalidation. ON has not met its new breakout rule. Reduced sizing is warranted because SHOP volatility is elevated, the portfolio already holds three short-horizon momentum positions, and the regime is neutral/range with tight liquidity.",
      "openedAt": "2026-10-06T16:57:00.973Z",
      "timeHorizon": "1-3 trading days; reassess or exit by setup expiry on 2026-10-09 if continuation and participation do not persist. Documented invalidation: one completed 5-minute close below $157.41.",
      "riskLevel": "HIGH",
      "thesis": "Initiate a reduced SHOP paper position. The documented entry rule is satisfied: the completed 5-minute close of $165.455 was above the $162.81 trigger with 1.132x participation, and the latest quote ($165.405) remains above the trigger. SHOP is rank 3 with positive 5-day and 20-day momentum (+11.2% and +9.8%), above-baseline daily volume (1.296x), high dollar liquidity, and low selected-set correlation (0.114). The €100 allocation is within cash, buy, and position limits and retains substantial cash. Existing MSTR and HPE target alerts are not profit-taking signals because their recorded targets duplicate entry triggers; neither has documented invalidation. ON has not met its new breakout rule. Reduced sizing is warranted because SHOP volatility is elevated, the portfolio already holds three short-horizon momentum positions, and the regime is neutral/range with tight liquidity.",
      "target": "Break above $162.81 with sustained participation.",
      "invalidation": "Loss of $157.41 or failed breakout/reversal of the ranked momentum signal.",
      "lastDecision": "HOLD",
      "lastDecisionReason": "Maintain the existing reduced SHOP paper position. The $162.81 target alert is not an actionable profit target because it duplicates the original entry threshold. SHOP remains above $162.81 and no completed 5-minute close below the documented $157.41 invalidation is supplied. Do not add: the latest completed 5-minute close above entry had inadequate participation at 0.845x of its 12-bar baseline, while volatility remains elevated and the portfolio already has clustered short-horizon long-equity momentum exposure.",
      "setupId": "SHOP-20261006-daily-quant",
      "entryRule": {
        "operator": "ABOVE",
        "level": 162.81,
        "timeframeMinutes": 5,
        "requiredCloses": 1,
        "requireParticipation": true
      },
      "invalidationRule": {
        "operator": "BELOW",
        "level": 157.41,
        "timeframeMinutes": 5,
        "requiredCloses": 1
      },
      "setupExpiresAt": "2026-10-09T12:15:49.745Z",
      "value": 111.2,
      "pnl": 11.2,
      "pnlPct": 11.2,
      "fxUsdPerEur": 1.0544073581695557,
      "lastPriceAt": "2026-12-31T21:00:00.000Z"
    }
  ],
  "trades": [
    {
      "date": "2026-09-10 13:28",
      "symbol": "BTC",
      "side": "BUY",
      "qty": 0.00148382,
      "priceUsd": 78425.8,
      "eur": 100,
      "pnl": null,
      "note": "Initial position"
    },
    {
      "date": "2026-09-10 13:28",
      "symbol": "ETH",
      "side": "BUY",
      "qty": 0.070926,
      "priceUsd": 2461.07,
      "eur": 150,
      "pnl": null,
      "note": "Initial position"
    },
    {
      "date": "2026-09-10 17:02",
      "symbol": "XLE",
      "side": "BUY",
      "qty": 2.6693,
      "priceUsd": 65.31,
      "eur": 150,
      "pnl": null,
      "note": "Initial position"
    },
    {
      "date": "2026-09-16",
      "symbol": "ETH",
      "side": "SELL",
      "qty": 0.035463,
      "priceUsd": 2400.81,
      "eur": 73.81,
      "pnl": -1.19,
      "note": "Reduce 50%"
    },
    {
      "date": "2026-09-17",
      "symbol": "ETH",
      "side": "SELL",
      "qty": 0.035463,
      "priceUsd": 2376,
      "eur": 73.45,
      "pnl": -1.55,
      "note": "Exit remaining initial ETH"
    },
    {
      "date": "2026-09-17 16:35",
      "symbol": "XLE",
      "side": "SELL",
      "qty": 2.6693,
      "priceUsd": 64.04,
      "eur": 148.96,
      "pnl": -1.04,
      "note": "Exit"
    },
    {
      "date": "2026-09-18 14:34",
      "symbol": "ETH",
      "side": "BUY",
      "qty": 0.045846,
      "priceUsd": 2506.23,
      "eur": 100,
      "pnl": null,
      "note": "Re-entry"
    },
    {
      "date": "2026-09-18",
      "symbol": "BTC",
      "side": "BUY",
      "qty": 0.00214363,
      "priceUsd": 80191,
      "eur": 150,
      "pnl": null,
      "note": "Add"
    },
    {
      "date": "2026-09-18 17:58",
      "symbol": "BTC",
      "side": "SELL",
      "qty": 0.00214363,
      "priceUsd": 77746.64,
      "eur": 145.39,
      "pnl": -4.61,
      "note": "Risk reduction"
    },
    {
      "date": "2026-09-18 22:33",
      "symbol": "BTC",
      "side": "BUY",
      "qty": 0.00212638,
      "priceUsd": 80997,
      "eur": 150,
      "pnl": null,
      "note": "Recovered historical trade; forensic reconciliation 2026-09-29"
    },
    {
      "date": "2026-09-19 01:30",
      "symbol": "ETH",
      "side": "BUY",
      "qty": 0.0442975,
      "priceUsd": 2592.02,
      "eur": 100,
      "pnl": null,
      "note": "Add"
    },
    {
      "date": "2026-09-21 05:57",
      "symbol": "ETH",
      "side": "BUY",
      "qty": 0.0433779,
      "priceUsd": 2641.9,
      "eur": 100,
      "pnl": null,
      "note": "Add"
    },
    {
      "date": "2026-09-21",
      "symbol": "BTC",
      "side": "BUY",
      "qty": 0.00134885,
      "priceUsd": 85117,
      "eur": 100,
      "pnl": null,
      "note": "Add"
    },
    {
      "date": "2026-09-23 22:51",
      "symbol": "BTC",
      "side": "SELL",
      "qty": 0.00134885,
      "priceUsd": 84153.19,
      "eur": 99.79,
      "pnl": -0.21,
      "note": "Exit lot"
    },
    {
      "date": "2026-09-24 11:13",
      "symbol": "BTC",
      "side": "SELL",
      "qty": 0.00135852,
      "priceUsd": 83900,
      "eur": 100,
      "pnl": 5.92,
      "note": "Reduce; cost basis €94.08"
    },
    {
      "date": "2026-09-25 21:17",
      "symbol": "QCOM",
      "side": "BUY",
      "qty": 0.557025,
      "priceUsd": 204.12,
      "eur": 100,
      "pnl": null,
      "note": "New position"
    },
    {
      "date": "2026-09-28 11:42",
      "symbol": "ETH",
      "side": "SELL",
      "qty": 0.1335214,
      "priceUsd": 2518.27,
      "eur": 295.39,
      "pnl": -4.61,
      "note": "Full exit; cost basis €300"
    },
    {
      "date": "2026-09-28 15:16",
      "symbol": "QCOM",
      "side": "SELL",
      "qty": 0.557025,
      "priceUsd": 196.15,
      "eur": 96.04,
      "pnl": -3.96,
      "note": "Full exit; EUR/USD 1.1377"
    },
    {
      "date": "2026-09-28 19:24",
      "symbol": "XLE",
      "side": "BUY",
      "qty": 2.725812,
      "priceUsd": 62.53,
      "eur": 150,
      "pnl": null,
      "note": "New position"
    },
    {
      "date": "2026-09-29 15:32",
      "symbol": "NVDA",
      "side": "BUY",
      "qty": 0.741391,
      "priceUsd": 229.98,
      "eur": 150,
      "pnl": null,
      "note": "New position"
    },
    {
      "date": "2026-09-29 18:21",
      "symbol": "XLE",
      "side": "SELL",
      "qty": 2.725812,
      "priceUsd": 61.55,
      "eur": 148.05,
      "pnl": -1.95,
      "note": "Full exit"
    },
    {
      "date": "2026-09-30 17:03",
      "symbol": "BTC",
      "side": "SELL",
      "qty": 0.00225168,
      "priceUsd": 84370.99,
      "eur": 167.2,
      "pnl": 11.28,
      "note": "Full exit after the prospective $84,486 review objective was observed and the timestamped Coinbase-linked price failed to hold above it; EUR/USD 1.13625.",
      "exitReason": "Target reached earlier; no durable breakout or higher target was verified, and the tactical horizon was already extended. Full exit after price moved back below the review level.",
      "thesisOutcome": "CONFIRMED",
      "thesisOutcomeScope": "Prospective migration-era range-retest objective only; historical entry thesis remains unknown.",
      "costBasisMethod": "FULL_EXIT",
      "costBasisEur": 155.92,
      "execution": {
        "priceUsd": 84370.99,
        "priceSide": "BID",
        "priceProvider": "ChartExchange Coinbase BTCUSD page",
        "priceSourceUrl": "https://chartexchange.com/symbol/crypto-btcusd/?exchange=coinbase",
        "quotedAt": "2026-09-30T17:03:00+03:00",
        "sourceTimeRaw": "Sep 30, 2026 10:03:00 AM EDT",
        "quoteType": "REAL_TIME_PAGE_BID",
        "fxPair": "EUR/USD",
        "fxUsdPerEur": 1.13625,
        "fxDirection": "USD per EUR",
        "fxFormula": "EUR = quantity * USD price / EURUSD",
        "fxProvider": "Investing.com real-time currencies page",
        "fxSourceUrl": "https://www.investing.com/currencies/eur-usd",
        "fxBid": 1.1362,
        "fxAsk": 1.1363,
        "fxSourceTimeRaw": "09:29:38",
        "fxSourceTimezone": null,
        "retrievedAt": "2026-09-30T14:12:43Z",
        "paperTrade": true
      },
      "closedPositionStrategy": {
        "symbol": "BTC",
        "openedAt": "2026-09-10T13:28:00+03:00",
        "entryReason": "Historical rationale not reliably recorded",
        "entryStrategy": null,
        "entryStrategyStatus": "Historical entry strategy not reliably recorded",
        "thesisEstablishedAt": "2026-09-29T23:18:28+03:00",
        "horizonBasis": "New prospective review window, not the historical entry horizon. The continuously open position dates from 2026-09-10; do not reset openedAt or ignore its already extended age.",
        "thesis": "The prospective range-retest objective at $84,486 has now been observed after softer US core PCE data. That fulfills the limited price objective, not the unknown historical entry thesis. A durable breakout with better risk/reward is not yet verified; no higher target is adopted. Current exposure remains unchanged because a sufficiently fresh timestamped execution price and FX quote could not be fixed, not because a new bullish ownership case has been established.",
        "invalidation": "Two completed 60-minute candles below $82,796 without prompt recovery, a verified material adverse crypto catalyst, or failure to improve within the prospective 24-48h window prompts a fresh exit/reduction decision. A single intraday touch is not an automatic sale.",
        "target": "Review a trim near the observed $84,486 range high; retain beyond it only if a fresh confirmed breakout materially improves risk/reward. This is an analyst-defined objective, not a forecast or an order.",
        "timeHorizon": "24-48h",
        "riskLevel": "VERY HIGH",
        "historicalRationaleStatus": "UNKNOWN",
        "openedAtSource": "First BUY in the current continuously nonzero position: trades date 2026-09-10 13:28, using ledger Europe/Tallinn convention; source precision is one minute.",
        "costBasisMethod": "WEIGHTED_AVERAGE",
        "costBasisNote": "BTC open-position basis reconciled 2026-09-29. The 2026-09-24 SELL cost basis €94.08 equals the weighted-average EUR cost allocation from the two then-open BTC BUY lots (€250 total over 0.00361020 BTC). Remaining cost €155.92 and qty 0.00225168 reconcile. avgUsd 79940 is the quantity-weighted average USD execution price of those two BUY lots (≈79940.22), rounded for display.",
        "thesisHistory": [
          {
            "recordedAt": "2026-09-29T23:18:28+03:00",
            "kind": "MIGRATION_BASELINE",
            "reason": "First recorded prospective thesis; not a reconstruction of historical entry intent.",
            "thesis": "New prospective thesis: BTC is near $83.5k and above the observed $82,796 range low despite macro pressure. A retest of $84,486 can support a short tactical hold, but upside to that first objective is modest; no fresh add is justified by the range alone.",
            "invalidation": "Two completed 60-minute candles below $82,796 without prompt recovery, a verified material adverse crypto catalyst, or failure to improve within the prospective 24-48h window prompts a fresh exit/reduction decision. A single intraday touch is not an automatic sale.",
            "target": "Review a trim near the observed $84,486 range high; retain beyond it only if a fresh confirmed breakout materially improves risk/reward. This is an analyst-defined objective, not a forecast or an order.",
            "timeHorizon": "24-48h",
            "riskLevel": "VERY HIGH",
            "evidenceIds": [
              "market-quotes",
              "btc-crosscheck",
              "macro"
            ]
          },
          {
            "recordedAt": "2026-09-30T16:12:08+03:00",
            "kind": "MATERIAL_REVIEW",
            "oldConditions": {
              "thesis": "New prospective thesis: BTC is near $83.5k and above the observed $82,796 range low despite macro pressure. A retest of $84,486 can support a short tactical hold, but upside to that first objective is modest; no fresh add is justified by the range alone.",
              "invalidation": "Two completed 60-minute candles below $82,796 without prompt recovery, a verified material adverse crypto catalyst, or failure to improve within the prospective 24-48h window prompts a fresh exit/reduction decision. A single intraday touch is not an automatic sale.",
              "target": "Review a trim near the observed $84,486 range high; retain beyond it only if a fresh confirmed breakout materially improves risk/reward. This is an analyst-defined objective, not a forecast or an order.",
              "timeHorizon": "24-48h"
            },
            "newConditions": {
              "thesis": "The prospective range-retest objective at $84,486 has now been observed after softer US core PCE data. That fulfills the limited price objective, not the unknown historical entry thesis. A durable breakout with better risk/reward is not yet verified; no higher target is adopted. Current exposure remains unchanged because a sufficiently fresh timestamped execution price and FX quote could not be fixed, not because a new bullish ownership case has been established.",
              "invalidation": "Two completed 60-minute candles below $82,796 without prompt recovery, a verified material adverse crypto catalyst, or failure to improve within the prospective 24-48h window prompts a fresh exit/reduction decision. A single intraday touch is not an automatic sale.",
              "target": "Review a trim near the observed $84,486 range high; retain beyond it only if a fresh confirmed breakout materially improves risk/reward. This is an analyst-defined objective, not a forecast or an order.",
              "timeHorizon": "24-48h"
            },
            "reason": "Existing price objective observed following new macro data. Do not silently extend the holding horizon or raise the target; execution readiness is now a material constraint.",
            "evidence": [
              {
                "sourceUrl": "https://www.coindesk.com/price/bitcoin",
                "priceUsd": 84883.7,
                "quotedAt": null,
                "retrievedAt": "2026-09-30T13:09:37.493Z",
                "kind": "INDICATIVE_TARGET_OBSERVATION",
                "execution": false
              },
              {
                "sourceUrl": "https://www.coindesk.com/markets/2026/09/30/live-updates-bitcoin-below-usd84-000-ahead-of-pce-inflation-data-micron-earnings",
                "publishedAt": "2026-09-30T12:37:00Z",
                "retrievedAt": "2026-09-30T13:07:28.941Z",
                "fact": "BTC around $84,750 after softer core PCE; reported US 10-year yield 5.218%. Context, not an execution quote."
              }
            ]
          }
        ],
        "finalReview": {
          "reviewedAt": "2026-09-30T17:12:43+03:00",
          "decision": "SELL",
          "reason": "The prospective $84,486 review objective was observed in the prior review, but the timestamped Coinbase-linked quote subsequently slipped below it. No durable breakout, higher target or horizon extension was established; close the full tactical exposure.",
          "originalEntryAttribution": "UNKNOWN; the exit confirms only the prospective migration-era range-retest objective, not the historical entry thesis."
        }
      }
    },
    {
      "date": "2026-09-30 17:51",
      "symbol": "NVDA",
      "side": "SELL",
      "qty": 0.741391,
      "priceUsd": 230.55,
      "eur": 150.49,
      "pnl": 0.49,
      "note": "Full exit after the $230.94-$232.75 reassessment zone was reached intraday and the timestamped quote fell back below its lower bound; EUR/USD 1.1358.",
      "exitReason": "Prospective rebound target reached, followed by a failed hold below the lower target boundary. Full exit avoids an uneconomic residual micro-position and preserves cash for a newly verified setup.",
      "thesisOutcome": "CONFIRMED",
      "thesisOutcomeScope": "Prospective migration-era rebound objective only; historical entry rationale remains unknown.",
      "costBasisMethod": "FULL_EXIT",
      "costBasisEur": 150,
      "execution": {
        "priceUsd": 230.55,
        "priceSide": "LAST_TRADE",
        "priceProvider": "Google Finance NVDA page",
        "priceSourceUrl": "https://www.google.com/finance/quote/NVDA:NASDAQ",
        "quotedAt": "2026-09-30T17:51:23+03:00",
        "sourceTimeRaw": "Sep 30, 10:51:23 AM GMT-4",
        "session": "US regular session",
        "quoteType": "REAL_TIME_PAGE_LAST_TRADE",
        "fxPair": "EUR/USD",
        "fxUsdPerEur": 1.1358,
        "fxDirection": "USD per EUR",
        "fxFormula": "EUR = quantity * USD price / EURUSD",
        "fxProvider": "Investing.com real-time currencies page",
        "fxSourceUrl": "https://www.investing.com/currencies/eur-usd",
        "fxBid": 1.1357,
        "fxAsk": 1.1359,
        "fxSourceTimeRaw": "11:04:37",
        "fxSourceTimezone": null,
        "retrievedAt": "2026-09-30T15:10:18Z",
        "paperTrade": true
      },
      "closedPositionStrategy": {
        "symbol": "NVDA",
        "openedAt": "2026-09-29T15:32:00+03:00",
        "entryReason": "Historical rationale not reliably recorded",
        "entryStrategy": null,
        "entryStrategyStatus": "Historical entry strategy not reliably recorded",
        "thesisEstablishedAt": "2026-09-29T23:18:28+03:00",
        "horizonBasis": "Prospective assessment introduced at migration; original intended holding period was not recorded. Preserve the actual 2026-09-29 opening timestamp.",
        "thesis": "New prospective thesis: the verified buyback expansion may support an event-driven rebound, but NVDA near $227.29 is close to its session low and lagging SPY. Continued ownership needs a recovery toward $230.94 and improving relative strength; the buyback is not a price floor.",
        "invalidation": "Two completed regular-session 60-minute candles below the observed $227.065 session low, verified material deterioration in the catalyst/AI outlook, or no recovery toward $230.94 within 1-2 trading days prompts exit/reduction review. Brief touches and after-hours noise alone are not mandatory executions.",
        "target": "First reassess or trim into $230.94-$232.75, the observed session open-to-high zone; exit/reduce on a failed rebound, sustained relative weakness or a demonstrably better opportunity.",
        "timeHorizon": "1-2 trading days",
        "riskLevel": "HIGH",
        "historicalRationaleStatus": "UNKNOWN",
        "openedAtSource": "BUY trades date 2026-09-29 15:32, using ledger Europe/Tallinn convention; source precision is one minute.",
        "thesisHistory": [
          {
            "recordedAt": "2026-09-29T23:18:28+03:00",
            "kind": "MIGRATION_BASELINE",
            "reason": "First recorded prospective thesis; not a reconstruction of historical entry intent.",
            "thesis": "New prospective thesis: the verified buyback expansion may support an event-driven rebound, but NVDA near $227.29 is close to its session low and lagging SPY. Continued ownership needs a recovery toward $230.94 and improving relative strength; the buyback is not a price floor.",
            "invalidation": "Two completed regular-session 60-minute candles below the observed $227.065 session low, verified material deterioration in the catalyst/AI outlook, or no recovery toward $230.94 within 1-2 trading days prompts exit/reduction review. Brief touches and after-hours noise alone are not mandatory executions.",
            "target": "First reassess or trim into $230.94-$232.75, the observed session open-to-high zone; exit/reduce on a failed rebound, sustained relative weakness or a demonstrably better opportunity.",
            "timeHorizon": "1-2 trading days",
            "riskLevel": "HIGH",
            "evidenceIds": [
              "market-quotes",
              "nvda-buyback",
              "macro"
            ]
          }
        ],
        "finalReview": {
          "reviewedAt": "2026-09-30T18:10:18+03:00",
          "decision": "SELL",
          "reason": "The recorded $230.94-$232.75 reassessment zone was reached intraday at $232.37. The timestamped $230.55 quote then fell below the lower boundary, satisfying the recorded failed-rebound exit condition; close the full small position rather than retain a micro-lot.",
          "originalEntryAttribution": "UNKNOWN; the result confirms only that the prospective migration-era rebound objective was reached, not the unrecorded historical entry thesis."
        }
      }
    },
    {
      "date": "2026-10-02 13:33",
      "symbol": "ON",
      "side": "BUY",
      "qty": 2.6375123,
      "priceUsd": 85.34500122070312,
      "eur": 200,
      "pnl": null,
      "note": "ON is the strongest supplied confirmed breakout candidate: fresh price $85.35 is above the $81.05 trigger, with positive 5-day (+9.5%) and 20-day (+10.2%) momentum, reported volume at 1.12x, comparatively moderate 10-day realized volatility (35%), and low selected correlation (0.27). Use reduced sizing because the broader regime remains mixed with fragile participation and tight-liquidity risks.",
      "execution": {
        "priceProvider": "Yahoo Finance chart",
        "priceSourceUrl": "https://query1.finance.yahoo.com/v8/finance/chart/ON?interval=5m&range=1d",
        "quotedAt": "2026-10-02T13:32:52.000Z",
        "retrievedAt": "2026-10-02T13:32:53.962Z",
        "fxUsdPerEur": 1.1254924535751343,
        "fxProvider": "Yahoo Finance chart",
        "paperTrade": true
      }
    },
    {
      "date": "2026-10-05 18:46",
      "symbol": "MSTR",
      "side": "BUY",
      "qty": 1.02771459,
      "priceUsd": 163.6999969482422,
      "eur": 150,
      "pnl": null,
      "note": "MSTR has a fresh confirmed 5-minute breakout above the $163.17 entry level: completed close was $163.53 with participation at 1.084x baseline, and the latest quote remains above trigger at $163.70. The daily selection data retain strong 20-day momentum (+29.9%) and above-baseline volume (1.55x). Size is reduced due to high realized volatility (57%), relatively high selected correlation (0.66), marginal participation confirmation, and the fragile broader-risk backdrop.",
      "execution": {
        "priceProvider": "Yahoo Finance chart",
        "priceSourceUrl": "https://query1.finance.yahoo.com/v8/finance/chart/MSTR?interval=5m&range=1d",
        "quotedAt": "2026-10-05T18:46:42.000Z",
        "retrievedAt": "2026-10-05T18:46:44.050Z",
        "fxUsdPerEur": 1.1215791702270508,
        "fxProvider": "Yahoo Finance chart",
        "paperTrade": true
      }
    },
    {
      "date": "2026-10-06 18:29",
      "symbol": "HPE",
      "side": "BUY",
      "qty": 1.59808207,
      "priceUsd": 70.51499938964844,
      "eur": 100,
      "pnl": null,
      "costBasisEur": null,
      "closedPositionStrategy": null,
      "note": "Initiate a reduced paper position in HPE. The required entry condition is explicitly met: a completed 5-minute close of $70.73 exceeded the $69.39 trigger with 1.631x participation versus the 12-bar baseline, and the latest quote of $70.60 remains above the trigger. HPE remains a constructive ranked momentum candidate (rank 4, 5-day momentum +9.1%, 20-day momentum +25.6%) with moderate selected-set correlation (0.343). The €100 size is deliberately reduced for tight liquidity, weak daily volume participation (0.745x), rank deterioration from 1 to 4, high realized volatility/ATR, price extension above the trigger, and unverified overlap with existing ON and MSTR exposure. The risk report approves the allocation with no veto. The MSTR target-level event does not justify action because $163.17 is its documented entry trigger, not an evidence-backed profit target.",
      "execution": {
        "priceProvider": "Yahoo Finance chart",
        "priceSourceUrl": "https://query1.finance.yahoo.com/v8/finance/chart/HPE?interval=5m&range=1d",
        "quotedAt": "2026-10-06T15:29:41.000Z",
        "retrievedAt": "2026-10-06T15:29:44.047Z",
        "fxUsdPerEur": 1.126887559890747,
        "fxProvider": "Yahoo Finance chart",
        "paperTrade": true
      },
      "agentDecisionKey": "2dd87a2fd4de4df7"
    },
    {
      "date": "2026-10-06 19:57",
      "symbol": "SHOP",
      "side": "BUY",
      "qty": 0.68122656,
      "priceUsd": 165.2899932861328,
      "eur": 100,
      "pnl": null,
      "costBasisEur": null,
      "closedPositionStrategy": null,
      "note": "Initiate a reduced SHOP paper position. The documented entry rule is satisfied: the completed 5-minute close of $165.455 was above the $162.81 trigger with 1.132x participation, and the latest quote ($165.405) remains above the trigger. SHOP is rank 3 with positive 5-day and 20-day momentum (+11.2% and +9.8%), above-baseline daily volume (1.296x), high dollar liquidity, and low selected-set correlation (0.114). The €100 allocation is within cash, buy, and position limits and retains substantial cash. Existing MSTR and HPE target alerts are not profit-taking signals because their recorded targets duplicate entry triggers; neither has documented invalidation. ON has not met its new breakout rule. Reduced sizing is warranted because SHOP volatility is elevated, the portfolio already holds three short-horizon momentum positions, and the regime is neutral/range with tight liquidity.",
      "execution": {
        "priceProvider": "Yahoo Finance chart",
        "priceSourceUrl": "https://query1.finance.yahoo.com/v8/finance/chart/SHOP?interval=5m&range=1d",
        "quotedAt": "2026-10-06T16:56:56.000Z",
        "retrievedAt": "2026-10-06T16:57:00.897Z",
        "fxUsdPerEur": 1.1259993314743042,
        "fxProvider": "Yahoo Finance chart",
        "paperTrade": true
      },
      "agentDecisionKey": "e33436172c17b3de"
    }
  ],
  "snapshots": [
    {
      "date": "2026-09-10",
      "value": 1000
    },
    {
      "date": "2026-09-18",
      "value": 994.65
    },
    {
      "date": "2026-09-21",
      "value": 1001.84
    },
    {
      "date": "2026-09-23",
      "value": 998.72
    },
    {
      "date": "2026-09-24",
      "value": 1000.91
    },
    {
      "date": "2026-09-25",
      "value": 999.42
    },
    {
      "date": "2026-09-28 11:43",
      "value": 996.13
    },
    {
      "date": "2026-09-28 12:25",
      "value": 993.79
    },
    {
      "date": "2026-09-28 15:16",
      "value": 992.89
    },
    {
      "date": "2026-09-28 19:24",
      "value": 994.44
    },
    {
      "date": "2026-09-29 15:32",
      "value": 994.45
    },
    {
      "date": "2026-09-29 18:21",
      "value": 992.49
    },
    {
      "date": "2026-09-30 17:03",
      "value": 999.19
    },
    {
      "date": "2026-09-30 17:51",
      "value": 998.57
    },
    {
      "date": "2026-10-06 17:56",
      "value": 1001.3
    },
    {
      "date": "2026-10-07 23:52",
      "value": 987.18
    },
    {
      "date": "2026-10-08 23:55",
      "value": 975.28
    },
    {
      "date": "2026-10-09 23:56",
      "value": 981.23
    },
    {
      "date": "2026-10-10 21:00",
      "value": 981.23
    },
    {
      "date": "2026-10-11 20:44",
      "value": 981.23
    },
    {
      "date": "2026-10-12 22:07",
      "value": 978.86
    },
    {
      "date": "2026-10-13 22:10",
      "value": 974.38
    },
    {
      "date": "2026-10-14 23:20",
      "value": 948.65
    },
    {
      "date": "2026-10-15 22:50",
      "value": 952.25
    },
    {
      "date": "2026-10-16 23:54",
      "value": 923.65
    },
    {
      "date": "2026-10-17 23:28",
      "value": 923.7
    },
    {
      "date": "2026-10-18 23:51",
      "value": 924.4
    },
    {
      "date": "2026-10-19 20:49",
      "value": 928.77
    },
    {
      "date": "2026-10-20 21:55",
      "value": 941.41
    },
    {
      "date": "2026-10-21 22:33",
      "value": 958.08
    },
    {
      "date": "2026-10-22 22:39",
      "value": 935.56
    },
    {
      "date": "2026-10-23 22:31",
      "value": 935.98
    },
    {
      "date": "2026-10-24 23:55",
      "value": 935.98
    },
    {
      "date": "2026-10-25 22:02",
      "value": 935.98
    },
    {
      "date": "2026-10-26 21:44",
      "value": 938.25
    },
    {
      "date": "2026-10-27 21:04",
      "value": 954.36
    },
    {
      "date": "2026-10-28 22:51",
      "value": 950.25
    },
    {
      "date": "2026-10-29 20:24",
      "value": 942.12
    },
    {
      "date": "2026-10-30 21:29",
      "value": 912.92
    },
    {
      "date": "2026-10-31 23:45",
      "value": 912.92
    },
    {
      "date": "2026-11-01 23:54",
      "value": 912.92
    },
    {
      "date": "2026-11-02 21:22",
      "value": 901.94
    },
    {
      "date": "2026-11-03 23:18",
      "value": 906.75
    },
    {
      "date": "2026-11-04 23:50",
      "value": 910.09
    },
    {
      "date": "2026-11-05 20:17",
      "value": 867.9
    },
    {
      "date": "2026-11-06 21:04",
      "value": 872.45
    },
    {
      "date": "2026-11-07 22:09",
      "value": 872.57
    },
    {
      "date": "2026-11-08 22:52",
      "value": 872.57
    },
    {
      "date": "2026-11-09 20:42",
      "value": 888.08
    },
    {
      "date": "2026-11-10 23:37",
      "value": 882.24
    },
    {
      "date": "2026-11-11 18:17",
      "value": 905.38
    },
    {
      "date": "2026-11-12 22:24",
      "value": 893.71
    },
    {
      "date": "2026-11-13 22:53",
      "value": 883.39
    },
    {
      "date": "2026-11-14 20:41",
      "value": 883.39
    },
    {
      "date": "2026-11-15 23:41",
      "value": 883.39
    },
    {
      "date": "2026-11-16 21:00",
      "value": 866.33
    },
    {
      "date": "2026-11-17 21:13",
      "value": 856.12
    },
    {
      "date": "2026-11-18 19:15",
      "value": 850.02
    },
    {
      "date": "2026-11-19 18:14",
      "value": 839.47
    },
    {
      "date": "2026-11-20 22:44",
      "value": 804.01
    },
    {
      "date": "2026-11-21 23:35",
      "value": 804.01
    },
    {
      "date": "2026-11-22 23:57",
      "value": 804.01
    },
    {
      "date": "2026-11-23 18:00",
      "value": 845.35
    },
    {
      "date": "2026-11-24 23:36",
      "value": 809.9
    },
    {
      "date": "2026-11-25 16:04",
      "value": 789.61
    },
    {
      "date": "2026-11-26 18:40",
      "value": 815.93
    },
    {
      "date": "2026-11-27 19:35",
      "value": 836.7
    },
    {
      "date": "2026-11-28 23:50",
      "value": 836.61
    },
    {
      "date": "2026-11-29 21:45",
      "value": 836.61
    },
    {
      "date": "2026-11-30 13:30",
      "value": 837.89
    },
    {
      "date": "2026-12-01 22:40",
      "value": 862.35
    },
    {
      "date": "2026-12-02 17:51",
      "value": 857.79
    },
    {
      "date": "2026-12-03 19:13",
      "value": 847.53
    },
    {
      "date": "2026-12-04 18:39",
      "value": 834.14
    },
    {
      "date": "2026-12-05 18:19",
      "value": 828.7
    },
    {
      "date": "2026-12-06 23:02",
      "value": 828.7
    },
    {
      "date": "2026-12-07 15:28",
      "value": 827.23
    },
    {
      "date": "2026-12-08 15:56",
      "value": 819.86
    },
    {
      "date": "2026-12-09 13:38",
      "value": 823.73
    },
    {
      "date": "2026-12-10 20:13",
      "value": 821.89
    },
    {
      "date": "2026-12-11 10:16",
      "value": 815.92
    },
    {
      "date": "2026-12-12 18:56",
      "value": 825.95
    },
    {
      "date": "2026-12-13 23:24",
      "value": 825.95
    },
    {
      "date": "2026-12-14 10:54",
      "value": 826.85
    },
    {
      "date": "2026-12-15 08:10",
      "value": 820.68
    },
    {
      "date": "2026-12-16 22:28",
      "value": 833.73
    },
    {
      "date": "2026-12-17 23:24",
      "value": 854.82
    },
    {
      "date": "2026-12-18 23:40",
      "value": 861.15
    },
    {
      "date": "2026-12-19 21:49",
      "value": 861.15
    },
    {
      "date": "2026-12-20 23:29",
      "value": 861.15
    },
    {
      "date": "2026-12-21 19:27",
      "value": 858.84
    },
    {
      "date": "2026-12-22 21:02",
      "value": 859.8
    },
    {
      "date": "2026-12-23 20:41",
      "value": 866.57
    },
    {
      "date": "2026-12-24 20:15",
      "value": 871.04
    },
    {
      "date": "2026-12-25 23:57",
      "value": 871.18
    },
    {
      "date": "2026-12-26 20:37",
      "value": 871.18
    },
    {
      "date": "2026-12-27 22:12",
      "value": 871.18
    },
    {
      "date": "2026-12-28 20:22",
      "value": 865.13
    },
    {
      "date": "2026-12-29 23:52",
      "value": 864.12
    },
    {
      "date": "2026-12-30 19:48",
      "value": 859.85
    },
    {
      "date": "2026-12-31 21:34",
      "value": 859.82
    },
    {
      "date": "2027-01-01 22:55",
      "value": 859.78
    },
    {
      "date": "2027-01-02 03:01",
      "value": 859.78
    }
  ],
  "strategyState": {
    "schemaVersion": 1,
    "regime": "Daily quant cross-asset momentum / volatility selection",
    "regimeReason": "The daily selector ranked 115 liquid instruments using momentum, relative strength, ATR, realized volatility, volume and gaps, then applied an absolute 10-day correlation cap of 0.80. Today's diversified top 5: PANW, SNOW, MSTR, CVX, SLV.",
    "riskPosture": "Active paper positions: ON, MSTR, HPE, SHOP. Require instrument-specific trigger confirmation before entry; watchlist selection alone is not an order. Position invalidation and fresh-price controls remain binding.",
    "marketView": "Today's quantitative opportunity set is PANW, SNOW, MSTR, CVX, SLV. Rankings favor momentum, relative strength, realized movement and abnormal volume while excluding highly correlated duplicates.",
    "evaluationUniverse": [
      "AAPL",
      "MSFT",
      "NVDA",
      "AMZN",
      "META",
      "GOOGL",
      "TSLA",
      "AVGO",
      "AMD",
      "QCOM",
      "MU",
      "ON",
      "HPE",
      "PLTR",
      "COIN",
      "MSTR",
      "ORCL",
      "CRM",
      "ADBE",
      "INTC",
      "AMAT",
      "LRCX",
      "KLAC",
      "MRVL",
      "ARM",
      "SMCI",
      "DELL",
      "IBM",
      "CSCO",
      "NOW",
      "PANW",
      "CRWD",
      "SNOW",
      "SHOP",
      "UBER",
      "ABNB",
      "NFLX",
      "DIS",
      "NKE",
      "SBUX",
      "MCD",
      "WMT",
      "COST",
      "TGT",
      "HD",
      "LOW",
      "JPM",
      "BAC",
      "WFC",
      "C",
      "GS",
      "MS",
      "SCHW",
      "V",
      "MA",
      "AXP",
      "PYPL",
      "HOOD",
      "XOM",
      "CVX",
      "COP",
      "SLB",
      "OXY",
      "LLY",
      "UNH",
      "JNJ",
      "PFE",
      "MRK",
      "ABBV",
      "TMO",
      "ISRG",
      "CAT",
      "DE",
      "GE",
      "BA",
      "LMT",
      "RTX",
      "NOC",
      "GM",
      "F",
      "RIVN",
      "LCID",
      "NEE",
      "DUK",
      "SO",
      "SPY",
      "QQQ",
      "IWM",
      "DIA",
      "RSP",
      "XLK",
      "XLF",
      "XLE",
      "XLV",
      "XLI",
      "XLY",
      "XLP",
      "XLU",
      "XLB",
      "XLRE",
      "SMH",
      "SOXX",
      "KRE",
      "ARKK",
      "GLD",
      "SLV",
      "TLT",
      "HYG",
      "LQD",
      "USO",
      "UNG",
      "EEM",
      "FXI",
      "EWJ",
      "EWG",
      "EWQ",
      "EWU",
      "BTC",
      "ETH"
    ],
    "watchlist": [
      {
        "symbol": "PANW",
        "setup": "Daily quant momentum / volatility breakout",
        "entryRule": {
          "operator": "ABOVE",
          "level": 518.93,
          "timeframeMinutes": 5,
          "requiredCloses": 1,
          "requireParticipation": true
        },
        "invalidationRule": {
          "operator": "BELOW",
          "level": 509.41,
          "timeframeMinutes": 5,
          "requiredCloses": 1
        },
        "expiresAt": "2027-01-04T17:44:55.123Z",
        "trigger": "Break above $518.93 with sustained participation.",
        "invalidation": "Loss of $509.41 or failed breakout/reversal of the ranked momentum signal.",
        "expectedHorizon": "1-3 trading days",
        "reason": "Quant score 1.54: 5d momentum 3.5%, 20d 29.3%, annualized 10d realized vol 27%, volume 1.19x, max selected correlation 0.00.",
        "quantScore": 1.54,
        "metrics": {
          "momentum5d": 3.538,
          "momentum20d": 29.328,
          "realizedVol10dAnnualized": 26.71,
          "volumeRatio": 1.189,
          "atrPct": 3.982,
          "gapPct": 0.656,
          "relativeStrength5dPct": 5.04,
          "relativeStrength20dPct": 31.444,
          "avgDollarVolume10d": 3320941652,
          "maxSelectedCorrelation": 0
        },
        "createdAt": "2027-01-01T17:44:55.123Z",
        "lastReviewedAt": "2027-01-01T17:44:55.123Z",
        "status": "WATCH_ONLY",
        "setupId": "PANW-20270101-daily-quant"
      },
      {
        "symbol": "SNOW",
        "setup": "Daily quant momentum / volatility breakout",
        "entryRule": {
          "operator": "ABOVE",
          "level": 315.3,
          "timeframeMinutes": 5,
          "requiredCloses": 1,
          "requireParticipation": true
        },
        "invalidationRule": {
          "operator": "BELOW",
          "level": 310.3,
          "timeframeMinutes": 5,
          "requiredCloses": 1
        },
        "expiresAt": "2027-01-04T17:44:55.123Z",
        "trigger": "Break above $315.30 with sustained participation.",
        "invalidation": "Loss of $310.30 or failed breakout/reversal of the ranked momentum signal.",
        "expectedHorizon": "1-3 trading days",
        "reason": "Quant score 1.33: 5d momentum 6.8%, 20d 4.4%, annualized 10d realized vol 19%, volume 1.77x, max selected correlation 0.43.",
        "quantScore": 1.33,
        "metrics": {
          "momentum5d": 6.776,
          "momentum20d": 4.364,
          "realizedVol10dAnnualized": 18.72,
          "volumeRatio": 1.771,
          "atrPct": 3.472,
          "gapPct": 0.622,
          "relativeStrength5dPct": 8.278,
          "relativeStrength20dPct": 6.48,
          "avgDollarVolume10d": 1043144167,
          "maxSelectedCorrelation": 0.427
        },
        "createdAt": "2027-01-01T17:44:55.123Z",
        "lastReviewedAt": "2027-01-01T17:44:55.123Z",
        "status": "WATCH_ONLY",
        "setupId": "SNOW-20270101-daily-quant"
      },
      {
        "symbol": "MSTR",
        "setup": "Daily quant momentum / volatility breakout",
        "entryRule": {
          "operator": "ABOVE",
          "level": 65.57,
          "timeframeMinutes": 5,
          "requiredCloses": 1,
          "requireParticipation": true
        },
        "invalidationRule": {
          "operator": "BELOW",
          "level": 62.63,
          "timeframeMinutes": 5,
          "requiredCloses": 1
        },
        "expiresAt": "2027-01-04T17:44:55.123Z",
        "trigger": "Break above $65.57 with sustained participation.",
        "invalidation": "Loss of $62.63 or failed breakout/reversal of the ranked momentum signal.",
        "expectedHorizon": "1-3 trading days",
        "reason": "Quant score 1.20: 5d momentum 4.4%, 20d -24.9%, annualized 10d realized vol 66%, volume 1.48x, max selected correlation 0.07.",
        "quantScore": 1.199,
        "metrics": {
          "momentum5d": 4.38,
          "momentum20d": -24.933,
          "realizedVol10dAnnualized": 66.26,
          "volumeRatio": 1.475,
          "atrPct": 6.445,
          "gapPct": 6.168,
          "relativeStrength5dPct": 5.882,
          "relativeStrength20dPct": -22.816,
          "avgDollarVolume10d": 2120909341,
          "maxSelectedCorrelation": 0.067
        },
        "createdAt": "2027-01-01T17:44:55.123Z",
        "lastReviewedAt": "2027-01-01T17:44:55.123Z",
        "status": "WATCH_ONLY",
        "setupId": "MSTR-20270101-daily-quant"
      },
      {
        "symbol": "CVX",
        "setup": "Daily quant momentum / volatility breakout",
        "entryRule": {
          "operator": "ABOVE",
          "level": 217.6,
          "timeframeMinutes": 5,
          "requiredCloses": 1,
          "requireParticipation": true
        },
        "invalidationRule": {
          "operator": "BELOW",
          "level": 214.14,
          "timeframeMinutes": 5,
          "requiredCloses": 1
        },
        "expiresAt": "2027-01-04T17:44:55.123Z",
        "trigger": "Break above $217.60 with sustained participation.",
        "invalidation": "Loss of $214.14 or failed breakout/reversal of the ranked momentum signal.",
        "expectedHorizon": "1-3 trading days",
        "reason": "Quant score 0.85: 5d momentum 3.5%, 20d 1.1%, annualized 10d realized vol 15%, volume 2.69x, max selected correlation 0.22.",
        "quantScore": 0.854,
        "metrics": {
          "momentum5d": 3.535,
          "momentum20d": 1.058,
          "realizedVol10dAnnualized": 14.78,
          "volumeRatio": 2.692,
          "atrPct": 1.899,
          "gapPct": 0.91,
          "relativeStrength5dPct": 5.037,
          "relativeStrength20dPct": 3.174,
          "avgDollarVolume10d": 1692476888,
          "maxSelectedCorrelation": 0.217
        },
        "createdAt": "2027-01-01T17:44:55.123Z",
        "lastReviewedAt": "2027-01-01T17:44:55.123Z",
        "status": "WATCH_ONLY",
        "setupId": "CVX-20270101-daily-quant"
      },
      {
        "symbol": "SLV",
        "setup": "Daily quant momentum / volatility breakout",
        "entryRule": {
          "operator": "ABOVE",
          "level": 38.48,
          "timeframeMinutes": 5,
          "requiredCloses": 1,
          "requireParticipation": true
        },
        "invalidationRule": {
          "operator": "BELOW",
          "level": 37.58,
          "timeframeMinutes": 5,
          "requiredCloses": 1
        },
        "expiresAt": "2027-01-04T17:44:55.123Z",
        "trigger": "Break above $38.48 with sustained participation.",
        "invalidation": "Loss of $37.58 or failed breakout/reversal of the ranked momentum signal.",
        "expectedHorizon": "1-3 trading days",
        "reason": "Quant score 0.70: 5d momentum 0.4%, 20d -2.5%, annualized 10d realized vol 34%, volume 1.75x, max selected correlation 0.56.",
        "quantScore": 0.704,
        "metrics": {
          "momentum5d": 0.449,
          "momentum20d": -2.537,
          "realizedVol10dAnnualized": 34.07,
          "volumeRatio": 1.754,
          "atrPct": 3.178,
          "gapPct": 6.37,
          "relativeStrength5dPct": 1.951,
          "relativeStrength20dPct": -0.421,
          "avgDollarVolume10d": 621286583,
          "maxSelectedCorrelation": 0.556
        },
        "createdAt": "2027-01-01T17:44:55.123Z",
        "lastReviewedAt": "2027-01-01T17:44:55.123Z",
        "status": "WATCH_ONLY",
        "setupId": "SLV-20270101-daily-quant"
      }
    ],
    "pendingSetups": [
      {
        "symbol": "PANW",
        "setup": "Daily quant momentum / volatility breakout",
        "entryRule": {
          "operator": "ABOVE",
          "level": 518.93,
          "timeframeMinutes": 5,
          "requiredCloses": 1,
          "requireParticipation": true
        },
        "invalidationRule": {
          "operator": "BELOW",
          "level": 509.41,
          "timeframeMinutes": 5,
          "requiredCloses": 1
        },
        "expiresAt": "2027-01-04T17:44:55.123Z",
        "trigger": "Break above $518.93 with sustained participation.",
        "invalidation": "Loss of $509.41 or failed breakout/reversal of the ranked momentum signal.",
        "expectedHorizon": "1-3 trading days",
        "reason": "Quant score 1.54: 5d momentum 3.5%, 20d 29.3%, annualized 10d realized vol 27%, volume 1.19x, max selected correlation 0.00.",
        "quantScore": 1.54,
        "metrics": {
          "momentum5d": 3.538,
          "momentum20d": 29.328,
          "realizedVol10dAnnualized": 26.71,
          "volumeRatio": 1.189,
          "atrPct": 3.982,
          "gapPct": 0.656,
          "relativeStrength5dPct": 5.04,
          "relativeStrength20dPct": 31.444,
          "avgDollarVolume10d": 3320941652,
          "maxSelectedCorrelation": 0
        },
        "createdAt": "2027-01-01T17:44:55.123Z",
        "lastReviewedAt": "2027-01-01T17:44:55.123Z",
        "status": "UNTRIGGERED",
        "setupId": "PANW-20270101-daily-quant"
      },
      {
        "symbol": "SNOW",
        "setup": "Daily quant momentum / volatility breakout",
        "entryRule": {
          "operator": "ABOVE",
          "level": 315.3,
          "timeframeMinutes": 5,
          "requiredCloses": 1,
          "requireParticipation": true
        },
        "invalidationRule": {
          "operator": "BELOW",
          "level": 310.3,
          "timeframeMinutes": 5,
          "requiredCloses": 1
        },
        "expiresAt": "2027-01-04T17:44:55.123Z",
        "trigger": "Break above $315.30 with sustained participation.",
        "invalidation": "Loss of $310.30 or failed breakout/reversal of the ranked momentum signal.",
        "expectedHorizon": "1-3 trading days",
        "reason": "Quant score 1.33: 5d momentum 6.8%, 20d 4.4%, annualized 10d realized vol 19%, volume 1.77x, max selected correlation 0.43.",
        "quantScore": 1.33,
        "metrics": {
          "momentum5d": 6.776,
          "momentum20d": 4.364,
          "realizedVol10dAnnualized": 18.72,
          "volumeRatio": 1.771,
          "atrPct": 3.472,
          "gapPct": 0.622,
          "relativeStrength5dPct": 8.278,
          "relativeStrength20dPct": 6.48,
          "avgDollarVolume10d": 1043144167,
          "maxSelectedCorrelation": 0.427
        },
        "createdAt": "2027-01-01T17:44:55.123Z",
        "lastReviewedAt": "2027-01-01T17:44:55.123Z",
        "status": "UNTRIGGERED",
        "setupId": "SNOW-20270101-daily-quant"
      },
      {
        "symbol": "MSTR",
        "setup": "Daily quant momentum / volatility breakout",
        "entryRule": {
          "operator": "ABOVE",
          "level": 65.57,
          "timeframeMinutes": 5,
          "requiredCloses": 1,
          "requireParticipation": true
        },
        "invalidationRule": {
          "operator": "BELOW",
          "level": 62.63,
          "timeframeMinutes": 5,
          "requiredCloses": 1
        },
        "expiresAt": "2027-01-04T17:44:55.123Z",
        "trigger": "Break above $65.57 with sustained participation.",
        "invalidation": "Loss of $62.63 or failed breakout/reversal of the ranked momentum signal.",
        "expectedHorizon": "1-3 trading days",
        "reason": "Quant score 1.20: 5d momentum 4.4%, 20d -24.9%, annualized 10d realized vol 66%, volume 1.48x, max selected correlation 0.07.",
        "quantScore": 1.199,
        "metrics": {
          "momentum5d": 4.38,
          "momentum20d": -24.933,
          "realizedVol10dAnnualized": 66.26,
          "volumeRatio": 1.475,
          "atrPct": 6.445,
          "gapPct": 6.168,
          "relativeStrength5dPct": 5.882,
          "relativeStrength20dPct": -22.816,
          "avgDollarVolume10d": 2120909341,
          "maxSelectedCorrelation": 0.067
        },
        "createdAt": "2027-01-01T17:44:55.123Z",
        "lastReviewedAt": "2027-01-01T17:44:55.123Z",
        "status": "UNTRIGGERED",
        "setupId": "MSTR-20270101-daily-quant"
      },
      {
        "symbol": "CVX",
        "setup": "Daily quant momentum / volatility breakout",
        "entryRule": {
          "operator": "ABOVE",
          "level": 217.6,
          "timeframeMinutes": 5,
          "requiredCloses": 1,
          "requireParticipation": true
        },
        "invalidationRule": {
          "operator": "BELOW",
          "level": 214.14,
          "timeframeMinutes": 5,
          "requiredCloses": 1
        },
        "expiresAt": "2027-01-04T17:44:55.123Z",
        "trigger": "Break above $217.60 with sustained participation.",
        "invalidation": "Loss of $214.14 or failed breakout/reversal of the ranked momentum signal.",
        "expectedHorizon": "1-3 trading days",
        "reason": "Quant score 0.85: 5d momentum 3.5%, 20d 1.1%, annualized 10d realized vol 15%, volume 2.69x, max selected correlation 0.22.",
        "quantScore": 0.854,
        "metrics": {
          "momentum5d": 3.535,
          "momentum20d": 1.058,
          "realizedVol10dAnnualized": 14.78,
          "volumeRatio": 2.692,
          "atrPct": 1.899,
          "gapPct": 0.91,
          "relativeStrength5dPct": 5.037,
          "relativeStrength20dPct": 3.174,
          "avgDollarVolume10d": 1692476888,
          "maxSelectedCorrelation": 0.217
        },
        "createdAt": "2027-01-01T17:44:55.123Z",
        "lastReviewedAt": "2027-01-01T17:44:55.123Z",
        "status": "UNTRIGGERED",
        "setupId": "CVX-20270101-daily-quant"
      },
      {
        "symbol": "SLV",
        "setup": "Daily quant momentum / volatility breakout",
        "entryRule": {
          "operator": "ABOVE",
          "level": 38.48,
          "timeframeMinutes": 5,
          "requiredCloses": 1,
          "requireParticipation": true
        },
        "invalidationRule": {
          "operator": "BELOW",
          "level": 37.58,
          "timeframeMinutes": 5,
          "requiredCloses": 1
        },
        "expiresAt": "2027-01-04T17:44:55.123Z",
        "trigger": "Break above $38.48 with sustained participation.",
        "invalidation": "Loss of $37.58 or failed breakout/reversal of the ranked momentum signal.",
        "expectedHorizon": "1-3 trading days",
        "reason": "Quant score 0.70: 5d momentum 0.4%, 20d -2.5%, annualized 10d realized vol 34%, volume 1.75x, max selected correlation 0.56.",
        "quantScore": 0.704,
        "metrics": {
          "momentum5d": 0.449,
          "momentum20d": -2.537,
          "realizedVol10dAnnualized": 34.07,
          "volumeRatio": 1.754,
          "atrPct": 3.178,
          "gapPct": 6.37,
          "relativeStrength5dPct": 1.951,
          "relativeStrength20dPct": -0.421,
          "avgDollarVolume10d": 621286583,
          "maxSelectedCorrelation": 0.556
        },
        "createdAt": "2027-01-01T17:44:55.123Z",
        "lastReviewedAt": "2027-01-01T17:44:55.123Z",
        "status": "UNTRIGGERED",
        "setupId": "SLV-20270101-daily-quant"
      }
    ],
    "candidateDecisions": [
      {
        "symbol": "BTC",
        "decision": "HOLD",
        "reason": "Remain flat: BTC/USD was about $83,702 (-0.72%) inside a $83,200-$84,420 day range and below the prior exit. No confirmed breakout or superior re-entry structure was present."
      },
      {
        "symbol": "ETH",
        "decision": "HOLD",
        "reason": "Remain flat: ETH/USD was about $2,687.58 and the $2,720.05 day high remained below the $2,742.56 trigger, so two completed hourly closes above it were impossible. The $2,652.59 invalidation was not reached."
      },
      {
        "symbol": "NVDA",
        "decision": "HOLD",
        "reason": "Remain flat: NVDA was $231.76 (+1.48%) near its $231.88 intraday high after the prior position had already completed its rebound objective. Re-entering immediately without a new pullback or breakout plan would be churn against elevated yields and tight liquidity."
      },
      {
        "symbol": "QCOM",
        "decision": "HOLD",
        "reason": "Remain flat: QCOM was $184.23 (+0.10%) after fading from a $187.20 intraday high; no fresh near-term catalyst or confirmed breakout was verified."
      },
      {
        "symbol": "XLE",
        "decision": "HOLD",
        "reason": "Remain flat: XLE was $61.93 (+0.70%) near its $61.97 intraday high while WTI rose 1.29%. Relative strength improved, but chasing the opening move after a recent exit offered no defined invalidation or favorable fresh entry."
      },
      {
        "symbol": "HPE",
        "decision": "HOLD",
        "reason": "Remain flat: HPE opened at $65.53, traded as high as $66.11, then fell to $61.88 at 09:57:45 ET, below the $63.59-$63.44 support zone. The required two completed 15-minute closes above $65.76 were not verified. A strict 30-minute close below $63.44 could not be read directly from the available source, so the setup remains untriggered rather than being declared finally invalidated."
      }
    ],
    "keyRisks": [
      "The US 10-year yield above 5.3%, a firmer dollar and rising oil can tighten financial conditions and pressure long-duration growth assets.",
      "Regional banks materially underperformed SPY and credit ETFs were weak even while headline indexes held near flat, indicating fragile internal participation.",
      "HPE's event-driven setup failed to hold the reclaim/support area intraday; a verified 30-minute close below $63.44 would invalidate it under the recorded rule.",
      "BTC and ETH remained below their breakout levels and vulnerable to further range failure.",
      "Cboe VIX was delayed and several macro page clock times lacked explicit timezones; SHADOW output remains research only."
    ],
    "lastReviewedAt": "2027-01-01T17:44:55.123Z",
    "evidence": [
      {
        "id": "current-market-review",
        "type": "market-data",
        "provider": "Google Finance and ChatGPT web finance quote service",
        "retrievedAt": "2026-10-01T14:12:45.435Z",
        "fact": "Regular-session references: NVDA $231.76 (+1.48%), QCOM $184.23 (+0.10%), XLE $61.93 (+0.70%), HPE $61.88 (-3.15% at 09:57:45 ET after a $65.53 open and $66.11 high); SPY/QQQ/DIA about +0.15%/+0.16%/-0.06%. No execution.",
        "sourceUrls": [
          "https://www.google.com/finance/quote/NVDA:NASDAQ",
          "https://www.google.com/finance/quote/QCOM:NASDAQ",
          "https://www.google.com/finance/quote/XLE:NYSEARCA",
          "https://www.google.com/finance/quote/HPE:NYSE",
          "https://www.google.com/finance/quote/SPY:NYSEARCA",
          "https://www.google.com/finance/quote/QQQ:NASDAQ",
          "https://www.google.com/finance/quote/DIA:NYSEARCA"
        ]
      },
      {
        "id": "crypto-review",
        "type": "market-data",
        "provider": "ChatGPT web finance quote service",
        "retrievedAt": "2026-10-01T14:12:45.435Z",
        "fact": "BTC/USD about $83,702, range $83,200-$84,420; ETH/USD about $2,687.58, range $2,667.89-$2,720.05. No exchange timestamp was exposed, so these were assessment-only and not execution quotes.",
        "sourceUrls": [
          "https://www.google.com/finance/quote/BTC-USD",
          "https://www.google.com/finance/quote/ETH-USD"
        ]
      },
      {
        "id": "macro",
        "type": "market-data-and-news",
        "provider": "Reuters / Investing.com / Cboe",
        "publishedOn": "2026-10-01",
        "retrievedAt": "2026-10-01T14:12:45.435Z",
        "fact": "US 10-year yield 5.327% versus 5.311% prior close, DXY 101.80 (+0.34%), WTI $91.59 (+1.29%) and delayed VIX 16.71. Reuters reported yields briefly near 5.34% while Micron-supported technology strength offset some pressure.",
        "sourceUrls": [
          "https://www.reuters.com/world/china/global-markets-global-markets-2026-10-01/",
          "https://www.investing.com/rates-bonds/u.s.-10-year-bond-yield",
          "https://www.investing.com/indices/usdollar",
          "https://www.investing.com/commodities/crude-oil",
          "https://www.cboe.com/tradable-products/vix"
        ]
      },
      {
        "id": "catalysts",
        "type": "news",
        "provider": "Reuters / Barron's",
        "publishedOn": "2026-10-01",
        "retrievedAt": "2026-10-01T14:12:45.435Z",
        "fact": "HPE's higher networking outlook and $1.2bn Vultr AI order remained positive, but the regular-session price failed to hold the reclaim/support area; the catalyst did not override the recorded confirmation rule.",
        "sourceUrls": [
          "https://www.reuters.com/business/hpe-boosts-networking-growth-outlook-gets-12-billion-ai-order-cloud-firm-vultr-2026-09-30/",
          "https://www.barrons.com/articles/hpe-stock-hewlett-packard-enterprise-ai-demand-b42d0a2b"
        ]
      }
    ],
    "dataQualityWarnings": [
      "US equity/ETF quotes were regular-session observations with exact UTC trade times, but the finance service exposed no 15- or 30-minute candle closes.",
      "HPE's 09:57:45 ET quote was below support; without a directly exposed completed 30-minute candle, the strict invalidation rule was not asserted.",
      "Investing.com FX, DXY, rates and oil pages displayed raw clock times without an explicit timezone.",
      "Cboe VIX data were delayed at least 20 minutes and its displayed timestamp timezone was unspecified.",
      "Crypto finance references did not expose an exchange timestamp and were not eligible as execution quotes."
    ],
    "accountingPolicy": {
      "positionCostBasisMethod": "WEIGHTED_AVERAGE",
      "btcReconciledAt": "2026-09-29T23:40:00+03:00",
      "btcReconciliation": "Before the 2026-09-24 reduction, the two open BTC lots were 0.00148382 BTC / €100 and 0.00212638 BTC / €150. Combined 0.00361020 BTC / €250. Weighted-average EUR cost allocated to the 0.00135852 BTC SELL = €94.0751, recorded €94.08. Remaining 0.00225168 BTC / €155.92. Quantity-weighted USD entry = $79,940.217, displayed avgUsd $79,940.",
      "status": "VALIDATED"
    },
    "migration": {
      "appliedAt": "2026-09-29T23:18:28+03:00",
      "sourceLedgerBlobSha": "67d271d3a9e460a9bb434f35aa6ed0d4d783738a",
      "kind": "STRATEGIC_METADATA_ONLY",
      "historicalEntryRationaleReconstructed": false,
      "accountingValuesChanged": false
    },
    "latestReview": {
      "reviewedAt": "2026-10-06T17:55:43.011Z",
      "accountingValidation": "PASS",
      "sourceLedgerBlobSha": "d6bd34fc5bc85289517fd3a0b088299d79c7dd74",
      "decision": "HOLD",
      "tradeProposal": null,
      "regimeEngine": {
        "engineVersion": "1.0.0",
        "mode": "SHADOW",
        "risk": "NEUTRAL",
        "trend": "RANGE",
        "volatility": "NORMAL",
        "liquidity": "TIGHT",
        "confidence": 65,
        "riskScore": 0.007,
        "positionSizeMultiplier": 0.68,
        "note": "Research output only; no trade or sizing effect."
      },
      "quotes": [
        {
          "symbol": "BTC",
          "priceUsd": 83702,
          "dayHighUsd": 84420,
          "dayLowUsd": 83200,
          "changePct": -0.7235,
          "provider": "ChatGPT web finance quote service",
          "sourceUrl": "https://www.google.com/finance/quote/BTC-USD",
          "quotedAt": null,
          "retrievedAt": "2026-10-01T14:12:45.435Z",
          "session": "24/7 crypto; exchange timestamp not exposed",
          "execution": false
        },
        {
          "symbol": "ETH",
          "priceUsd": 2687.58,
          "dayHighUsd": 2720.05,
          "dayLowUsd": 2667.89,
          "changePct": -0.5907,
          "provider": "ChatGPT web finance quote service",
          "sourceUrl": "https://www.google.com/finance/quote/ETH-USD",
          "quotedAt": null,
          "retrievedAt": "2026-10-01T14:12:45.435Z",
          "session": "24/7 crypto; exchange timestamp not exposed",
          "execution": false
        },
        {
          "symbol": "NVDA",
          "priceUsd": 231.76,
          "dayHighUsd": 231.88,
          "dayLowUsd": 228.45,
          "changePct": 1.47999,
          "provider": "ChatGPT web finance quote service",
          "sourceUrl": "https://www.google.com/finance/quote/NVDA:NASDAQ",
          "quotedAt": "2026-10-01T13:53:15Z",
          "retrievedAt": "2026-10-01T14:12:45.435Z",
          "session": "US regular session",
          "execution": false
        },
        {
          "symbol": "QCOM",
          "priceUsd": 184.23,
          "dayHighUsd": 187.2,
          "dayLowUsd": 183.3,
          "changePct": 0.10324,
          "provider": "ChatGPT web finance quote service",
          "sourceUrl": "https://www.google.com/finance/quote/QCOM:NASDAQ",
          "quotedAt": "2026-10-01T13:54:01Z",
          "retrievedAt": "2026-10-01T14:12:45.435Z",
          "session": "US regular session",
          "execution": false
        },
        {
          "symbol": "XLE",
          "priceUsd": 61.93,
          "dayHighUsd": 61.97,
          "dayLowUsd": 61.06,
          "changePct": 0.69919,
          "provider": "ChatGPT web finance quote service",
          "sourceUrl": "https://www.google.com/finance/quote/XLE:NYSEARCA",
          "quotedAt": "2026-10-01T13:54:00Z",
          "retrievedAt": "2026-10-01T14:12:45.435Z",
          "session": "US regular session",
          "execution": false
        },
        {
          "symbol": "HPE",
          "priceUsd": 61.88,
          "openUsd": 65.53,
          "dayHighUsd": 66.11,
          "dayLowUsd": 61.78,
          "changePct": -3.15,
          "provider": "Google Finance",
          "sourceUrl": "https://www.google.com/finance/quote/HPE:NYSE",
          "quotedAt": "2026-10-01T13:57:45Z",
          "sourceTimeRaw": "Oct 1, 9:57:45 AM GMT-4",
          "retrievedAt": "2026-10-01T14:12:45.435Z",
          "session": "US regular session",
          "execution": false
        }
      ],
      "fx": {
        "pair": "EUR/USD",
        "usdPerEur": 1.1295,
        "direction": "USD per EUR",
        "provider": "Investing.com",
        "sourceUrl": "https://www.investing.com/currencies/eur-usd",
        "bid": 1.1294,
        "ask": 1.1296,
        "sourceTimeRaw": "09:54:20",
        "sourceTimezone": null,
        "quotedAt": null,
        "retrievedAt": "2026-10-01T14:12:45.435Z",
        "quoteType": "REAL_TIME_PAGE_REFERENCE",
        "executionUse": false
      },
      "evidence": [
        {
          "id": "current-market-review",
          "type": "market-data",
          "provider": "Google Finance and ChatGPT web finance quote service",
          "retrievedAt": "2026-10-01T14:12:45.435Z",
          "fact": "Regular-session references: NVDA $231.76 (+1.48%), QCOM $184.23 (+0.10%), XLE $61.93 (+0.70%), HPE $61.88 (-3.15% at 09:57:45 ET after a $65.53 open and $66.11 high); SPY/QQQ/DIA about +0.15%/+0.16%/-0.06%. No execution.",
          "sourceUrls": [
            "https://www.google.com/finance/quote/NVDA:NASDAQ",
            "https://www.google.com/finance/quote/QCOM:NASDAQ",
            "https://www.google.com/finance/quote/XLE:NYSEARCA",
            "https://www.google.com/finance/quote/HPE:NYSE",
            "https://www.google.com/finance/quote/SPY:NYSEARCA",
            "https://www.google.com/finance/quote/QQQ:NASDAQ",
            "https://www.google.com/finance/quote/DIA:NYSEARCA"
          ]
        },
        {
          "id": "crypto-review",
          "type": "market-data",
          "provider": "ChatGPT web finance quote service",
          "retrievedAt": "2026-10-01T14:12:45.435Z",
          "fact": "BTC/USD about $83,702, range $83,200-$84,420; ETH/USD about $2,687.58, range $2,667.89-$2,720.05. No exchange timestamp was exposed, so these were assessment-only and not execution quotes.",
          "sourceUrls": [
            "https://www.google.com/finance/quote/BTC-USD",
            "https://www.google.com/finance/quote/ETH-USD"
          ]
        },
        {
          "id": "macro",
          "type": "market-data-and-news",
          "provider": "Reuters / Investing.com / Cboe",
          "publishedOn": "2026-10-01",
          "retrievedAt": "2026-10-01T14:12:45.435Z",
          "fact": "US 10-year yield 5.327% versus 5.311% prior close, DXY 101.80 (+0.34%), WTI $91.59 (+1.29%) and delayed VIX 16.71. Reuters reported yields briefly near 5.34% while Micron-supported technology strength offset some pressure.",
          "sourceUrls": [
            "https://www.reuters.com/world/china/global-markets-global-markets-2026-10-01/",
            "https://www.investing.com/rates-bonds/u.s.-10-year-bond-yield",
            "https://www.investing.com/indices/usdollar",
            "https://www.investing.com/commodities/crude-oil",
            "https://www.cboe.com/tradable-products/vix"
          ]
        },
        {
          "id": "catalysts",
          "type": "news",
          "provider": "Reuters / Barron's",
          "publishedOn": "2026-10-01",
          "retrievedAt": "2026-10-01T14:12:45.435Z",
          "fact": "HPE's higher networking outlook and $1.2bn Vultr AI order remained positive, but the regular-session price failed to hold the reclaim/support area; the catalyst did not override the recorded confirmation rule.",
          "sourceUrls": [
            "https://www.reuters.com/business/hpe-boosts-networking-growth-outlook-gets-12-billion-ai-order-cloud-firm-vultr-2026-09-30/",
            "https://www.barrons.com/articles/hpe-stock-hewlett-packard-enterprise-ai-demand-b42d0a2b"
          ]
        }
      ],
      "limitations": [
        "No candidate met its recorded entry trigger; no paper execution was attempted.",
        "HPE intraday support breach was visible, but completed 15/30-minute candle closes were not exposed by the source.",
        "Crypto references lacked exchange timestamps and were not execution-eligible.",
        "Cboe VIX was delayed at least 20 minutes and several macro page clock timezones were unspecified.",
        "No market mark was required because the portfolio remained fully in cash."
      ],
      "alternativeAssessment": "NVDA and XLE showed early-session relative strength, but immediate re-entry after recent exits would be churn without a defined fresh setup. HPE's catalyst was overwhelmed by failed price confirmation; ETH and BTC remained below breakout levels.",
      "transactionReason": null,
      "reason": "Maintain the existing MSTR paper position. The supplied quote of $164.76 remains above its documented $163.17 breakout-entry level and no completed 5-minute close below the $156.85 invalidation, or independently evidenced reversal, is supplied. The target-level alert is not actionable because the recorded target duplicates the entry threshold rather than providing an independent profit-taking level. Do not BUY: MSTR has deteriorated to rank 7 from 5, with sub-baseline daily volume (0.934x), elevated ATR (5.782%), and the portfolio is already about 55% allocated to clustered short-horizon long-equity momentum exposure in a tight-liquidity range regime. Do not REDUCE or SELL without the documented invalidation or new confirmed reversal evidence."
    },
    "regimeEngine": {
      "engineVersion": "1.0.0",
      "mode": "SHADOW",
      "observedAt": "2026-10-01T17:12:45.435+03:00",
      "inputs": {
        "equityTrend": 0.10140666666666666,
        "breadth": 0.06249,
        "creditRisk": -0.04390000000000005,
        "ratesShock": 0.16000000000000014,
        "usdShock": 0.45333333333333337,
        "volatilityZ": -0.6579999999999998,
        "liquidity": -0.7446466666666667,
        "trendStrength": 0.11173333333333331,
        "dataCompleteness": 0.92,
        "rawEvidence": [
          {
            "feature": "equityTrend",
            "rawObservation": {
              "instrument": "SPY",
              "priceUsd": 763.79,
              "changePct": 0.15211,
              "session": "US regular session"
            },
            "provider": "ChatGPT web finance quote service",
            "sourceUrl": "https://www.google.com/finance/quote/SPY:NYSEARCA",
            "sourceTimestamp": "2026-10-01T13:52:47Z",
            "retrievedAt": "2026-10-01T14:12:45.435Z",
            "normalization": "clamp(SPY day change % / 1.5%, -1, 1)",
            "normalizedValue": 0.10140666666666666
          },
          {
            "feature": "breadth",
            "rawObservation": {
              "symbol": "RSP",
              "priceUsd": 208.15,
              "changePct": 0.06249,
              "session": "US regular session"
            },
            "provider": "ChatGPT web finance quote service",
            "sourceUrl": "https://www.google.com/finance/quote/RSP:NYSEARCA",
            "sourceTimestamp": "2026-10-01T13:52:31Z",
            "retrievedAt": "2026-10-01T14:12:45.435Z",
            "normalization": "clamp(RSP day change % / 1.0%, -1, 1); equal-weight participation proxy",
            "normalizedValue": 0.06249
          },
          {
            "feature": "creditRisk",
            "rawObservation": {
              "hyg": {
                "priceUsd": 76.63,
                "changePct": -0.7512,
                "sourceTimestamp": "2026-10-01T13:52:15Z"
              },
              "lqd": {
                "priceUsd": 101.39,
                "changePct": -0.77315,
                "sourceTimestamp": "2026-10-01T13:52:30Z"
              },
              "relativeChangePct": 0.02195
            },
            "provider": "ChatGPT web finance quote service",
            "sourceUrl": "https://www.google.com/finance/quote/HYG:NYSEARCA",
            "secondarySourceUrl": "https://www.google.com/finance/quote/LQD:NYSEARCA",
            "sourceTimestamp": "2026-10-01T13:52:30Z",
            "retrievedAt": "2026-10-01T14:12:45.435Z",
            "normalization": "clamp(-(HYG day % - LQD day %) / 0.5%, -1, 1); positive output means credit stress",
            "normalizedValue": -0.04390000000000005
          },
          {
            "feature": "ratesShock",
            "rawObservation": {
              "benchmark": "US 10Y",
              "yieldPct": 5.327,
              "previousClosePct": 5.311,
              "changeBasisPoints": 1.6
            },
            "provider": "Investing.com",
            "sourceUrl": "https://www.investing.com/rates-bonds/u.s.-10-year-bond-yield",
            "sourceTimestamp": null,
            "sourceTimeRaw": "09:50:27; timezone not stated",
            "retrievedAt": "2026-10-01T14:12:45.435Z",
            "normalization": "clamp(10Y day change bp / 10bp, -1, 1)",
            "normalizedValue": 0.16000000000000014
          },
          {
            "feature": "usdShock",
            "rawObservation": {
              "index": "DXY",
              "level": 101.8,
              "changePct": 0.34
            },
            "provider": "Investing.com",
            "sourceUrl": "https://www.investing.com/indices/usdollar",
            "sourceTimestamp": null,
            "sourceTimeRaw": "10:06:38; timezone not stated",
            "retrievedAt": "2026-10-01T14:12:45.435Z",
            "normalization": "clamp(DXY day change % / 0.75%, -1, 1)",
            "normalizedValue": 0.45333333333333337
          },
          {
            "feature": "volatilityZ",
            "rawObservation": {
              "index": "VIX",
              "level": 16.71,
              "previousClose": 16.34,
              "changePct": 2.26,
              "delay": "at least 20 minutes",
              "sourceTimeRaw": "Data as of 1:42 PM 10/1/2026; timezone not stated"
            },
            "provider": "Cboe",
            "sourceUrl": "https://www.cboe.com/tradable-products/vix",
            "sourceTimestamp": null,
            "retrievedAt": "2026-10-01T14:12:45.435Z",
            "normalization": "(VIX - 20) / 5; transparent level proxy, not a rolling statistical z-score",
            "normalizedValue": -0.6579999999999998
          },
          {
            "feature": "liquidity",
            "rawObservation": {
              "kre": {
                "priceUsd": 68.77,
                "changePct": -0.96486,
                "sourceTimestamp": "2026-10-01T13:52:35Z"
              },
              "spy": {
                "priceUsd": 763.79,
                "changePct": 0.15211,
                "sourceTimestamp": "2026-10-01T13:52:47Z"
              },
              "relativeChangePct": -1.11697
            },
            "provider": "ChatGPT web finance quote service",
            "sourceUrl": "https://www.google.com/finance/quote/KRE:NYSEARCA",
            "secondarySourceUrl": "https://www.google.com/finance/quote/SPY:NYSEARCA",
            "sourceTimestamp": "2026-10-01T13:52:47Z",
            "retrievedAt": "2026-10-01T14:12:45.435Z",
            "normalization": "clamp((KRE day % - SPY day %) / 1.5%, -1, 1)",
            "normalizedValue": -0.7446466666666667
          },
          {
            "feature": "trendStrength",
            "rawObservation": {
              "spyChangePct": 0.15211,
              "qqqChangePct": 0.16221,
              "diaChangePct": -0.06292,
              "meanChangePct": 0.0838,
              "session": "US regular session",
              "sourceTimestamps": [
                "2026-10-01T13:52:47Z",
                "2026-10-01T13:52:10Z",
                "2026-10-01T13:54:01Z"
              ]
            },
            "provider": "ChatGPT web finance quote service",
            "sourceUrl": "https://www.google.com/finance/quote/SPY:NYSEARCA",
            "secondarySourceUrls": [
              "https://www.google.com/finance/quote/QQQ:NASDAQ",
              "https://www.google.com/finance/quote/DIA:NYSEARCA"
            ],
            "sourceTimestamp": "2026-10-01T13:54:01Z",
            "retrievedAt": "2026-10-01T14:12:45.435Z",
            "normalization": "clamp(abs(mean(SPY, QQQ, DIA day changes)) / 0.75%, 0, 1)",
            "normalizedValue": 0.11173333333333331
          }
        ]
      },
      "dataCompleteness": {
        "score": 0.92,
        "availableFeatures": 8,
        "totalFeatures": 8,
        "qualityNote": "All eight features were represented with regular-session or same-day observations. Missing candle bars, delayed VIX and timezone-ambiguous macro page clocks reduce quality."
      },
      "output": {
        "version": "1.0.0",
        "risk": "NEUTRAL",
        "trend": "RANGE",
        "volatility": "NORMAL",
        "liquidity": "TIGHT",
        "riskScore": 0.007,
        "confidence": 65,
        "positionSizeMultiplier": 0.68,
        "allowedStrategies": [
          "MEAN_REVERSION",
          "CONFIRMED_RANGE_BREAKOUT",
          "EVENT_DRIVEN"
        ],
        "guardrails": {
          "decisionSupportOnly": true,
          "noAutomaticExecution": true,
          "requireFreshMarketData": true,
          "lowConfidenceThreshold": 60,
          "lowConfidenceAction": "DO_NOT_RELAX_ENTRY_OR_RISK_THRESHOLDS"
        }
      },
      "limitations": [
        "SHADOW/observation only: output did not execute, block or size any trade.",
        "RSP is an equal-weight participation proxy, not exchange advance/decline breadth.",
        "HYG-minus-LQD and KRE-relative-to-SPY are imperfect credit/liquidity proxies.",
        "Cboe VIX was delayed and several macro page clock times lacked an explicit timezone.",
        "The finance service did not expose completed intraday candle closes."
      ],
      "decisionAlignment": "The independent HOLD-all decision is consistent with absent candidate triggers and HPE's failed intraday support/reclaim behavior, but the SHADOW engine did not execute, block or size it."
    },
    "regimeHistory": [
      {
        "engineVersion": "1.0.0",
        "mode": "SHADOW",
        "observedAt": "2026-09-30T22:03:00+03:00",
        "dataCompleteness": 0.94,
        "input": {
          "equityTrend": 0.235,
          "breadth": -0.339,
          "creditRisk": -0.334,
          "ratesShock": 0.42,
          "usdShock": 0.067,
          "volatilityZ": -0.81,
          "liquidity": -0.817,
          "trendStrength": 0.333
        },
        "output": {
          "version": "1.0.0",
          "risk": "NEUTRAL",
          "trend": "RANGE",
          "volatility": "LOW",
          "liquidity": "TIGHT",
          "riskScore": 0.007,
          "confidence": 66,
          "positionSizeMultiplier": 0.68,
          "allowedStrategies": [
            "MEAN_REVERSION",
            "CONFIRMED_RANGE_BREAKOUT",
            "EVENT_DRIVEN"
          ],
          "guardrails": {
            "decisionSupportOnly": true,
            "noAutomaticExecution": true,
            "requireFreshMarketData": true,
            "lowConfidenceThreshold": 60,
            "lowConfidenceAction": "DO_NOT_RELAX_ENTRY_OR_RISK_THRESHOLDS"
          }
        }
      },
      {
        "engineVersion": "1.0.0",
        "mode": "SHADOW",
        "observedAt": "2026-09-30T23:59:02+03:00",
        "dataCompleteness": 0.94,
        "input": {
          "equityTrend": -0.135,
          "breadth": -0.695,
          "creditRisk": -0.022,
          "ratesShock": 0.34,
          "usdShock": 0.027,
          "volatilityZ": -0.732,
          "liquidity": -0.266,
          "trendStrength": 0.282
        },
        "output": {
          "version": "1.0.0",
          "risk": "NEUTRAL",
          "trend": "RANGE",
          "volatility": "NORMAL",
          "liquidity": "TIGHT",
          "riskScore": -0.188,
          "confidence": 76,
          "positionSizeMultiplier": 0.68,
          "allowedStrategies": [
            "MEAN_REVERSION",
            "CONFIRMED_RANGE_BREAKOUT",
            "EVENT_DRIVEN"
          ],
          "guardrails": {
            "decisionSupportOnly": true,
            "noAutomaticExecution": true,
            "requireFreshMarketData": true,
            "lowConfidenceThreshold": 60,
            "lowConfidenceAction": "DO_NOT_RELAX_ENTRY_OR_RISK_THRESHOLDS"
          }
        }
      },
      {
        "engineVersion": "1.0.0",
        "mode": "SHADOW",
        "observedAt": "2026-10-01T15:05:50+03:00",
        "dataCompleteness": 0.86,
        "input": {
          "equityTrend": 0.17333333333333334,
          "breadth": -0.69451,
          "creditRisk": -0.022320000000000007,
          "ratesShock": -0.22999999999999687,
          "usdShock": 0.48,
          "volatilityZ": -0.718,
          "liquidity": -0.26575333333333334,
          "trendStrength": 0.39999999999999997
        },
        "output": {
          "version": "1.0.0",
          "risk": "NEUTRAL",
          "trend": "RANGE",
          "volatility": "NORMAL",
          "liquidity": "TIGHT",
          "riskScore": -0.062,
          "confidence": 61,
          "positionSizeMultiplier": 0.68,
          "allowedStrategies": [
            "MEAN_REVERSION",
            "CONFIRMED_RANGE_BREAKOUT",
            "EVENT_DRIVEN"
          ],
          "guardrails": {
            "decisionSupportOnly": true,
            "noAutomaticExecution": true,
            "requireFreshMarketData": true,
            "lowConfidenceThreshold": 60,
            "lowConfidenceAction": "DO_NOT_RELAX_ENTRY_OR_RISK_THRESHOLDS"
          }
        },
        "materiality": "Appended because riskScore moved from -0.188 to -0.062, confidence fell from 76 to 61, equity-trend input turned positive and the rates-shock input turned negative; categorical regime remained unchanged."
      },
      {
        "engineVersion": "1.0.0",
        "mode": "SHADOW",
        "observedAt": "2026-10-01T17:12:45.435+03:00",
        "dataCompleteness": 0.92,
        "input": {
          "equityTrend": 0.10140666666666666,
          "breadth": 0.06249,
          "creditRisk": -0.04390000000000005,
          "ratesShock": 0.16000000000000014,
          "usdShock": 0.45333333333333337,
          "volatilityZ": -0.6579999999999998,
          "liquidity": -0.7446466666666667,
          "trendStrength": 0.11173333333333331
        },
        "output": {
          "version": "1.0.0",
          "risk": "NEUTRAL",
          "trend": "RANGE",
          "volatility": "NORMAL",
          "liquidity": "TIGHT",
          "riskScore": 0.007,
          "confidence": 65,
          "positionSizeMultiplier": 0.68,
          "allowedStrategies": [
            "MEAN_REVERSION",
            "CONFIRMED_RANGE_BREAKOUT",
            "EVENT_DRIVEN"
          ],
          "guardrails": {
            "decisionSupportOnly": true,
            "noAutomaticExecution": true,
            "requireFreshMarketData": true,
            "lowConfidenceThreshold": 60,
            "lowConfidenceAction": "DO_NOT_RELAX_ENTRY_OR_RISK_THRESHOLDS"
          }
        },
        "materiality": "Appended because the review moved from premarket to regular-session evidence: breadth flipped from -0.695 to +0.062, rates shock from -0.23 to +0.16, liquidity weakened from -0.266 to -0.745 and riskScore moved from -0.062 to +0.007; categorical regime remained unchanged."
      }
    ],
    "dailyUniverseSelection": {
      "selectedAt": "2027-01-01T17:44:55.123Z",
      "version": 2,
      "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
      "universeSize": 115,
      "attemptedCount": 119,
      "evaluatedCount": 119,
      "failedCount": 0,
      "topN": 5,
      "weights": {
        "r5": 0.2,
        "r20": 0.1,
        "rs5": 0.15,
        "rs20": 0.1,
        "atr": 0.2,
        "vol": 0.1,
        "vr": 0.1,
        "gap": 0.05
      },
      "correlationCap": 0.8,
      "previousSelectedAt": "2026-12-31T15:45:01.974Z",
      "factorNote": "Heatmap shows cross-sectional z-scores. Higher volatility is rewarded by this opportunity score, not a safety rating. Correlation is measured against earlier selected candidates at the selection gate. Regime fit is not scored by selector v2.",
      "selected": [
        {
          "symbol": "PANW",
          "quantScore": 1.54,
          "metrics": {
            "momentum5d": 3.538,
            "momentum20d": 29.328,
            "realizedVol10dAnnualized": 26.71,
            "volumeRatio": 1.189,
            "atrPct": 3.982,
            "gapPct": 0.656,
            "relativeStrength5dPct": 5.04,
            "relativeStrength20dPct": 31.444,
            "avgDollarVolume10d": 3320941652,
            "maxSelectedCorrelation": 0
          }
        },
        {
          "symbol": "SNOW",
          "quantScore": 1.33,
          "metrics": {
            "momentum5d": 6.776,
            "momentum20d": 4.364,
            "realizedVol10dAnnualized": 18.72,
            "volumeRatio": 1.771,
            "atrPct": 3.472,
            "gapPct": 0.622,
            "relativeStrength5dPct": 8.278,
            "relativeStrength20dPct": 6.48,
            "avgDollarVolume10d": 1043144167,
            "maxSelectedCorrelation": 0.427
          }
        },
        {
          "symbol": "MSTR",
          "quantScore": 1.199,
          "metrics": {
            "momentum5d": 4.38,
            "momentum20d": -24.933,
            "realizedVol10dAnnualized": 66.26,
            "volumeRatio": 1.475,
            "atrPct": 6.445,
            "gapPct": 6.168,
            "relativeStrength5dPct": 5.882,
            "relativeStrength20dPct": -22.816,
            "avgDollarVolume10d": 2120909341,
            "maxSelectedCorrelation": 0.067
          }
        },
        {
          "symbol": "CVX",
          "quantScore": 0.854,
          "metrics": {
            "momentum5d": 3.535,
            "momentum20d": 1.058,
            "realizedVol10dAnnualized": 14.78,
            "volumeRatio": 2.692,
            "atrPct": 1.899,
            "gapPct": 0.91,
            "relativeStrength5dPct": 5.037,
            "relativeStrength20dPct": 3.174,
            "avgDollarVolume10d": 1692476888,
            "maxSelectedCorrelation": 0.217
          }
        },
        {
          "symbol": "SLV",
          "quantScore": 0.704,
          "metrics": {
            "momentum5d": 0.449,
            "momentum20d": -2.537,
            "realizedVol10dAnnualized": 34.07,
            "volumeRatio": 1.754,
            "atrPct": 3.178,
            "gapPct": 6.37,
            "relativeStrength5dPct": 1.951,
            "relativeStrength20dPct": -0.421,
            "avgDollarVolume10d": 621286583,
            "maxSelectedCorrelation": 0.556
          }
        }
      ],
      "candidates": [
        {
          "symbol": "PANW",
          "rank": 1,
          "previousRank": 2,
          "rankChange": 1,
          "rankChangeLabel": "+1",
          "status": "SELECTED",
          "quantScore": 1.54,
          "metrics": {
            "momentum5d": 3.538,
            "momentum20d": 29.328,
            "realizedVol10dAnnualized": 26.71,
            "volumeRatio": 1.189,
            "atrPct": 3.982,
            "gapPct": 0.656,
            "relativeStrength5dPct": 5.04,
            "relativeStrength20dPct": 31.444,
            "avgDollarVolume10d": 3320941652,
            "maxSelectedCorrelation": 0
          },
          "selectionReason": "Top-ranked eligible candidate passing the correlation gate.",
          "factors": {
            "momentum": 2.463,
            "participation": -0.292,
            "volatility": 0.622,
            "gap": 0.55,
            "correlation": 0,
            "regimeFit": null
          },
          "setup": "Daily quant momentum / volatility breakout",
          "entryRule": {
            "operator": "ABOVE",
            "level": 518.93,
            "timeframeMinutes": 5,
            "requiredCloses": 1,
            "requireParticipation": true
          },
          "invalidationRule": {
            "operator": "BELOW",
            "level": 509.41,
            "timeframeMinutes": 5,
            "requiredCloses": 1
          },
          "expiresAt": "2027-01-04T17:44:55.123Z",
          "trigger": "Break above $518.93 with sustained participation.",
          "invalidation": "Loss of $509.41 or failed breakout/reversal of the ranked momentum signal.",
          "expectedHorizon": "1-3 trading days",
          "reason": "Quant score 1.54: 5d momentum 3.5%, 20d 29.3%, annualized 10d realized vol 27%, volume 1.19x, max selected correlation 0.00.",
          "createdAt": "2027-01-01T17:44:55.123Z",
          "lastReviewedAt": "2027-01-01T17:44:55.123Z",
          "setupId": "PANW-20270101-daily-quant"
        },
        {
          "symbol": "CRWD",
          "rank": 2,
          "previousRank": 3,
          "rankChange": 1,
          "rankChangeLabel": "+1",
          "status": "REJECT",
          "quantScore": 1.458,
          "metrics": {
            "momentum5d": 4.862,
            "momentum20d": 15.71,
            "realizedVol10dAnnualized": 31.69,
            "volumeRatio": 1.337,
            "atrPct": 4.164,
            "gapPct": 0.744,
            "relativeStrength5dPct": 6.364,
            "relativeStrength20dPct": 17.826,
            "avgDollarVolume10d": 2459524398,
            "maxSelectedCorrelation": 0.955
          },
          "selectionReason": "Absolute correlation with earlier selected instruments exceeds 0.80.",
          "factors": {
            "momentum": 2.145,
            "participation": 0.056,
            "volatility": 0.805,
            "gap": 0.622,
            "correlation": 0.955,
            "regimeFit": null
          }
        },
        {
          "symbol": "CSCO",
          "rank": 3,
          "previousRank": 4,
          "rankChange": 1,
          "rankChangeLabel": "+1",
          "status": "REJECT",
          "quantScore": 1.33,
          "metrics": {
            "momentum5d": 2.456,
            "momentum20d": 32.091,
            "realizedVol10dAnnualized": 32.7,
            "volumeRatio": 0.959,
            "atrPct": 3.225,
            "gapPct": -0.109,
            "relativeStrength5dPct": 3.958,
            "relativeStrength20dPct": 34.207,
            "avgDollarVolume10d": 4493797622,
            "maxSelectedCorrelation": 0.912
          },
          "selectionReason": "Absolute correlation with earlier selected instruments exceeds 0.80.",
          "factors": {
            "momentum": 2.356,
            "participation": -0.832,
            "volatility": 0.382,
            "gap": 0.071,
            "correlation": 0.912,
            "regimeFit": null
          }
        },
        {
          "symbol": "SNOW",
          "rank": 4,
          "previousRank": 5,
          "rankChange": 1,
          "rankChangeLabel": "+1",
          "status": "SELECTED",
          "quantScore": 1.33,
          "metrics": {
            "momentum5d": 6.776,
            "momentum20d": 4.364,
            "realizedVol10dAnnualized": 18.72,
            "volumeRatio": 1.771,
            "atrPct": 3.472,
            "gapPct": 0.622,
            "relativeStrength5dPct": 8.278,
            "relativeStrength20dPct": 6.48,
            "avgDollarVolume10d": 1043144167,
            "maxSelectedCorrelation": 0.427
          },
          "selectionReason": "Top-ranked eligible candidate passing the correlation gate.",
          "factors": {
            "momentum": 2.052,
            "participation": 1.074,
            "volatility": 0.226,
            "gap": 0.523,
            "correlation": 0.427,
            "regimeFit": null
          },
          "setup": "Daily quant momentum / volatility breakout",
          "entryRule": {
            "operator": "ABOVE",
            "level": 315.3,
            "timeframeMinutes": 5,
            "requiredCloses": 1,
            "requireParticipation": true
          },
          "invalidationRule": {
            "operator": "BELOW",
            "level": 310.3,
            "timeframeMinutes": 5,
            "requiredCloses": 1
          },
          "expiresAt": "2027-01-04T17:44:55.123Z",
          "trigger": "Break above $315.30 with sustained participation.",
          "invalidation": "Loss of $310.30 or failed breakout/reversal of the ranked momentum signal.",
          "expectedHorizon": "1-3 trading days",
          "reason": "Quant score 1.33: 5d momentum 6.8%, 20d 4.4%, annualized 10d realized vol 19%, volume 1.77x, max selected correlation 0.43.",
          "createdAt": "2027-01-01T17:44:55.123Z",
          "lastReviewedAt": "2027-01-01T17:44:55.123Z",
          "setupId": "SNOW-20270101-daily-quant"
        },
        {
          "symbol": "MSTR",
          "rank": 5,
          "previousRank": 1,
          "rankChange": -4,
          "rankChangeLabel": "-4",
          "status": "SELECTED",
          "quantScore": 1.199,
          "metrics": {
            "momentum5d": 4.38,
            "momentum20d": -24.933,
            "realizedVol10dAnnualized": 66.26,
            "volumeRatio": 1.475,
            "atrPct": 6.445,
            "gapPct": 6.168,
            "relativeStrength5dPct": 5.882,
            "relativeStrength20dPct": -22.816,
            "avgDollarVolume10d": 2120909341,
            "maxSelectedCorrelation": 0.067
          },
          "selectionReason": "Top-ranked eligible candidate passing the correlation gate.",
          "factors": {
            "momentum": 0.259,
            "participation": 0.381,
            "volatility": 2.558,
            "gap": 5.024,
            "correlation": 0.067,
            "regimeFit": null
          },
          "setup": "Daily quant momentum / volatility breakout",
          "entryRule": {
            "operator": "ABOVE",
            "level": 65.57,
            "timeframeMinutes": 5,
            "requiredCloses": 1,
            "requireParticipation": true
          },
          "invalidationRule": {
            "operator": "BELOW",
            "level": 62.63,
            "timeframeMinutes": 5,
            "requiredCloses": 1
          },
          "expiresAt": "2027-01-04T17:44:55.123Z",
          "trigger": "Break above $65.57 with sustained participation.",
          "invalidation": "Loss of $62.63 or failed breakout/reversal of the ranked momentum signal.",
          "expectedHorizon": "1-3 trading days",
          "reason": "Quant score 1.20: 5d momentum 4.4%, 20d -24.9%, annualized 10d realized vol 66%, volume 1.48x, max selected correlation 0.07.",
          "createdAt": "2027-01-01T17:44:55.123Z",
          "lastReviewedAt": "2027-01-01T17:44:55.123Z",
          "setupId": "MSTR-20270101-daily-quant"
        },
        {
          "symbol": "PLTR",
          "rank": 6,
          "previousRank": 9,
          "rankChange": 3,
          "rankChangeLabel": "+3",
          "status": "REJECT",
          "quantScore": 0.906,
          "metrics": {
            "momentum5d": 1.304,
            "momentum20d": 16.61,
            "realizedVol10dAnnualized": 37.15,
            "volumeRatio": 1.049,
            "atrPct": 3.309,
            "gapPct": 0.653,
            "relativeStrength5dPct": 2.806,
            "relativeStrength20dPct": 18.727,
            "avgDollarVolume10d": 4000152497,
            "maxSelectedCorrelation": 0.81
          },
          "selectionReason": "Absolute correlation with earlier selected instruments exceeds 0.80.",
          "factors": {
            "momentum": 1.432,
            "participation": -0.619,
            "volatility": 0.508,
            "gap": 0.548,
            "correlation": 0.81,
            "regimeFit": null
          }
        },
        {
          "symbol": "CVX",
          "rank": 7,
          "previousRank": 20,
          "rankChange": 13,
          "rankChangeLabel": "+13",
          "status": "SELECTED",
          "quantScore": 0.854,
          "metrics": {
            "momentum5d": 3.535,
            "momentum20d": 1.058,
            "realizedVol10dAnnualized": 14.78,
            "volumeRatio": 2.692,
            "atrPct": 1.899,
            "gapPct": 0.91,
            "relativeStrength5dPct": 5.037,
            "relativeStrength20dPct": 3.174,
            "avgDollarVolume10d": 1692476888,
            "maxSelectedCorrelation": 0.217
          },
          "selectionReason": "Top-ranked eligible candidate passing the correlation gate.",
          "factors": {
            "momentum": 1.221,
            "participation": 3.234,
            "volatility": -0.595,
            "gap": 0.757,
            "correlation": 0.217,
            "regimeFit": null
          },
          "setup": "Daily quant momentum / volatility breakout",
          "entryRule": {
            "operator": "ABOVE",
            "level": 217.6,
            "timeframeMinutes": 5,
            "requiredCloses": 1,
            "requireParticipation": true
          },
          "invalidationRule": {
            "operator": "BELOW",
            "level": 214.14,
            "timeframeMinutes": 5,
            "requiredCloses": 1
          },
          "expiresAt": "2027-01-04T17:44:55.123Z",
          "trigger": "Break above $217.60 with sustained participation.",
          "invalidation": "Loss of $214.14 or failed breakout/reversal of the ranked momentum signal.",
          "expectedHorizon": "1-3 trading days",
          "reason": "Quant score 0.85: 5d momentum 3.5%, 20d 1.1%, annualized 10d realized vol 15%, volume 2.69x, max selected correlation 0.22.",
          "createdAt": "2027-01-01T17:44:55.123Z",
          "lastReviewedAt": "2027-01-01T17:44:55.123Z",
          "setupId": "CVX-20270101-daily-quant"
        },
        {
          "symbol": "XOM",
          "rank": 8,
          "previousRank": 23,
          "rankChange": 15,
          "rankChangeLabel": "+15",
          "status": "REJECT",
          "quantScore": 0.722,
          "metrics": {
            "momentum5d": 2.858,
            "momentum20d": 0.999,
            "realizedVol10dAnnualized": 14.64,
            "volumeRatio": 2.46,
            "atrPct": 1.863,
            "gapPct": 1.1,
            "relativeStrength5dPct": 4.36,
            "relativeStrength20dPct": 3.116,
            "avgDollarVolume10d": 2364775250,
            "maxSelectedCorrelation": 0.863
          },
          "selectionReason": "Absolute correlation with earlier selected instruments exceeds 0.80.",
          "factors": {
            "momentum": 1.075,
            "participation": 2.69,
            "volatility": -0.614,
            "gap": 0.911,
            "correlation": 0.863,
            "regimeFit": null
          }
        },
        {
          "symbol": "SLV",
          "rank": 9,
          "previousRank": 7,
          "rankChange": -2,
          "rankChangeLabel": "-2",
          "status": "SELECTED",
          "quantScore": 0.704,
          "metrics": {
            "momentum5d": 0.449,
            "momentum20d": -2.537,
            "realizedVol10dAnnualized": 34.07,
            "volumeRatio": 1.754,
            "atrPct": 3.178,
            "gapPct": 6.37,
            "relativeStrength5dPct": 1.951,
            "relativeStrength20dPct": -0.421,
            "avgDollarVolume10d": 621286583,
            "maxSelectedCorrelation": 0.556
          },
          "selectionReason": "Top-ranked eligible candidate passing the correlation gate.",
          "factors": {
            "momentum": 0.41,
            "participation": 1.034,
            "volatility": 0.386,
            "gap": 5.188,
            "correlation": 0.556,
            "regimeFit": null
          },
          "setup": "Daily quant momentum / volatility breakout",
          "entryRule": {
            "operator": "ABOVE",
            "level": 38.48,
            "timeframeMinutes": 5,
            "requiredCloses": 1,
            "requireParticipation": true
          },
          "invalidationRule": {
            "operator": "BELOW",
            "level": 37.58,
            "timeframeMinutes": 5,
            "requiredCloses": 1
          },
          "expiresAt": "2027-01-04T17:44:55.123Z",
          "trigger": "Break above $38.48 with sustained participation.",
          "invalidation": "Loss of $37.58 or failed breakout/reversal of the ranked momentum signal.",
          "expectedHorizon": "1-3 trading days",
          "reason": "Quant score 0.70: 5d momentum 0.4%, 20d -2.5%, annualized 10d realized vol 34%, volume 1.75x, max selected correlation 0.56.",
          "createdAt": "2027-01-01T17:44:55.123Z",
          "lastReviewedAt": "2027-01-01T17:44:55.123Z",
          "setupId": "SLV-20270101-daily-quant"
        },
        {
          "symbol": "COP",
          "rank": 10,
          "previousRank": 17,
          "rankChange": 7,
          "rankChangeLabel": "+7",
          "status": "REJECT",
          "quantScore": 0.674,
          "metrics": {
            "momentum5d": 2.992,
            "momentum20d": -0.414,
            "realizedVol10dAnnualized": 16.77,
            "volumeRatio": 2.064,
            "atrPct": 2.185,
            "gapPct": 1.25,
            "relativeStrength5dPct": 4.494,
            "relativeStrength20dPct": 1.702,
            "avgDollarVolume10d": 885552608,
            "maxSelectedCorrelation": 0.923
          },
          "selectionReason": "Absolute correlation with earlier selected instruments exceeds 0.80.",
          "factors": {
            "momentum": 1.041,
            "participation": 1.762,
            "volatility": -0.421,
            "gap": 1.033,
            "correlation": 0.923,
            "regimeFit": null
          }
        },
        {
          "symbol": "SHOP",
          "rank": 11,
          "previousRank": 12,
          "rankChange": 1,
          "rankChangeLabel": "+1",
          "status": "WATCH",
          "quantScore": 0.664,
          "metrics": {
            "momentum5d": -3.569,
            "momentum20d": 22.168,
            "realizedVol10dAnnualized": 32.8,
            "volumeRatio": 1.034,
            "atrPct": 4.782,
            "gapPct": -0.988,
            "relativeStrength5dPct": -2.067,
            "relativeStrength20dPct": 24.284,
            "avgDollarVolume10d": 2416286721,
            "maxSelectedCorrelation": 0.454
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.645,
            "participation": -0.654,
            "volatility": 1.119,
            "gap": 0.784,
            "correlation": 0.454,
            "regimeFit": null
          }
        },
        {
          "symbol": "NOW",
          "rank": 12,
          "previousRank": 25,
          "rankChange": 13,
          "rankChangeLabel": "+13",
          "status": "REJECT",
          "quantScore": 0.613,
          "metrics": {
            "momentum5d": 4.547,
            "momentum20d": -9.881,
            "realizedVol10dAnnualized": 25.53,
            "volumeRatio": 1.44,
            "atrPct": 3.049,
            "gapPct": -0.272,
            "relativeStrength5dPct": 6.048,
            "relativeStrength20dPct": -7.765,
            "avgDollarVolume10d": 1320023992,
            "maxSelectedCorrelation": 0.832
          },
          "selectionReason": "Absolute correlation with earlier selected instruments exceeds 0.80.",
          "factors": {
            "momentum": 0.955,
            "participation": 0.298,
            "volatility": 0.158,
            "gap": 0.202,
            "correlation": 0.832,
            "regimeFit": null
          }
        },
        {
          "symbol": "OXY",
          "rank": 13,
          "previousRank": 18,
          "rankChange": 5,
          "rankChangeLabel": "+5",
          "status": "REJECT",
          "quantScore": 0.595,
          "metrics": {
            "momentum5d": 2.311,
            "momentum20d": -4.887,
            "realizedVol10dAnnualized": 17.71,
            "volumeRatio": 2.377,
            "atrPct": 2.17,
            "gapPct": 2.006,
            "relativeStrength5dPct": 3.813,
            "relativeStrength20dPct": -2.771,
            "avgDollarVolume10d": 393309709,
            "maxSelectedCorrelation": 0.887
          },
          "selectionReason": "Absolute correlation with earlier selected instruments exceeds 0.80.",
          "factors": {
            "momentum": 0.701,
            "participation": 2.496,
            "volatility": -0.409,
            "gap": 1.646,
            "correlation": 0.887,
            "regimeFit": null
          }
        },
        {
          "symbol": "DELL",
          "rank": 14,
          "previousRank": 11,
          "rankChange": -3,
          "rankChangeLabel": "-3",
          "status": "WATCH",
          "quantScore": 0.587,
          "metrics": {
            "momentum5d": -0.879,
            "momentum20d": 1.3,
            "realizedVol10dAnnualized": 48.6,
            "volumeRatio": 1.076,
            "atrPct": 5.023,
            "gapPct": -0.426,
            "relativeStrength5dPct": 0.623,
            "relativeStrength20dPct": 3.416,
            "avgDollarVolume10d": 1753756254,
            "maxSelectedCorrelation": 0.597
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.298,
            "participation": -0.557,
            "volatility": 1.542,
            "gap": 0.327,
            "correlation": 0.597,
            "regimeFit": null
          }
        },
        {
          "symbol": "ETH",
          "rank": 15,
          "previousRank": 6,
          "rankChange": -9,
          "rankChangeLabel": "-9",
          "status": "WATCH",
          "quantScore": 0.53,
          "metrics": {
            "momentum5d": 2.698,
            "momentum20d": 11.816,
            "realizedVol10dAnnualized": 27.79,
            "volumeRatio": 0.516,
            "atrPct": 1.787,
            "gapPct": 0,
            "relativeStrength5dPct": 4.199,
            "relativeStrength20dPct": 13.932,
            "avgDollarVolume10d": 184227712,
            "maxSelectedCorrelation": 0.332
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 1.516,
            "participation": -1.871,
            "volatility": -0.394,
            "gap": 0.018,
            "correlation": 0.332,
            "regimeFit": null
          }
        },
        {
          "symbol": "RIVN",
          "rank": 16,
          "previousRank": 14,
          "rankChange": -2,
          "rankChangeLabel": "-2",
          "status": "WATCH",
          "quantScore": 0.52,
          "metrics": {
            "momentum5d": -2.829,
            "momentum20d": 2.006,
            "realizedVol10dAnnualized": 66.97,
            "volumeRatio": 1.261,
            "atrPct": 4.998,
            "gapPct": -0.314,
            "relativeStrength5dPct": -1.327,
            "relativeStrength20dPct": 4.123,
            "avgDollarVolume10d": 374680252,
            "maxSelectedCorrelation": 0.476
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.084,
            "participation": -0.121,
            "volatility": 1.888,
            "gap": 0.237,
            "correlation": 0.476,
            "regimeFit": null
          }
        },
        {
          "symbol": "IBM",
          "rank": 17,
          "previousRank": 16,
          "rankChange": -1,
          "rankChangeLabel": "-1",
          "status": "WATCH",
          "quantScore": 0.485,
          "metrics": {
            "momentum5d": -0.307,
            "momentum20d": 13.255,
            "realizedVol10dAnnualized": 20.51,
            "volumeRatio": 1.369,
            "atrPct": 2.503,
            "gapPct": -0.319,
            "relativeStrength5dPct": 1.195,
            "relativeStrength20dPct": 15.372,
            "avgDollarVolume10d": 1413562425,
            "maxSelectedCorrelation": 0.782
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.944,
            "participation": 0.132,
            "volatility": -0.197,
            "gap": 0.241,
            "correlation": 0.782,
            "regimeFit": null
          }
        },
        {
          "symbol": "SLB",
          "rank": 18,
          "previousRank": 31,
          "rankChange": 13,
          "rankChangeLabel": "+13",
          "status": "WATCH",
          "quantScore": 0.45,
          "metrics": {
            "momentum5d": 0.582,
            "momentum20d": -5.91,
            "realizedVol10dAnnualized": 23.84,
            "volumeRatio": 2.503,
            "atrPct": 2.589,
            "gapPct": 0.935,
            "relativeStrength5dPct": 2.084,
            "relativeStrength20dPct": -3.793,
            "avgDollarVolume10d": 452031051,
            "maxSelectedCorrelation": 0.712
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.29,
            "participation": 2.791,
            "volatility": -0.092,
            "gap": 0.777,
            "correlation": 0.712,
            "regimeFit": null
          }
        },
        {
          "symbol": "AVGO",
          "rank": 19,
          "previousRank": 13,
          "rankChange": -6,
          "rankChangeLabel": "-6",
          "status": "WATCH",
          "quantScore": 0.428,
          "metrics": {
            "momentum5d": -3.203,
            "momentum20d": 13.16,
            "realizedVol10dAnnualized": 46.34,
            "volumeRatio": 0.962,
            "atrPct": 3.974,
            "gapPct": -0.772,
            "relativeStrength5dPct": -1.701,
            "relativeStrength20dPct": 15.277,
            "avgDollarVolume10d": 11047407153,
            "maxSelectedCorrelation": 0.288
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.327,
            "participation": -0.824,
            "volatility": 1.002,
            "gap": 0.609,
            "correlation": 0.288,
            "regimeFit": null
          }
        },
        {
          "symbol": "USO",
          "rank": 20,
          "previousRank": 10,
          "rankChange": -10,
          "rankChangeLabel": "-10",
          "status": "WATCH",
          "quantScore": 0.427,
          "metrics": {
            "momentum5d": -0.887,
            "momentum20d": -5.085,
            "realizedVol10dAnnualized": 39.42,
            "volumeRatio": 1.756,
            "atrPct": 3.065,
            "gapPct": 4.497,
            "relativeStrength5dPct": 0.614,
            "relativeStrength20dPct": -2.969,
            "avgDollarVolume10d": 302646675,
            "maxSelectedCorrelation": 0.688
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.016,
            "participation": 1.04,
            "volatility": 0.437,
            "gap": 3.668,
            "correlation": 0.688,
            "regimeFit": null
          }
        },
        {
          "symbol": "AMD",
          "rank": 21,
          "previousRank": 21,
          "rankChange": 0,
          "rankChangeLabel": "0",
          "status": "WATCH",
          "quantScore": 0.401,
          "metrics": {
            "momentum5d": -4.358,
            "momentum20d": 0.576,
            "realizedVol10dAnnualized": 68.11,
            "volumeRatio": 1.238,
            "atrPct": 5.521,
            "gapPct": -0.748,
            "relativeStrength5dPct": -2.856,
            "relativeStrength20dPct": 2.692,
            "avgDollarVolume10d": 8896861114,
            "maxSelectedCorrelation": 0.406
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.47,
            "participation": -0.176,
            "volatility": 2.158,
            "gap": 0.589,
            "correlation": 0.406,
            "regimeFit": null
          }
        },
        {
          "symbol": "GM",
          "rank": 22,
          "previousRank": 22,
          "rankChange": 0,
          "rankChangeLabel": "0",
          "status": "WATCH",
          "quantScore": 0.399,
          "metrics": {
            "momentum5d": -0.331,
            "momentum20d": 5.478,
            "realizedVol10dAnnualized": 39.49,
            "volumeRatio": 1.014,
            "atrPct": 3.062,
            "gapPct": -0.265,
            "relativeStrength5dPct": 1.171,
            "relativeStrength20dPct": 7.594,
            "avgDollarVolume10d": 1245832738,
            "maxSelectedCorrelation": 0.286
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.597,
            "participation": -0.702,
            "volatility": 0.438,
            "gap": 0.197,
            "correlation": 0.286,
            "regimeFit": null
          }
        },
        {
          "symbol": "LMT",
          "rank": 23,
          "previousRank": 24,
          "rankChange": 1,
          "rankChangeLabel": "+1",
          "status": "REJECT",
          "quantScore": 0.373,
          "metrics": {
            "momentum5d": 1.339,
            "momentum20d": 4.943,
            "realizedVol10dAnnualized": 15.83,
            "volumeRatio": 1.395,
            "atrPct": 1.977,
            "gapPct": 0.093,
            "relativeStrength5dPct": 2.841,
            "relativeStrength20dPct": 7.059,
            "avgDollarVolume10d": 530879472,
            "maxSelectedCorrelation": 0.87
          },
          "selectionReason": "Absolute correlation with earlier selected instruments exceeds 0.80.",
          "factors": {
            "momentum": 0.927,
            "participation": 0.192,
            "volatility": -0.537,
            "gap": 0.094,
            "correlation": 0.87,
            "regimeFit": null
          }
        },
        {
          "symbol": "NOC",
          "rank": 24,
          "previousRank": 27,
          "rankChange": 3,
          "rankChangeLabel": "+3",
          "status": "WATCH",
          "quantScore": 0.327,
          "metrics": {
            "momentum5d": 1.315,
            "momentum20d": 5.635,
            "realizedVol10dAnnualized": 13.61,
            "volumeRatio": 1.035,
            "atrPct": 2.259,
            "gapPct": 0.046,
            "relativeStrength5dPct": 2.817,
            "relativeStrength20dPct": 7.751,
            "avgDollarVolume10d": 375866659,
            "maxSelectedCorrelation": 0.632
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.952,
            "participation": -0.653,
            "volatility": -0.447,
            "gap": 0.055,
            "correlation": 0.632,
            "regimeFit": null
          }
        },
        {
          "symbol": "XLE",
          "rank": 25,
          "previousRank": 19,
          "rankChange": -6,
          "rankChangeLabel": "-6",
          "status": "WATCH",
          "quantScore": 0.27,
          "metrics": {
            "momentum5d": 1.95,
            "momentum20d": -0.555,
            "realizedVol10dAnnualized": 15.48,
            "volumeRatio": 1.152,
            "atrPct": 1.833,
            "gapPct": 1.037,
            "relativeStrength5dPct": 3.452,
            "relativeStrength20dPct": 1.561,
            "avgDollarVolume10d": 1651402171,
            "maxSelectedCorrelation": 0.741
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.815,
            "participation": -0.377,
            "volatility": -0.612,
            "gap": 0.86,
            "correlation": 0.741,
            "regimeFit": null
          }
        },
        {
          "symbol": "MRVL",
          "rank": 26,
          "previousRank": 26,
          "rankChange": 0,
          "rankChangeLabel": "0",
          "status": "WATCH",
          "quantScore": 0.268,
          "metrics": {
            "momentum5d": -5.493,
            "momentum20d": 1.217,
            "realizedVol10dAnnualized": 70.27,
            "volumeRatio": 1.096,
            "atrPct": 5.592,
            "gapPct": -0.614,
            "relativeStrength5dPct": -3.991,
            "relativeStrength20dPct": 3.333,
            "avgDollarVolume10d": 2773304522,
            "maxSelectedCorrelation": 0.392
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.682,
            "participation": -0.509,
            "volatility": 2.233,
            "gap": 0.48,
            "correlation": 0.392,
            "regimeFit": null
          }
        },
        {
          "symbol": "TMO",
          "rank": 27,
          "previousRank": 30,
          "rankChange": 3,
          "rankChangeLabel": "+3",
          "status": "WATCH",
          "quantScore": 0.218,
          "metrics": {
            "momentum5d": 0.081,
            "momentum20d": 6.411,
            "realizedVol10dAnnualized": 13.38,
            "volumeRatio": 1.166,
            "atrPct": 2.128,
            "gapPct": -0.204,
            "relativeStrength5dPct": 1.582,
            "relativeStrength20dPct": 8.527,
            "avgDollarVolume10d": 992324694,
            "maxSelectedCorrelation": 0.412
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.725,
            "participation": -0.346,
            "volatility": -0.514,
            "gap": 0.148,
            "correlation": 0.412,
            "regimeFit": null
          }
        },
        {
          "symbol": "UNH",
          "rank": 28,
          "previousRank": 29,
          "rankChange": 1,
          "rankChangeLabel": "+1",
          "status": "WATCH",
          "quantScore": 0.206,
          "metrics": {
            "momentum5d": 1.094,
            "momentum20d": -0.143,
            "realizedVol10dAnnualized": 19.88,
            "volumeRatio": 1.105,
            "atrPct": 2.141,
            "gapPct": -0.286,
            "relativeStrength5dPct": 2.596,
            "relativeStrength20dPct": 1.974,
            "avgDollarVolume10d": 1560259188,
            "maxSelectedCorrelation": 0.523
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.652,
            "participation": -0.489,
            "volatility": -0.38,
            "gap": 0.214,
            "correlation": 0.523,
            "regimeFit": null
          }
        },
        {
          "symbol": "HPE",
          "rank": 29,
          "previousRank": 28,
          "rankChange": -1,
          "rankChangeLabel": "-1",
          "status": "WATCH",
          "quantScore": 0.194,
          "metrics": {
            "momentum5d": -2.523,
            "momentum20d": 4.328,
            "realizedVol10dAnnualized": 38.29,
            "volumeRatio": 0.873,
            "atrPct": 3.932,
            "gapPct": 0.081,
            "relativeStrength5dPct": -1.021,
            "relativeStrength20dPct": 6.444,
            "avgDollarVolume10d": 630079257,
            "maxSelectedCorrelation": 0.627
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.083,
            "participation": -1.031,
            "volatility": 0.825,
            "gap": 0.084,
            "correlation": 0.627,
            "regimeFit": null
          }
        },
        {
          "symbol": "MCD",
          "rank": 30,
          "previousRank": 33,
          "rankChange": 3,
          "rankChangeLabel": "+3",
          "status": "WATCH",
          "quantScore": 0.177,
          "metrics": {
            "momentum5d": 1.302,
            "momentum20d": 6.155,
            "realizedVol10dAnnualized": 7.98,
            "volumeRatio": 0.976,
            "atrPct": 1.386,
            "gapPct": -0.326,
            "relativeStrength5dPct": 2.804,
            "relativeStrength20dPct": 8.271,
            "avgDollarVolume10d": 923582144,
            "maxSelectedCorrelation": 0.357
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.973,
            "participation": -0.791,
            "volatility": -0.97,
            "gap": 0.246,
            "correlation": 0.357,
            "regimeFit": null
          }
        },
        {
          "symbol": "META",
          "rank": 31,
          "previousRank": 50,
          "rankChange": 19,
          "rankChangeLabel": "+19",
          "status": "WATCH",
          "quantScore": 0.14,
          "metrics": {
            "momentum5d": -3.71,
            "momentum20d": 8.513,
            "realizedVol10dAnnualized": 26.03,
            "volumeRatio": 1.69,
            "atrPct": 2.955,
            "gapPct": -0.156,
            "relativeStrength5dPct": -2.208,
            "relativeStrength20dPct": 10.629,
            "avgDollarVolume10d": 8325256134,
            "maxSelectedCorrelation": 0.704
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.016,
            "participation": 0.885,
            "volatility": 0.124,
            "gap": 0.108,
            "correlation": 0.704,
            "regimeFit": null
          }
        },
        {
          "symbol": "V",
          "rank": 32,
          "previousRank": 49,
          "rankChange": 17,
          "rankChangeLabel": "+17",
          "status": "WATCH",
          "quantScore": 0.109,
          "metrics": {
            "momentum5d": -1.479,
            "momentum20d": 2.181,
            "realizedVol10dAnnualized": 16.9,
            "volumeRatio": 2.167,
            "atrPct": 1.531,
            "gapPct": -0.311,
            "relativeStrength5dPct": 0.023,
            "relativeStrength20dPct": 4.298,
            "avgDollarVolume10d": 2282903846,
            "maxSelectedCorrelation": 0.39
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.21,
            "participation": 2.002,
            "volatility": -0.727,
            "gap": 0.235,
            "correlation": 0.39,
            "regimeFit": null
          }
        },
        {
          "symbol": "MA",
          "rank": 33,
          "previousRank": 60,
          "rankChange": 27,
          "rankChangeLabel": "+27",
          "status": "WATCH",
          "quantScore": 0.104,
          "metrics": {
            "momentum5d": -1.451,
            "momentum20d": 0.33,
            "realizedVol10dAnnualized": 17.86,
            "volumeRatio": 2.317,
            "atrPct": 1.572,
            "gapPct": -0.061,
            "relativeStrength5dPct": 0.051,
            "relativeStrength20dPct": 2.446,
            "avgDollarVolume10d": 1923895777,
            "maxSelectedCorrelation": 0.381
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.134,
            "participation": 2.355,
            "volatility": -0.689,
            "gap": 0.031,
            "correlation": 0.381,
            "regimeFit": null
          }
        },
        {
          "symbol": "BTC",
          "rank": 34,
          "previousRank": 8,
          "rankChange": -26,
          "rankChangeLabel": "-26",
          "status": "WATCH",
          "quantScore": 0.098,
          "metrics": {
            "momentum5d": -0.062,
            "momentum20d": 4.866,
            "realizedVol10dAnnualized": 35.39,
            "volumeRatio": 0.359,
            "atrPct": 2.136,
            "gapPct": 0,
            "relativeStrength5dPct": 1.439,
            "relativeStrength20dPct": 6.982,
            "avgDollarVolume10d": 508727646,
            "maxSelectedCorrelation": 0.458
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.627,
            "participation": -2.237,
            "volatility": -0.08,
            "gap": 0.018,
            "correlation": 0.458,
            "regimeFit": null
          }
        },
        {
          "symbol": "COIN",
          "rank": 35,
          "previousRank": 15,
          "rankChange": -20,
          "rankChangeLabel": "-20",
          "status": "WATCH",
          "quantScore": 0.086,
          "metrics": {
            "momentum5d": -3.838,
            "momentum20d": -13.806,
            "realizedVol10dAnnualized": 49.76,
            "volumeRatio": 1.204,
            "atrPct": 5.303,
            "gapPct": 3.623,
            "relativeStrength5dPct": -2.336,
            "relativeStrength20dPct": -11.69,
            "avgDollarVolume10d": 722956215,
            "maxSelectedCorrelation": 0.714
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.991,
            "participation": -0.255,
            "volatility": 1.696,
            "gap": 2.959,
            "correlation": 0.714,
            "regimeFit": null
          }
        },
        {
          "symbol": "ARKK",
          "rank": 36,
          "previousRank": 64,
          "rankChange": 28,
          "rankChangeLabel": "+28",
          "status": "WATCH",
          "quantScore": 0.086,
          "metrics": {
            "momentum5d": -3.479,
            "momentum20d": 0.352,
            "realizedVol10dAnnualized": 34.55,
            "volumeRatio": 2.074,
            "atrPct": 2.751,
            "gapPct": 0.241,
            "relativeStrength5dPct": -1.977,
            "relativeStrength20dPct": 2.468,
            "avgDollarVolume10d": 222254441,
            "maxSelectedCorrelation": 0.501
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.294,
            "participation": 1.785,
            "volatility": 0.194,
            "gap": 0.214,
            "correlation": 0.501,
            "regimeFit": null
          }
        },
        {
          "symbol": "ABBV",
          "rank": 37,
          "previousRank": 43,
          "rankChange": 6,
          "rankChangeLabel": "+6",
          "status": "WATCH",
          "quantScore": 0.085,
          "metrics": {
            "momentum5d": 0.014,
            "momentum20d": 2.089,
            "realizedVol10dAnnualized": 8.82,
            "volumeRatio": 1.374,
            "atrPct": 1.874,
            "gapPct": 0.003,
            "relativeStrength5dPct": 1.516,
            "relativeStrength20dPct": 4.205,
            "avgDollarVolume10d": 1224462944,
            "maxSelectedCorrelation": 0.338
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.521,
            "participation": 0.144,
            "volatility": -0.723,
            "gap": 0.021,
            "correlation": 0.338,
            "regimeFit": null
          }
        },
        {
          "symbol": "SBUX",
          "rank": 38,
          "previousRank": 54,
          "rankChange": 16,
          "rankChangeLabel": "+16",
          "status": "WATCH",
          "quantScore": 0.057,
          "metrics": {
            "momentum5d": 0.294,
            "momentum20d": -3.435,
            "realizedVol10dAnnualized": 19.74,
            "volumeRatio": 1.297,
            "atrPct": 1.953,
            "gapPct": -0.419,
            "relativeStrength5dPct": 1.796,
            "relativeStrength20dPct": -1.319,
            "avgDollarVolume10d": 646516012,
            "maxSelectedCorrelation": 0.452
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.338,
            "participation": -0.038,
            "volatility": -0.472,
            "gap": 0.322,
            "correlation": 0.452,
            "regimeFit": null
          }
        },
        {
          "symbol": "F",
          "rank": 39,
          "previousRank": 40,
          "rankChange": 1,
          "rankChangeLabel": "+1",
          "status": "WATCH",
          "quantScore": 0.026,
          "metrics": {
            "momentum5d": -1.589,
            "momentum20d": 0.568,
            "realizedVol10dAnnualized": 29.48,
            "volumeRatio": 1.063,
            "atrPct": 2.565,
            "gapPct": -0.483,
            "relativeStrength5dPct": -0.087,
            "relativeStrength20dPct": 2.684,
            "avgDollarVolume10d": 498711762,
            "maxSelectedCorrelation": 0.378
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.116,
            "participation": -0.587,
            "volatility": 0.007,
            "gap": 0.374,
            "correlation": 0.378,
            "regimeFit": null
          }
        },
        {
          "symbol": "FXI",
          "rank": 40,
          "previousRank": 32,
          "rankChange": -8,
          "rankChangeLabel": "-8",
          "status": "WATCH",
          "quantScore": 0.02,
          "metrics": {
            "momentum5d": 0.825,
            "momentum20d": 0.094,
            "realizedVol10dAnnualized": 11.39,
            "volumeRatio": 0.892,
            "atrPct": 1.407,
            "gapPct": 1.304,
            "relativeStrength5dPct": 2.327,
            "relativeStrength20dPct": 2.211,
            "avgDollarVolume10d": 663908685,
            "maxSelectedCorrelation": 0.486
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.605,
            "participation": -0.989,
            "volatility": -0.893,
            "gap": 1.076,
            "correlation": 0.486,
            "regimeFit": null
          }
        },
        {
          "symbol": "EWJ",
          "rank": 41,
          "previousRank": 48,
          "rankChange": 7,
          "rankChangeLabel": "+7",
          "status": "WATCH",
          "quantScore": 0.019,
          "metrics": {
            "momentum5d": -0.434,
            "momentum20d": -1.584,
            "realizedVol10dAnnualized": 16.8,
            "volumeRatio": 1.883,
            "atrPct": 1.189,
            "gapPct": -0.178,
            "relativeStrength5dPct": 1.068,
            "relativeStrength20dPct": 0.532,
            "avgDollarVolume10d": 266374935,
            "maxSelectedCorrelation": 0.527
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.265,
            "participation": 1.336,
            "volatility": -0.89,
            "gap": 0.127,
            "correlation": 0.527,
            "regimeFit": null
          }
        },
        {
          "symbol": "AMZN",
          "rank": 42,
          "previousRank": 46,
          "rankChange": 4,
          "rankChangeLabel": "+4",
          "status": "WATCH",
          "quantScore": 0.015,
          "metrics": {
            "momentum5d": -1.178,
            "momentum20d": 2.873,
            "realizedVol10dAnnualized": 21.06,
            "volumeRatio": 1.211,
            "atrPct": 1.985,
            "gapPct": -0.066,
            "relativeStrength5dPct": 0.323,
            "relativeStrength20dPct": 4.989,
            "avgDollarVolume10d": 9355055835,
            "maxSelectedCorrelation": 0.676
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.304,
            "participation": -0.239,
            "volatility": -0.431,
            "gap": 0.036,
            "correlation": 0.676,
            "regimeFit": null
          }
        },
        {
          "symbol": "TSLA",
          "rank": 43,
          "previousRank": 58,
          "rankChange": 15,
          "rankChangeLabel": "+15",
          "status": "WATCH",
          "quantScore": 0.014,
          "metrics": {
            "momentum5d": -1.023,
            "momentum20d": -8.121,
            "realizedVol10dAnnualized": 28.98,
            "volumeRatio": 1.314,
            "atrPct": 3.235,
            "gapPct": -0.015,
            "relativeStrength5dPct": 0.479,
            "relativeStrength20dPct": -6.005,
            "avgDollarVolume10d": 9586808038,
            "maxSelectedCorrelation": 0.692
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.146,
            "participation": 0.002,
            "volatility": 0.314,
            "gap": 0.006,
            "correlation": 0.692,
            "regimeFit": null
          }
        },
        {
          "symbol": "ORCL",
          "rank": 44,
          "previousRank": 42,
          "rankChange": -2,
          "rankChangeLabel": "-2",
          "status": "WATCH",
          "quantScore": 0.007,
          "metrics": {
            "momentum5d": -5.755,
            "momentum20d": 1.657,
            "realizedVol10dAnnualized": 42.09,
            "volumeRatio": 1.184,
            "atrPct": 4.944,
            "gapPct": -0.485,
            "relativeStrength5dPct": -4.253,
            "relativeStrength20dPct": 3.773,
            "avgDollarVolume10d": 2744555715,
            "maxSelectedCorrelation": 0.633
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.718,
            "participation": -0.304,
            "volatility": 1.377,
            "gap": 0.375,
            "correlation": 0.633,
            "regimeFit": null
          }
        },
        {
          "symbol": "RTX",
          "rank": 45,
          "previousRank": 41,
          "rankChange": -4,
          "rankChangeLabel": "-4",
          "status": "WATCH",
          "quantScore": -0.006,
          "metrics": {
            "momentum5d": -0.826,
            "momentum20d": 3.721,
            "realizedVol10dAnnualized": 16.86,
            "volumeRatio": 1.061,
            "atrPct": 1.804,
            "gapPct": -0.119,
            "relativeStrength5dPct": 0.676,
            "relativeStrength20dPct": 5.837,
            "avgDollarVolume10d": 785386747,
            "maxSelectedCorrelation": 0.557
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.415,
            "participation": -0.591,
            "volatility": -0.599,
            "gap": 0.079,
            "correlation": 0.557,
            "regimeFit": null
          }
        },
        {
          "symbol": "ISRG",
          "rank": 46,
          "previousRank": 55,
          "rankChange": 9,
          "rankChangeLabel": "+9",
          "status": "WATCH",
          "quantScore": -0.01,
          "metrics": {
            "momentum5d": -1.275,
            "momentum20d": 3.349,
            "realizedVol10dAnnualized": 17.54,
            "volumeRatio": 1.022,
            "atrPct": 2.258,
            "gapPct": 0.042,
            "relativeStrength5dPct": 0.227,
            "relativeStrength20dPct": 5.466,
            "avgDollarVolume10d": 909265766,
            "maxSelectedCorrelation": 0.445
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.304,
            "participation": -0.682,
            "volatility": -0.371,
            "gap": 0.052,
            "correlation": 0.445,
            "regimeFit": null
          }
        },
        {
          "symbol": "MSFT",
          "rank": 47,
          "previousRank": 53,
          "rankChange": 6,
          "rankChangeLabel": "+6",
          "status": "WATCH",
          "quantScore": -0.01,
          "metrics": {
            "momentum5d": -0.63,
            "momentum20d": -3.817,
            "realizedVol10dAnnualized": 24.58,
            "volumeRatio": 1.261,
            "atrPct": 2.237,
            "gapPct": -0.169,
            "relativeStrength5dPct": 0.872,
            "relativeStrength20dPct": -1.701,
            "avgDollarVolume10d": 9949903979,
            "maxSelectedCorrelation": 0.675
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.126,
            "participation": -0.122,
            "volatility": -0.244,
            "gap": 0.119,
            "correlation": 0.675,
            "regimeFit": null
          }
        },
        {
          "symbol": "SMCI",
          "rank": 48,
          "previousRank": 38,
          "rankChange": -10,
          "rankChangeLabel": "-10",
          "status": "WATCH",
          "quantScore": -0.017,
          "metrics": {
            "momentum5d": -6.387,
            "momentum20d": 0.078,
            "realizedVol10dAnnualized": 62.5,
            "volumeRatio": 0.956,
            "atrPct": 4.932,
            "gapPct": -1.074,
            "relativeStrength5dPct": -4.885,
            "relativeStrength20dPct": 2.194,
            "avgDollarVolume10d": 593610503,
            "maxSelectedCorrelation": 0.506
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.921,
            "participation": -0.838,
            "volatility": 1.77,
            "gap": 0.854,
            "correlation": 0.506,
            "regimeFit": null
          }
        },
        {
          "symbol": "NKE",
          "rank": 49,
          "previousRank": 52,
          "rankChange": 3,
          "rankChangeLabel": "+3",
          "status": "WATCH",
          "quantScore": -0.02,
          "metrics": {
            "momentum5d": -1.727,
            "momentum20d": -8.258,
            "realizedVol10dAnnualized": 39.4,
            "volumeRatio": 1.353,
            "atrPct": 2.849,
            "gapPct": -0.893,
            "relativeStrength5dPct": -0.225,
            "relativeStrength20dPct": -6.142,
            "avgDollarVolume10d": 907531994,
            "maxSelectedCorrelation": 0.707
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.301,
            "participation": 0.094,
            "volatility": 0.335,
            "gap": 0.707,
            "correlation": 0.707,
            "regimeFit": null
          }
        },
        {
          "symbol": "KLAC",
          "rank": 50,
          "previousRank": 39,
          "rankChange": -11,
          "rankChangeLabel": "-11",
          "status": "WATCH",
          "quantScore": -0.037,
          "metrics": {
            "momentum5d": -4.503,
            "momentum20d": -12.066,
            "realizedVol10dAnnualized": 55.45,
            "volumeRatio": 1.2,
            "atrPct": 5.276,
            "gapPct": -0.794,
            "relativeStrength5dPct": -3.001,
            "relativeStrength20dPct": -9.95,
            "avgDollarVolume10d": 1187993173,
            "maxSelectedCorrelation": 0.338
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -1.056,
            "participation": -0.264,
            "volatility": 1.795,
            "gap": 0.626,
            "correlation": 0.338,
            "regimeFit": null
          }
        },
        {
          "symbol": "XLK",
          "rank": 51,
          "previousRank": 51,
          "rankChange": 0,
          "rankChangeLabel": "0",
          "status": "WATCH",
          "quantScore": -0.068,
          "metrics": {
            "momentum5d": -2.29,
            "momentum20d": -1.54,
            "realizedVol10dAnnualized": 33.05,
            "volumeRatio": 1.228,
            "atrPct": 2.464,
            "gapPct": -0.321,
            "relativeStrength5dPct": -0.788,
            "relativeStrength20dPct": 0.576,
            "avgDollarVolume10d": 1493555656,
            "maxSelectedCorrelation": 0.49
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.125,
            "participation": -0.199,
            "volatility": 0.029,
            "gap": 0.242,
            "correlation": 0.49,
            "regimeFit": null
          }
        },
        {
          "symbol": "LLY",
          "rank": 52,
          "previousRank": 61,
          "rankChange": 9,
          "rankChangeLabel": "+9",
          "status": "WATCH",
          "quantScore": -0.076,
          "metrics": {
            "momentum5d": -0.188,
            "momentum20d": -3.646,
            "realizedVol10dAnnualized": 11.79,
            "volumeRatio": 1.328,
            "atrPct": 1.794,
            "gapPct": -0.173,
            "relativeStrength5dPct": 1.314,
            "relativeStrength20dPct": -1.53,
            "avgDollarVolume10d": 3042696003,
            "maxSelectedCorrelation": 0.426
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.227,
            "participation": 0.036,
            "volatility": -0.703,
            "gap": 0.122,
            "correlation": 0.426,
            "regimeFit": null
          }
        },
        {
          "symbol": "XLV",
          "rank": 53,
          "previousRank": 57,
          "rankChange": 4,
          "rankChangeLabel": "+4",
          "status": "WATCH",
          "quantScore": -0.08,
          "metrics": {
            "momentum5d": -0.056,
            "momentum20d": -0.625,
            "realizedVol10dAnnualized": 7.92,
            "volumeRatio": 1.341,
            "atrPct": 1.262,
            "gapPct": -0.255,
            "relativeStrength5dPct": 1.446,
            "relativeStrength20dPct": 1.491,
            "avgDollarVolume10d": 1422353876,
            "maxSelectedCorrelation": 0.556
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.388,
            "participation": 0.065,
            "volatility": -1.029,
            "gap": 0.189,
            "correlation": 0.556,
            "regimeFit": null
          }
        },
        {
          "symbol": "JNJ",
          "rank": 54,
          "previousRank": 69,
          "rankChange": 15,
          "rankChangeLabel": "+15",
          "status": "WATCH",
          "quantScore": -0.086,
          "metrics": {
            "momentum5d": 0.359,
            "momentum20d": -3.281,
            "realizedVol10dAnnualized": 6.96,
            "volumeRatio": 1.256,
            "atrPct": 1.541,
            "gapPct": -0.147,
            "relativeStrength5dPct": 1.861,
            "relativeStrength20dPct": -1.164,
            "avgDollarVolume10d": 1499513396,
            "maxSelectedCorrelation": 0.211
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.359,
            "participation": -0.134,
            "volatility": -0.916,
            "gap": 0.101,
            "correlation": 0.211,
            "regimeFit": null
          }
        },
        {
          "symbol": "MRK",
          "rank": 55,
          "previousRank": 74,
          "rankChange": 19,
          "rankChangeLabel": "+19",
          "status": "WATCH",
          "quantScore": -0.089,
          "metrics": {
            "momentum5d": -0.355,
            "momentum20d": -2.629,
            "realizedVol10dAnnualized": 16.84,
            "volumeRatio": 1.15,
            "atrPct": 1.763,
            "gapPct": -0.146,
            "relativeStrength5dPct": 1.146,
            "relativeStrength20dPct": -0.513,
            "avgDollarVolume10d": 1229184360,
            "maxSelectedCorrelation": 0.652
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.236,
            "participation": -0.383,
            "volatility": -0.618,
            "gap": 0.1,
            "correlation": 0.652,
            "regimeFit": null
          }
        },
        {
          "symbol": "INTC",
          "rank": 56,
          "previousRank": 35,
          "rankChange": -21,
          "rankChangeLabel": "-21",
          "status": "WATCH",
          "quantScore": -0.095,
          "metrics": {
            "momentum5d": -4.276,
            "momentum20d": -11.225,
            "realizedVol10dAnnualized": 55.03,
            "volumeRatio": 0.991,
            "atrPct": 5.007,
            "gapPct": -0.424,
            "relativeStrength5dPct": -2.774,
            "relativeStrength20dPct": -9.109,
            "avgDollarVolume10d": 4364306758,
            "maxSelectedCorrelation": 0.304
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.971,
            "participation": -0.756,
            "volatility": 1.66,
            "gap": 0.326,
            "correlation": 0.304,
            "regimeFit": null
          }
        },
        {
          "symbol": "SPY",
          "rank": 57,
          "previousRank": 79,
          "rankChange": 22,
          "rankChangeLabel": "+22",
          "status": "WATCH",
          "quantScore": -0.099,
          "metrics": {
            "momentum5d": -1.502,
            "momentum20d": -2.116,
            "realizedVol10dAnnualized": 18.83,
            "volumeRatio": 1.783,
            "atrPct": 1.407,
            "gapPct": -0.18,
            "relativeStrength5dPct": 0,
            "relativeStrength20dPct": 0,
            "avgDollarVolume10d": 37595167790,
            "maxSelectedCorrelation": 0.537
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.016,
            "participation": 1.102,
            "volatility": -0.748,
            "gap": 0.128,
            "correlation": 0.537,
            "regimeFit": null
          }
        },
        {
          "symbol": "DIS",
          "rank": 58,
          "previousRank": 62,
          "rankChange": 4,
          "rankChangeLabel": "+4",
          "status": "WATCH",
          "quantScore": -0.104,
          "metrics": {
            "momentum5d": -1.349,
            "momentum20d": 1.634,
            "realizedVol10dAnnualized": 17.7,
            "volumeRatio": 0.935,
            "atrPct": 1.966,
            "gapPct": -0.497,
            "relativeStrength5dPct": 0.153,
            "relativeStrength20dPct": 3.75,
            "avgDollarVolume10d": 1257446149,
            "maxSelectedCorrelation": 0.456
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.213,
            "participation": -0.887,
            "volatility": -0.506,
            "gap": 0.385,
            "correlation": 0.456,
            "regimeFit": null
          }
        },
        {
          "symbol": "COST",
          "rank": 59,
          "previousRank": 67,
          "rankChange": 8,
          "rankChangeLabel": "+8",
          "status": "WATCH",
          "quantScore": -0.108,
          "metrics": {
            "momentum5d": 0.459,
            "momentum20d": -2.385,
            "realizedVol10dAnnualized": 13.91,
            "volumeRatio": 0.886,
            "atrPct": 1.469,
            "gapPct": 0.131,
            "relativeStrength5dPct": 1.96,
            "relativeStrength20dPct": -0.269,
            "avgDollarVolume10d": 1876064619,
            "maxSelectedCorrelation": 0.397
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.419,
            "participation": -1.003,
            "volatility": -0.815,
            "gap": 0.124,
            "correlation": 0.397,
            "regimeFit": null
          }
        },
        {
          "symbol": "QCOM",
          "rank": 60,
          "previousRank": 45,
          "rankChange": -15,
          "rankChangeLabel": "-15",
          "status": "WATCH",
          "quantScore": -0.115,
          "metrics": {
            "momentum5d": -3.599,
            "momentum20d": -7.26,
            "realizedVol10dAnnualized": 40.11,
            "volumeRatio": 1.213,
            "atrPct": 3.908,
            "gapPct": -0.343,
            "relativeStrength5dPct": -2.098,
            "relativeStrength20dPct": -5.143,
            "avgDollarVolume10d": 1355755244,
            "maxSelectedCorrelation": 0.555
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.654,
            "participation": -0.236,
            "volatility": 0.849,
            "gap": 0.26,
            "correlation": 0.555,
            "regimeFit": null
          }
        },
        {
          "symbol": "HYG",
          "rank": 61,
          "previousRank": 85,
          "rankChange": 24,
          "rankChangeLabel": "+24",
          "status": "WATCH",
          "quantScore": -0.117,
          "metrics": {
            "momentum5d": -0.814,
            "momentum20d": -0.866,
            "realizedVol10dAnnualized": 4.19,
            "volumeRatio": 2.291,
            "atrPct": 0.289,
            "gapPct": -0.092,
            "relativeStrength5dPct": 0.688,
            "relativeStrength20dPct": 1.251,
            "avgDollarVolume10d": 2220685567,
            "maxSelectedCorrelation": 0.355
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.217,
            "participation": 2.293,
            "volatility": -1.562,
            "gap": 0.057,
            "correlation": 0.355,
            "regimeFit": null
          }
        },
        {
          "symbol": "GLD",
          "rank": 62,
          "previousRank": 34,
          "rankChange": -28,
          "rankChangeLabel": "-28",
          "status": "REJECT",
          "quantScore": -0.13,
          "metrics": {
            "momentum5d": -1.337,
            "momentum20d": -1.131,
            "realizedVol10dAnnualized": 15.99,
            "volumeRatio": 1.156,
            "atrPct": 1.569,
            "gapPct": 1.788,
            "relativeStrength5dPct": 0.165,
            "relativeStrength20dPct": 0.985,
            "avgDollarVolume10d": 2134791205,
            "maxSelectedCorrelation": 0.956
          },
          "selectionReason": "Absolute correlation with earlier selected instruments exceeds 0.80.",
          "factors": {
            "momentum": 0.094,
            "participation": -0.37,
            "volatility": -0.727,
            "gap": 1.469,
            "correlation": 0.956,
            "regimeFit": null
          }
        },
        {
          "symbol": "XLB",
          "rank": 63,
          "previousRank": 36,
          "rankChange": -27,
          "rankChangeLabel": "-27",
          "status": "WATCH",
          "quantScore": -0.136,
          "metrics": {
            "momentum5d": -0.791,
            "momentum20d": -5.377,
            "realizedVol10dAnnualized": 12.84,
            "volumeRatio": 1.646,
            "atrPct": 1.446,
            "gapPct": 0.651,
            "relativeStrength5dPct": 0.711,
            "relativeStrength20dPct": -3.261,
            "avgDollarVolume10d": 425279155,
            "maxSelectedCorrelation": 0.519
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.023,
            "participation": 0.78,
            "volatility": -0.846,
            "gap": 0.547,
            "correlation": 0.519,
            "regimeFit": null
          }
        },
        {
          "symbol": "SOXX",
          "rank": 64,
          "previousRank": 44,
          "rankChange": -20,
          "rankChangeLabel": "-20",
          "status": "WATCH",
          "quantScore": -0.14,
          "metrics": {
            "momentum5d": -5.212,
            "momentum20d": -6.344,
            "realizedVol10dAnnualized": 52.99,
            "volumeRatio": 1.13,
            "atrPct": 4.419,
            "gapPct": -0.646,
            "relativeStrength5dPct": -3.71,
            "relativeStrength20dPct": -4.228,
            "avgDollarVolume10d": 3747174145,
            "maxSelectedCorrelation": 0.42
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.954,
            "participation": -0.429,
            "volatility": 1.342,
            "gap": 0.506,
            "correlation": 0.42,
            "regimeFit": null
          }
        },
        {
          "symbol": "NVDA",
          "rank": 65,
          "previousRank": 47,
          "rankChange": -18,
          "rankChangeLabel": "-18",
          "status": "WATCH",
          "quantScore": -0.142,
          "metrics": {
            "momentum5d": -4.233,
            "momentum20d": -13.927,
            "realizedVol10dAnnualized": 68.22,
            "volumeRatio": 0.935,
            "atrPct": 4.518,
            "gapPct": -0.893,
            "relativeStrength5dPct": -2.731,
            "relativeStrength20dPct": -11.811,
            "avgDollarVolume10d": 28480822931,
            "maxSelectedCorrelation": 0.428
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -1.08,
            "participation": -0.888,
            "volatility": 1.686,
            "gap": 0.706,
            "correlation": 0.428,
            "regimeFit": null
          }
        },
        {
          "symbol": "QQQ",
          "rank": 66,
          "previousRank": 59,
          "rankChange": -7,
          "rankChangeLabel": "-7",
          "status": "WATCH",
          "quantScore": -0.145,
          "metrics": {
            "momentum5d": -2.176,
            "momentum20d": -1.118,
            "realizedVol10dAnnualized": 25.82,
            "volumeRatio": 1.292,
            "atrPct": 1.988,
            "gapPct": -0.196,
            "relativeStrength5dPct": -0.675,
            "relativeStrength20dPct": 0.998,
            "avgDollarVolume10d": 24715892346,
            "maxSelectedCorrelation": 0.485
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.083,
            "participation": -0.05,
            "volatility": -0.337,
            "gap": 0.141,
            "correlation": 0.485,
            "regimeFit": null
          }
        },
        {
          "symbol": "SMH",
          "rank": 67,
          "previousRank": 56,
          "rankChange": -11,
          "rankChangeLabel": "-11",
          "status": "WATCH",
          "quantScore": -0.158,
          "metrics": {
            "momentum5d": -4.57,
            "momentum20d": -7.726,
            "realizedVol10dAnnualized": 51.31,
            "volumeRatio": 1.172,
            "atrPct": 4.048,
            "gapPct": -0.474,
            "relativeStrength5dPct": -3.068,
            "relativeStrength20dPct": -5.61,
            "avgDollarVolume10d": 3371469945,
            "maxSelectedCorrelation": 0.418
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.879,
            "participation": -0.33,
            "volatility": 1.133,
            "gap": 0.366,
            "correlation": 0.418,
            "regimeFit": null
          }
        },
        {
          "symbol": "ARM",
          "rank": 68,
          "previousRank": 37,
          "rankChange": -31,
          "rankChangeLabel": "-31",
          "status": "WATCH",
          "quantScore": -0.163,
          "metrics": {
            "momentum5d": -8.55,
            "momentum20d": -4.413,
            "realizedVol10dAnnualized": 74.76,
            "volumeRatio": 0.946,
            "atrPct": 5.955,
            "gapPct": -1.049,
            "relativeStrength5dPct": -7.048,
            "relativeStrength20dPct": -2.297,
            "avgDollarVolume10d": 805547959,
            "maxSelectedCorrelation": 0.374
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -1.576,
            "participation": -0.861,
            "volatility": 2.492,
            "gap": 0.833,
            "correlation": 0.374,
            "regimeFit": null
          }
        },
        {
          "symbol": "GE",
          "rank": 69,
          "previousRank": 68,
          "rankChange": -1,
          "rankChangeLabel": "-1",
          "status": "WATCH",
          "quantScore": -0.171,
          "metrics": {
            "momentum5d": -4.244,
            "momentum20d": 1.172,
            "realizedVol10dAnnualized": 32.1,
            "volumeRatio": 1.294,
            "atrPct": 2.611,
            "gapPct": -1.01,
            "relativeStrength5dPct": -2.742,
            "relativeStrength20dPct": 3.288,
            "avgDollarVolume10d": 1412621112,
            "maxSelectedCorrelation": 0.521
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.42,
            "participation": -0.046,
            "volatility": 0.08,
            "gap": 0.802,
            "correlation": 0.521,
            "regimeFit": null
          }
        },
        {
          "symbol": "LRCX",
          "rank": 70,
          "previousRank": 63,
          "rankChange": -7,
          "rankChangeLabel": "-7",
          "status": "WATCH",
          "quantScore": -0.178,
          "metrics": {
            "momentum5d": -4.959,
            "momentum20d": -16.824,
            "realizedVol10dAnnualized": 59.46,
            "volumeRatio": 1.087,
            "atrPct": 5.565,
            "gapPct": -0.546,
            "relativeStrength5dPct": -3.457,
            "relativeStrength20dPct": -14.708,
            "avgDollarVolume10d": 1924849648,
            "maxSelectedCorrelation": 0.378
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -1.361,
            "participation": -0.531,
            "volatility": 2.009,
            "gap": 0.425,
            "correlation": 0.378,
            "regimeFit": null
          }
        },
        {
          "symbol": "TLT",
          "rank": 71,
          "previousRank": 82,
          "rankChange": 11,
          "rankChangeLabel": "+11",
          "status": "WATCH",
          "quantScore": -0.178,
          "metrics": {
            "momentum5d": -2.629,
            "momentum20d": -2.616,
            "realizedVol10dAnnualized": 8.69,
            "volumeRatio": 2.538,
            "atrPct": 0.752,
            "gapPct": -1.137,
            "relativeStrength5dPct": -1.127,
            "relativeStrength20dPct": -0.5,
            "avgDollarVolume10d": 2345977623,
            "maxSelectedCorrelation": 0.779
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.244,
            "participation": 2.872,
            "volatility": -1.255,
            "gap": 0.905,
            "correlation": 0.779,
            "regimeFit": null
          }
        },
        {
          "symbol": "DUK",
          "rank": 72,
          "previousRank": 72,
          "rankChange": 0,
          "rankChangeLabel": "0",
          "status": "WATCH",
          "quantScore": -0.187,
          "metrics": {
            "momentum5d": -0.4,
            "momentum20d": -2.576,
            "realizedVol10dAnnualized": 10.53,
            "volumeRatio": 1.131,
            "atrPct": 1.33,
            "gapPct": -0.367,
            "relativeStrength5dPct": 1.102,
            "relativeStrength20dPct": -0.46,
            "avgDollarVolume10d": 466877948,
            "maxSelectedCorrelation": 0.689
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.229,
            "participation": -0.426,
            "volatility": -0.946,
            "gap": 0.28,
            "correlation": 0.689,
            "regimeFit": null
          }
        },
        {
          "symbol": "PFE",
          "rank": 73,
          "previousRank": 73,
          "rankChange": 0,
          "rankChangeLabel": "0",
          "status": "WATCH",
          "quantScore": -0.188,
          "metrics": {
            "momentum5d": -0.151,
            "momentum20d": -6.579,
            "realizedVol10dAnnualized": 13.59,
            "volumeRatio": 0.976,
            "atrPct": 1.969,
            "gapPct": -0.226,
            "relativeStrength5dPct": 1.351,
            "relativeStrength20dPct": -4.463,
            "avgDollarVolume10d": 930306242,
            "maxSelectedCorrelation": 0.541
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.106,
            "participation": -0.791,
            "volatility": -0.585,
            "gap": 0.165,
            "correlation": 0.541,
            "regimeFit": null
          }
        },
        {
          "symbol": "SO",
          "rank": 74,
          "previousRank": 78,
          "rankChange": 4,
          "rankChangeLabel": "+4",
          "status": "WATCH",
          "quantScore": -0.194,
          "metrics": {
            "momentum5d": -0.856,
            "momentum20d": -1.541,
            "realizedVol10dAnnualized": 10.31,
            "volumeRatio": 1.314,
            "atrPct": 1.218,
            "gapPct": -0.247,
            "relativeStrength5dPct": 0.646,
            "relativeStrength20dPct": 0.575,
            "avgDollarVolume10d": 454005553,
            "maxSelectedCorrelation": 0.594
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.178,
            "participation": 0.001,
            "volatility": -1.004,
            "gap": 0.182,
            "correlation": 0.594,
            "regimeFit": null
          }
        },
        {
          "symbol": "BAC",
          "rank": 75,
          "previousRank": 80,
          "rankChange": 5,
          "rankChangeLabel": "+5",
          "status": "WATCH",
          "quantScore": -0.196,
          "metrics": {
            "momentum5d": -0.853,
            "momentum20d": -4.538,
            "realizedVol10dAnnualized": 18.1,
            "volumeRatio": 1.099,
            "atrPct": 1.725,
            "gapPct": -0.321,
            "relativeStrength5dPct": 0.649,
            "relativeStrength20dPct": -2.422,
            "avgDollarVolume10d": 1482082193,
            "maxSelectedCorrelation": 0.53
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.047,
            "participation": -0.503,
            "volatility": -0.612,
            "gap": 0.243,
            "correlation": 0.53,
            "regimeFit": null
          }
        },
        {
          "symbol": "NFLX",
          "rank": 76,
          "previousRank": 96,
          "rankChange": 20,
          "rankChangeLabel": "+20",
          "status": "WATCH",
          "quantScore": -0.196,
          "metrics": {
            "momentum5d": -3.722,
            "momentum20d": 2.163,
            "realizedVol10dAnnualized": 25.92,
            "volumeRatio": 0.962,
            "atrPct": 2.842,
            "gapPct": -0.321,
            "relativeStrength5dPct": -2.22,
            "relativeStrength20dPct": 4.279,
            "avgDollarVolume10d": 2384605373,
            "maxSelectedCorrelation": 0.317
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.266,
            "participation": -0.824,
            "volatility": 0.068,
            "gap": 0.243,
            "correlation": 0.317,
            "regimeFit": null
          }
        },
        {
          "symbol": "TGT",
          "rank": 77,
          "previousRank": 84,
          "rankChange": 7,
          "rankChangeLabel": "+7",
          "status": "WATCH",
          "quantScore": -0.2,
          "metrics": {
            "momentum5d": -2.145,
            "momentum20d": -8.366,
            "realizedVol10dAnnualized": 32.21,
            "volumeRatio": 0.973,
            "atrPct": 2.903,
            "gapPct": -0.789,
            "relativeStrength5dPct": -0.643,
            "relativeStrength20dPct": -6.25,
            "avgDollarVolume10d": 578895938,
            "maxSelectedCorrelation": 0.347
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.394,
            "participation": -0.798,
            "volatility": 0.22,
            "gap": 0.622,
            "correlation": 0.347,
            "regimeFit": null
          }
        },
        {
          "symbol": "ON",
          "rank": 78,
          "previousRank": 70,
          "rankChange": -8,
          "rankChangeLabel": "-8",
          "status": "WATCH",
          "quantScore": -0.202,
          "metrics": {
            "momentum5d": -5.568,
            "momentum20d": -9.611,
            "realizedVol10dAnnualized": 56.2,
            "volumeRatio": 1.084,
            "atrPct": 4.714,
            "gapPct": -0.857,
            "relativeStrength5dPct": -4.067,
            "relativeStrength20dPct": -7.494,
            "avgDollarVolume10d": 490650841,
            "maxSelectedCorrelation": 0.408
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -1.173,
            "participation": -0.538,
            "volatility": 1.544,
            "gap": 0.677,
            "correlation": 0.408,
            "regimeFit": null
          }
        },
        {
          "symbol": "BA",
          "rank": 79,
          "previousRank": 71,
          "rankChange": -8,
          "rankChangeLabel": "-8",
          "status": "WATCH",
          "quantScore": -0.203,
          "metrics": {
            "momentum5d": -1.371,
            "momentum20d": -8.406,
            "realizedVol10dAnnualized": 20.68,
            "volumeRatio": 1.306,
            "atrPct": 2.197,
            "gapPct": -0.722,
            "relativeStrength5dPct": 0.131,
            "relativeStrength20dPct": -6.29,
            "avgDollarVolume10d": 1090879396,
            "maxSelectedCorrelation": 0.593
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.232,
            "participation": -0.017,
            "volatility": -0.338,
            "gap": 0.568,
            "correlation": 0.593,
            "regimeFit": null
          }
        },
        {
          "symbol": "ADBE",
          "rank": 80,
          "previousRank": 104,
          "rankChange": 24,
          "rankChangeLabel": "+24",
          "status": "WATCH",
          "quantScore": -0.203,
          "metrics": {
            "momentum5d": -1.395,
            "momentum20d": -9.384,
            "realizedVol10dAnnualized": 19.55,
            "volumeRatio": 1.186,
            "atrPct": 2.782,
            "gapPct": -0.178,
            "relativeStrength5dPct": 0.107,
            "relativeStrength20dPct": -7.268,
            "avgDollarVolume10d": 844916951,
            "maxSelectedCorrelation": 0.757
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.28,
            "participation": -0.298,
            "volatility": -0.084,
            "gap": 0.127,
            "correlation": 0.757,
            "regimeFit": null
          }
        },
        {
          "symbol": "XLF",
          "rank": 81,
          "previousRank": 90,
          "rankChange": 9,
          "rankChangeLabel": "+9",
          "status": "WATCH",
          "quantScore": -0.208,
          "metrics": {
            "momentum5d": -1.117,
            "momentum20d": -3.413,
            "realizedVol10dAnnualized": 14.27,
            "volumeRatio": 1.529,
            "atrPct": 1.155,
            "gapPct": -0.162,
            "relativeStrength5dPct": 0.385,
            "relativeStrength20dPct": -1.297,
            "avgDollarVolume10d": 1478425748,
            "maxSelectedCorrelation": 0.624
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.041,
            "participation": 0.506,
            "volatility": -0.956,
            "gap": 0.114,
            "correlation": 0.624,
            "regimeFit": null
          }
        },
        {
          "symbol": "EEM",
          "rank": 82,
          "previousRank": 65,
          "rankChange": -17,
          "rankChangeLabel": "-17",
          "status": "WATCH",
          "quantScore": -0.21,
          "metrics": {
            "momentum5d": -0.913,
            "momentum20d": -6.62,
            "realizedVol10dAnnualized": 18.51,
            "volumeRatio": 1.184,
            "atrPct": 1.712,
            "gapPct": 0.834,
            "relativeStrength5dPct": 0.589,
            "relativeStrength20dPct": -4.504,
            "avgDollarVolume10d": 1205932325,
            "maxSelectedCorrelation": 0.551
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.057,
            "participation": -0.302,
            "volatility": -0.61,
            "gap": 0.695,
            "correlation": 0.551,
            "regimeFit": null
          }
        },
        {
          "symbol": "XLI",
          "rank": 83,
          "previousRank": 87,
          "rankChange": 4,
          "rankChangeLabel": "+4",
          "status": "WATCH",
          "quantScore": -0.222,
          "metrics": {
            "momentum5d": -1.886,
            "momentum20d": -2.723,
            "realizedVol10dAnnualized": 16.61,
            "volumeRatio": 1.546,
            "atrPct": 1.364,
            "gapPct": -0.441,
            "relativeStrength5dPct": -0.385,
            "relativeStrength20dPct": -0.607,
            "avgDollarVolume10d": 998330422,
            "maxSelectedCorrelation": 0.545
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.092,
            "participation": 0.546,
            "volatility": -0.811,
            "gap": 0.34,
            "correlation": 0.545,
            "regimeFit": null
          }
        },
        {
          "symbol": "XLP",
          "rank": 84,
          "previousRank": 76,
          "rankChange": -8,
          "rankChangeLabel": "-8",
          "status": "WATCH",
          "quantScore": -0.231,
          "metrics": {
            "momentum5d": -0.554,
            "momentum20d": -2.916,
            "realizedVol10dAnnualized": 15.36,
            "volumeRatio": 0.981,
            "atrPct": 1.32,
            "gapPct": -0.114,
            "relativeStrength5dPct": 0.947,
            "relativeStrength20dPct": -0.8,
            "avgDollarVolume10d": 929995344,
            "maxSelectedCorrelation": 0.411
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.181,
            "participation": -0.778,
            "volatility": -0.857,
            "gap": 0.074,
            "correlation": 0.411,
            "regimeFit": null
          }
        },
        {
          "symbol": "NEE",
          "rank": 85,
          "previousRank": 94,
          "rankChange": 9,
          "rankChangeLabel": "+9",
          "status": "WATCH",
          "quantScore": -0.235,
          "metrics": {
            "momentum5d": -1.532,
            "momentum20d": -4.059,
            "realizedVol10dAnnualized": 13.41,
            "volumeRatio": 1.516,
            "atrPct": 1.48,
            "gapPct": -0.132,
            "relativeStrength5dPct": -0.031,
            "relativeStrength20dPct": -1.943,
            "avgDollarVolume10d": 608026545,
            "maxSelectedCorrelation": 0.597
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.076,
            "participation": 0.476,
            "volatility": -0.819,
            "gap": 0.089,
            "correlation": 0.597,
            "regimeFit": null
          }
        },
        {
          "symbol": "WMT",
          "rank": 86,
          "previousRank": 77,
          "rankChange": -9,
          "rankChangeLabel": "-9",
          "status": "WATCH",
          "quantScore": -0.245,
          "metrics": {
            "momentum5d": -0.113,
            "momentum20d": -3.251,
            "realizedVol10dAnnualized": 11.17,
            "volumeRatio": 0.692,
            "atrPct": 1.547,
            "gapPct": 0.162,
            "relativeStrength5dPct": 1.388,
            "relativeStrength20dPct": -1.135,
            "avgDollarVolume10d": 2748128800,
            "maxSelectedCorrelation": 0.542
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.26,
            "participation": -1.457,
            "volatility": -0.831,
            "gap": 0.15,
            "correlation": 0.542,
            "regimeFit": null
          }
        },
        {
          "symbol": "GOOGL",
          "rank": 87,
          "previousRank": 101,
          "rankChange": 14,
          "rankChangeLabel": "+14",
          "status": "WATCH",
          "quantScore": -0.252,
          "metrics": {
            "momentum5d": -2.823,
            "momentum20d": -6.244,
            "realizedVol10dAnnualized": 31.24,
            "volumeRatio": 1.103,
            "atrPct": 2.619,
            "gapPct": -0.55,
            "relativeStrength5dPct": -1.321,
            "relativeStrength20dPct": -4.128,
            "avgDollarVolume10d": 7633245938,
            "maxSelectedCorrelation": 0.59
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.445,
            "participation": -0.493,
            "volatility": 0.067,
            "gap": 0.428,
            "correlation": 0.59,
            "regimeFit": null
          }
        },
        {
          "symbol": "DIA",
          "rank": 88,
          "previousRank": 81,
          "rankChange": -7,
          "rankChangeLabel": "-7",
          "status": "WATCH",
          "quantScore": -0.253,
          "metrics": {
            "momentum5d": -1.182,
            "momentum20d": -2.926,
            "realizedVol10dAnnualized": 14.5,
            "volumeRatio": 1.292,
            "atrPct": 1.144,
            "gapPct": -0.333,
            "relativeStrength5dPct": 0.32,
            "relativeStrength20dPct": -0.81,
            "avgDollarVolume10d": 1128504339,
            "maxSelectedCorrelation": 0.522
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.048,
            "participation": -0.05,
            "volatility": -0.957,
            "gap": 0.252,
            "correlation": 0.522,
            "regimeFit": null
          }
        },
        {
          "symbol": "IWM",
          "rank": 89,
          "previousRank": 106,
          "rankChange": 17,
          "rankChangeLabel": "+17",
          "status": "WATCH",
          "quantScore": -0.254,
          "metrics": {
            "momentum5d": -2.56,
            "momentum20d": -5.655,
            "realizedVol10dAnnualized": 16.74,
            "volumeRatio": 2.023,
            "atrPct": 1.443,
            "gapPct": -0.286,
            "relativeStrength5dPct": -1.058,
            "relativeStrength20dPct": -3.539,
            "avgDollarVolume10d": 5317057154,
            "maxSelectedCorrelation": 0.473
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.363,
            "participation": 1.666,
            "volatility": -0.772,
            "gap": 0.214,
            "correlation": 0.473,
            "regimeFit": null
          }
        },
        {
          "symbol": "AXP",
          "rank": 90,
          "previousRank": 89,
          "rankChange": -1,
          "rankChangeLabel": "-1",
          "status": "WATCH",
          "quantScore": -0.256,
          "metrics": {
            "momentum5d": -1.24,
            "momentum20d": -4.998,
            "realizedVol10dAnnualized": 20.56,
            "volumeRatio": 0.905,
            "atrPct": 1.883,
            "gapPct": -0.425,
            "relativeStrength5dPct": 0.262,
            "relativeStrength20dPct": -2.882,
            "avgDollarVolume10d": 825479108,
            "maxSelectedCorrelation": 0.667
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.055,
            "participation": -0.958,
            "volatility": -0.489,
            "gap": 0.327,
            "correlation": 0.667,
            "regimeFit": null
          }
        },
        {
          "symbol": "AAPL",
          "rank": 91,
          "previousRank": 91,
          "rankChange": 0,
          "rankChangeLabel": "0",
          "status": "WATCH",
          "quantScore": -0.257,
          "metrics": {
            "momentum5d": -1.489,
            "momentum20d": -3.947,
            "realizedVol10dAnnualized": 16.93,
            "volumeRatio": 1.207,
            "atrPct": 1.667,
            "gapPct": -0.012,
            "relativeStrength5dPct": 0.012,
            "relativeStrength20dPct": -1.83,
            "avgDollarVolume10d": 14018658383,
            "maxSelectedCorrelation": 0.608
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.062,
            "participation": -0.248,
            "volatility": -0.662,
            "gap": 0.009,
            "correlation": 0.608,
            "regimeFit": null
          }
        },
        {
          "symbol": "XLY",
          "rank": 92,
          "previousRank": 103,
          "rankChange": 11,
          "rankChangeLabel": "+11",
          "status": "WATCH",
          "quantScore": -0.279,
          "metrics": {
            "momentum5d": -1.318,
            "momentum20d": -3.772,
            "realizedVol10dAnnualized": 14.13,
            "volumeRatio": 1.185,
            "atrPct": 1.406,
            "gapPct": -0.331,
            "relativeStrength5dPct": 0.184,
            "relativeStrength20dPct": -1.656,
            "avgDollarVolume10d": 640651335,
            "maxSelectedCorrelation": 0.628
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.018,
            "participation": -0.301,
            "volatility": -0.84,
            "gap": 0.251,
            "correlation": 0.628,
            "regimeFit": null
          }
        },
        {
          "symbol": "HOOD",
          "rank": 93,
          "previousRank": 66,
          "rankChange": -27,
          "rankChangeLabel": "-27",
          "status": "WATCH",
          "quantScore": -0.281,
          "metrics": {
            "momentum5d": -7.656,
            "momentum20d": -5.242,
            "realizedVol10dAnnualized": 66.26,
            "volumeRatio": 1.025,
            "atrPct": 4.632,
            "gapPct": 1.437,
            "relativeStrength5dPct": -6.154,
            "relativeStrength20dPct": -3.126,
            "avgDollarVolume10d": 1067651151,
            "maxSelectedCorrelation": 0.701
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -1.423,
            "participation": -0.676,
            "volatility": 1.702,
            "gap": 1.185,
            "correlation": 0.701,
            "regimeFit": null
          }
        },
        {
          "symbol": "GS",
          "rank": 94,
          "previousRank": 99,
          "rankChange": 5,
          "rankChangeLabel": "+5",
          "status": "WATCH",
          "quantScore": -0.284,
          "metrics": {
            "momentum5d": -2.279,
            "momentum20d": -6.125,
            "realizedVol10dAnnualized": 17.9,
            "volumeRatio": 1.419,
            "atrPct": 1.92,
            "gapPct": -0.676,
            "relativeStrength5dPct": -0.777,
            "relativeStrength20dPct": -4.008,
            "avgDollarVolume10d": 1204799372,
            "maxSelectedCorrelation": 0.475
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.324,
            "participation": 0.248,
            "volatility": -0.524,
            "gap": 0.531,
            "correlation": 0.475,
            "regimeFit": null
          }
        },
        {
          "symbol": "KRE",
          "rank": 95,
          "previousRank": 109,
          "rankChange": 14,
          "rankChangeLabel": "+14",
          "status": "WATCH",
          "quantScore": -0.285,
          "metrics": {
            "momentum5d": -1.885,
            "momentum20d": -13.108,
            "realizedVol10dAnnualized": 13.29,
            "volumeRatio": 2.304,
            "atrPct": 1.63,
            "gapPct": -0.25,
            "relativeStrength5dPct": -0.383,
            "relativeStrength20dPct": -10.992,
            "avgDollarVolume10d": 933081527,
            "maxSelectedCorrelation": 0.629
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.548,
            "participation": 2.324,
            "volatility": -0.751,
            "gap": 0.184,
            "correlation": 0.629,
            "regimeFit": null
          }
        },
        {
          "symbol": "XLRE",
          "rank": 96,
          "previousRank": 75,
          "rankChange": -21,
          "rankChangeLabel": "-21",
          "status": "WATCH",
          "quantScore": -0.287,
          "metrics": {
            "momentum5d": -2.106,
            "momentum20d": 0.321,
            "realizedVol10dAnnualized": 14.52,
            "volumeRatio": 1.169,
            "atrPct": 1.276,
            "gapPct": -0.452,
            "relativeStrength5dPct": -0.604,
            "relativeStrength20dPct": 2.438,
            "avgDollarVolume10d": 252842086,
            "maxSelectedCorrelation": 0.584
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.005,
            "participation": -0.338,
            "volatility": -0.894,
            "gap": 0.348,
            "correlation": 0.584,
            "regimeFit": null
          }
        },
        {
          "symbol": "WFC",
          "rank": 97,
          "previousRank": 102,
          "rankChange": 5,
          "rankChangeLabel": "+5",
          "status": "WATCH",
          "quantScore": -0.291,
          "metrics": {
            "momentum5d": -1.7,
            "momentum20d": -4.209,
            "realizedVol10dAnnualized": 21.44,
            "volumeRatio": 0.994,
            "atrPct": 1.741,
            "gapPct": -0.28,
            "relativeStrength5dPct": -0.198,
            "relativeStrength20dPct": -2.093,
            "avgDollarVolume10d": 966481125,
            "maxSelectedCorrelation": 0.561
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.118,
            "participation": -0.748,
            "volatility": -0.539,
            "gap": 0.209,
            "correlation": 0.561,
            "regimeFit": null
          }
        },
        {
          "symbol": "CAT",
          "rank": 98,
          "previousRank": 83,
          "rankChange": -15,
          "rankChangeLabel": "-15",
          "status": "WATCH",
          "quantScore": -0.297,
          "metrics": {
            "momentum5d": -3.182,
            "momentum20d": -3.775,
            "realizedVol10dAnnualized": 28.87,
            "volumeRatio": 1.079,
            "atrPct": 2.443,
            "gapPct": -0.108,
            "relativeStrength5dPct": -1.68,
            "relativeStrength20dPct": -1.658,
            "avgDollarVolume10d": 1355149937,
            "maxSelectedCorrelation": 0.362
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.412,
            "participation": -0.55,
            "volatility": -0.062,
            "gap": 0.07,
            "correlation": 0.362,
            "regimeFit": null
          }
        },
        {
          "symbol": "XLU",
          "rank": 99,
          "previousRank": 92,
          "rankChange": -7,
          "rankChangeLabel": "-7",
          "status": "WATCH",
          "quantScore": -0.302,
          "metrics": {
            "momentum5d": -1.684,
            "momentum20d": -2.894,
            "realizedVol10dAnnualized": 13.67,
            "volumeRatio": 1.269,
            "atrPct": 1.331,
            "gapPct": -0.14,
            "relativeStrength5dPct": -0.182,
            "relativeStrength20dPct": -0.777,
            "avgDollarVolume10d": 609512014,
            "maxSelectedCorrelation": 0.646
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.057,
            "participation": -0.104,
            "volatility": -0.884,
            "gap": 0.095,
            "correlation": 0.646,
            "regimeFit": null
          }
        },
        {
          "symbol": "AMAT",
          "rank": 100,
          "previousRank": 86,
          "rankChange": -14,
          "rankChangeLabel": "-14",
          "status": "WATCH",
          "quantScore": -0.303,
          "metrics": {
            "momentum5d": -5.256,
            "momentum20d": -17.166,
            "realizedVol10dAnnualized": 52.34,
            "volumeRatio": 1.131,
            "atrPct": 5.283,
            "gapPct": -0.268,
            "relativeStrength5dPct": -3.754,
            "relativeStrength20dPct": -15.05,
            "avgDollarVolume10d": 1926724310,
            "maxSelectedCorrelation": 0.369
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -1.439,
            "participation": -0.427,
            "volatility": 1.737,
            "gap": 0.199,
            "correlation": 0.369,
            "regimeFit": null
          }
        },
        {
          "symbol": "JPM",
          "rank": 101,
          "previousRank": 98,
          "rankChange": -3,
          "rankChangeLabel": "-3",
          "status": "WATCH",
          "quantScore": -0.307,
          "metrics": {
            "momentum5d": -1.197,
            "momentum20d": -5.807,
            "realizedVol10dAnnualized": 17.2,
            "volumeRatio": 1.062,
            "atrPct": 1.571,
            "gapPct": -0.208,
            "relativeStrength5dPct": 0.304,
            "relativeStrength20dPct": -3.69,
            "avgDollarVolume10d": 2271192807,
            "maxSelectedCorrelation": 0.604
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.082,
            "participation": -0.59,
            "volatility": -0.702,
            "gap": 0.15,
            "correlation": 0.604,
            "regimeFit": null
          }
        },
        {
          "symbol": "MS",
          "rank": 102,
          "previousRank": 108,
          "rankChange": 6,
          "rankChangeLabel": "+6",
          "status": "WATCH",
          "quantScore": -0.308,
          "metrics": {
            "momentum5d": -2.534,
            "momentum20d": -6.492,
            "realizedVol10dAnnualized": 22.27,
            "volumeRatio": 1.501,
            "atrPct": 1.837,
            "gapPct": -0.225,
            "relativeStrength5dPct": -1.032,
            "relativeStrength20dPct": -4.376,
            "avgDollarVolume10d": 856828011,
            "maxSelectedCorrelation": 0.637
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.394,
            "participation": 0.44,
            "volatility": -0.478,
            "gap": 0.165,
            "correlation": 0.637,
            "regimeFit": null
          }
        },
        {
          "symbol": "PYPL",
          "rank": 103,
          "previousRank": 93,
          "rankChange": -10,
          "rankChangeLabel": "-10",
          "status": "WATCH",
          "quantScore": -0.31,
          "metrics": {
            "momentum5d": -3.438,
            "momentum20d": -8.652,
            "realizedVol10dAnnualized": 20.81,
            "volumeRatio": 1.92,
            "atrPct": 2.228,
            "gapPct": -0.484,
            "relativeStrength5dPct": -1.937,
            "relativeStrength20dPct": -6.536,
            "avgDollarVolume10d": 425806415,
            "maxSelectedCorrelation": 0.56
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.681,
            "participation": 1.422,
            "volatility": -0.322,
            "gap": 0.374,
            "correlation": 0.56,
            "regimeFit": null
          }
        },
        {
          "symbol": "RSP",
          "rank": 104,
          "previousRank": 95,
          "rankChange": -9,
          "rankChangeLabel": "-9",
          "status": "WATCH",
          "quantScore": -0.316,
          "metrics": {
            "momentum5d": -1.268,
            "momentum20d": -2.411,
            "realizedVol10dAnnualized": 13.2,
            "volumeRatio": 1.051,
            "atrPct": 1.167,
            "gapPct": -0.209,
            "relativeStrength5dPct": 0.234,
            "relativeStrength20dPct": -0.295,
            "avgDollarVolume10d": 1566773591,
            "maxSelectedCorrelation": 0.488
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.053,
            "participation": -0.614,
            "volatility": -0.971,
            "gap": 0.151,
            "correlation": 0.488,
            "regimeFit": null
          }
        },
        {
          "symbol": "ABNB",
          "rank": 105,
          "previousRank": 107,
          "rankChange": 2,
          "rankChangeLabel": "+2",
          "status": "WATCH",
          "quantScore": -0.32,
          "metrics": {
            "momentum5d": -2.996,
            "momentum20d": -3.49,
            "realizedVol10dAnnualized": 13.22,
            "volumeRatio": 1.146,
            "atrPct": 2.414,
            "gapPct": -0.798,
            "relativeStrength5dPct": -1.494,
            "relativeStrength20dPct": -1.374,
            "avgDollarVolume10d": 563002615,
            "maxSelectedCorrelation": 0.795
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.36,
            "participation": -0.393,
            "volatility": -0.381,
            "gap": 0.63,
            "correlation": 0.795,
            "regimeFit": null
          }
        },
        {
          "symbol": "LQD",
          "rank": 106,
          "previousRank": 88,
          "rankChange": -18,
          "rankChangeLabel": "-18",
          "status": "WATCH",
          "quantScore": -0.329,
          "metrics": {
            "momentum5d": -1.417,
            "momentum20d": -1.245,
            "realizedVol10dAnnualized": 4.87,
            "volumeRatio": 1.55,
            "atrPct": 0.396,
            "gapPct": -0.643,
            "relativeStrength5dPct": 0.085,
            "relativeStrength20dPct": 0.872,
            "avgDollarVolume10d": 2139457269,
            "maxSelectedCorrelation": 0.562
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": 0.072,
            "participation": 0.555,
            "volatility": -1.498,
            "gap": 0.504,
            "correlation": 0.562,
            "regimeFit": null
          }
        },
        {
          "symbol": "C",
          "rank": 107,
          "previousRank": 97,
          "rankChange": -10,
          "rankChangeLabel": "-10",
          "status": "WATCH",
          "quantScore": -0.367,
          "metrics": {
            "momentum5d": -1.597,
            "momentum20d": -7.885,
            "realizedVol10dAnnualized": 17.85,
            "volumeRatio": 1.135,
            "atrPct": 1.714,
            "gapPct": -0.09,
            "relativeStrength5dPct": -0.095,
            "relativeStrength20dPct": -5.769,
            "avgDollarVolume10d": 948313691,
            "maxSelectedCorrelation": 0.543
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.257,
            "participation": -0.417,
            "volatility": -0.622,
            "gap": 0.055,
            "correlation": 0.543,
            "regimeFit": null
          }
        },
        {
          "symbol": "DE",
          "rank": 108,
          "previousRank": 110,
          "rankChange": 2,
          "rankChangeLabel": "+2",
          "status": "WATCH",
          "quantScore": -0.402,
          "metrics": {
            "momentum5d": -3.537,
            "momentum20d": -5.761,
            "realizedVol10dAnnualized": 17.84,
            "volumeRatio": 1.481,
            "atrPct": 2.03,
            "gapPct": -0.429,
            "relativeStrength5dPct": -2.035,
            "relativeStrength20dPct": -3.645,
            "avgDollarVolume10d": 471492978,
            "maxSelectedCorrelation": 0.469
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.575,
            "participation": 0.395,
            "volatility": -0.473,
            "gap": 0.33,
            "correlation": 0.469,
            "regimeFit": null
          }
        },
        {
          "symbol": "SCHW",
          "rank": 109,
          "previousRank": 105,
          "rankChange": -4,
          "rankChangeLabel": "-4",
          "status": "WATCH",
          "quantScore": -0.402,
          "metrics": {
            "momentum5d": -3.231,
            "momentum20d": -1.337,
            "realizedVol10dAnnualized": 19.03,
            "volumeRatio": 1.102,
            "atrPct": 1.707,
            "gapPct": -0.064,
            "relativeStrength5dPct": -1.729,
            "relativeStrength20dPct": 0.779,
            "avgDollarVolume10d": 680838210,
            "maxSelectedCorrelation": 0.614
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.315,
            "participation": -0.495,
            "volatility": -0.602,
            "gap": 0.034,
            "correlation": 0.614,
            "regimeFit": null
          }
        },
        {
          "symbol": "LOW",
          "rank": 110,
          "previousRank": 111,
          "rankChange": 1,
          "rankChangeLabel": "+1",
          "status": "WATCH",
          "quantScore": -0.474,
          "metrics": {
            "momentum5d": -2.489,
            "momentum20d": -10.135,
            "realizedVol10dAnnualized": 15.44,
            "volumeRatio": 1.135,
            "atrPct": 1.993,
            "gapPct": -0.728,
            "relativeStrength5dPct": -0.987,
            "relativeStrength20dPct": -8.019,
            "avgDollarVolume10d": 476846912,
            "maxSelectedCorrelation": 0.393
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.545,
            "participation": -0.419,
            "volatility": -0.537,
            "gap": 0.573,
            "correlation": 0.393,
            "regimeFit": null
          }
        },
        {
          "symbol": "CRM",
          "rank": 111,
          "previousRank": 112,
          "rankChange": 1,
          "rankChangeLabel": "+1",
          "status": "WATCH",
          "quantScore": -0.487,
          "metrics": {
            "momentum5d": -0.826,
            "momentum20d": -21.574,
            "realizedVol10dAnnualized": 18.6,
            "volumeRatio": 0.908,
            "atrPct": 2.895,
            "gapPct": -0.163,
            "relativeStrength5dPct": 0.676,
            "relativeStrength20dPct": -19.458,
            "avgDollarVolume10d": 1259929821,
            "maxSelectedCorrelation": 0.71
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.695,
            "participation": -0.951,
            "volatility": -0.049,
            "gap": 0.115,
            "correlation": 0.71,
            "regimeFit": null
          }
        },
        {
          "symbol": "MU",
          "rank": 112,
          "previousRank": 100,
          "rankChange": -12,
          "rankChangeLabel": "-12",
          "status": "WATCH",
          "quantScore": -0.528,
          "metrics": {
            "momentum5d": -11.802,
            "momentum20d": -7.046,
            "realizedVol10dAnnualized": 53.65,
            "volumeRatio": 1.134,
            "atrPct": 6.852,
            "gapPct": -1.797,
            "relativeStrength5dPct": -10.301,
            "relativeStrength20dPct": -4.93,
            "avgDollarVolume10d": 22182321144,
            "maxSelectedCorrelation": 0.527
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -2.38,
            "participation": -0.42,
            "volatility": 2.504,
            "gap": 1.441,
            "correlation": 0.527,
            "regimeFit": null
          }
        },
        {
          "symbol": "HD",
          "rank": 113,
          "previousRank": 113,
          "rankChange": 0,
          "rankChangeLabel": "0",
          "status": "WATCH",
          "quantScore": -0.543,
          "metrics": {
            "momentum5d": -3.485,
            "momentum20d": -9.97,
            "realizedVol10dAnnualized": 14.39,
            "volumeRatio": 1.476,
            "atrPct": 1.761,
            "gapPct": -0.767,
            "relativeStrength5dPct": -1.983,
            "relativeStrength20dPct": -7.853,
            "avgDollarVolume10d": 1063742360,
            "maxSelectedCorrelation": 0.485
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -0.748,
            "participation": 0.382,
            "volatility": -0.667,
            "gap": 0.605,
            "correlation": 0.485,
            "regimeFit": null
          }
        },
        {
          "symbol": "UBER",
          "rank": 114,
          "previousRank": 114,
          "rankChange": 0,
          "rankChangeLabel": "0",
          "status": "WATCH",
          "quantScore": -0.623,
          "metrics": {
            "momentum5d": -4.655,
            "momentum20d": -11.507,
            "realizedVol10dAnnualized": 22.16,
            "volumeRatio": 1.228,
            "atrPct": 2.581,
            "gapPct": -0.515,
            "relativeStrength5dPct": -3.154,
            "relativeStrength20dPct": -9.391,
            "avgDollarVolume10d": 1146316735,
            "maxSelectedCorrelation": 0.511
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -1.063,
            "participation": -0.199,
            "volatility": -0.128,
            "gap": 0.4,
            "correlation": 0.511,
            "regimeFit": null
          }
        },
        {
          "symbol": "UNG",
          "rank": 115,
          "previousRank": 115,
          "rankChange": 0,
          "rankChangeLabel": "0",
          "status": "WATCH",
          "quantScore": -1.231,
          "metrics": {
            "momentum5d": -15.362,
            "momentum20d": -11.156,
            "realizedVol10dAnnualized": 59.03,
            "volumeRatio": 1.028,
            "atrPct": 4.705,
            "gapPct": -4.449,
            "relativeStrength5dPct": -13.86,
            "relativeStrength20dPct": -9.04,
            "avgDollarVolume10d": 170922058,
            "maxSelectedCorrelation": 0.342
          },
          "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
          "factors": {
            "momentum": -3.313,
            "participation": -0.67,
            "volatility": 1.595,
            "gap": 3.593,
            "correlation": 0.342,
            "regimeFit": null
          }
        },
        {
          "symbol": "LCID",
          "rank": null,
          "previousRank": null,
          "rankChange": null,
          "rankChangeLabel": "—",
          "status": "REJECT",
          "quantScore": null,
          "metrics": {
            "momentum5d": -1.399,
            "momentum20d": -0.353,
            "realizedVol10dAnnualized": 66.27,
            "volumeRatio": 0.86,
            "atrPct": 8.354,
            "gapPct": -0.743,
            "relativeStrength5dPct": 0.103,
            "relativeStrength20dPct": 1.763,
            "avgDollarVolume10d": 30981506,
            "maxSelectedCorrelation": null
          },
          "selectionReason": "10-day average dollar volume below $50m.",
          "factors": null
        },
        {
          "symbol": "EWG",
          "rank": null,
          "previousRank": null,
          "rankChange": null,
          "rankChangeLabel": "—",
          "status": "REJECT",
          "quantScore": null,
          "metrics": {
            "momentum5d": -1.229,
            "momentum20d": -0.569,
            "realizedVol10dAnnualized": 14.79,
            "volumeRatio": 2.492,
            "atrPct": 1.127,
            "gapPct": -0.098,
            "relativeStrength5dPct": 0.273,
            "relativeStrength20dPct": 1.547,
            "avgDollarVolume10d": 35991751,
            "maxSelectedCorrelation": null
          },
          "selectionReason": "10-day average dollar volume below $50m.",
          "factors": null
        },
        {
          "symbol": "EWQ",
          "rank": null,
          "previousRank": null,
          "rankChange": null,
          "rankChangeLabel": "—",
          "status": "REJECT",
          "quantScore": null,
          "metrics": {
            "momentum5d": -1.255,
            "momentum20d": -1.674,
            "realizedVol10dAnnualized": 13.49,
            "volumeRatio": 1.41,
            "atrPct": 1.093,
            "gapPct": -0.191,
            "relativeStrength5dPct": 0.247,
            "relativeStrength20dPct": 0.442,
            "avgDollarVolume10d": 9538660,
            "maxSelectedCorrelation": null
          },
          "selectionReason": "10-day average dollar volume below $50m.",
          "factors": null
        },
        {
          "symbol": "EWU",
          "rank": null,
          "previousRank": null,
          "rankChange": null,
          "rankChangeLabel": "—",
          "status": "REJECT",
          "quantScore": null,
          "metrics": {
            "momentum5d": -0.455,
            "momentum20d": -1.839,
            "realizedVol10dAnnualized": 10.65,
            "volumeRatio": 0.732,
            "atrPct": 1.124,
            "gapPct": 0.349,
            "relativeStrength5dPct": 1.046,
            "relativeStrength20dPct": 0.277,
            "avgDollarVolume10d": 44718076,
            "maxSelectedCorrelation": null
          },
          "selectionReason": "10-day average dollar volume below $50m.",
          "factors": null
        }
      ]
    },
    "agentTeam": {
      "schemaVersion": 1,
      "mode": "MULTI_CALL_ROLE_PIPELINE",
      "processedAt": "2026-10-06T17:55:43.011Z",
      "evidenceHash": "f2ba97479c6a35f16423fcbe29cd190dde51f3070a5c5e078db294c9cc61d027",
      "reports": {
        "scout": {
          "role": "SCOUT",
          "mode": "DETERMINISTIC_EXISTING_UNIVERSE_SELECTOR",
          "selectedAt": "2026-10-06T12:15:49.745Z",
          "universeSize": 116,
          "symbols": [
            "ON",
            "MSTR",
            "HPE",
            "SHOP"
          ],
          "candidates": [
            {
              "symbol": "ON",
              "rank": 1,
              "previousRank": 2,
              "rankChange": 1,
              "rankChangeLabel": "+1",
              "status": "SELECTED",
              "quantScore": 1.939,
              "metrics": {
                "momentum5d": 13.589,
                "momentum20d": 16.673,
                "realizedVol10dAnnualized": 40.73,
                "volumeRatio": 0.936,
                "atrPct": 4.235,
                "gapPct": 0.247,
                "relativeStrength5dPct": 12.385,
                "relativeStrength20dPct": 16.459,
                "avgDollarVolume10d": 984874668,
                "maxSelectedCorrelation": 0
              },
              "selectionReason": "Top-ranked eligible candidate passing the correlation gate.",
              "factors": {
                "momentum": 2.703,
                "participation": 0.322,
                "volatility": 1.36,
                "gap": 0.255,
                "correlation": 0,
                "regimeFit": null
              },
              "setup": "Daily quant momentum / volatility breakout",
              "entryRule": {
                "operator": "ABOVE",
                "level": 87.14,
                "timeframeMinutes": 5,
                "requiredCloses": 1,
                "requireParticipation": true
              },
              "invalidationRule": {
                "operator": "BELOW",
                "level": 84.72,
                "timeframeMinutes": 5,
                "requiredCloses": 1
              },
              "expiresAt": "2026-10-09T12:15:49.745Z",
              "trigger": "Break above $87.14 with sustained participation.",
              "invalidation": "Loss of $84.72 or failed breakout/reversal of the ranked momentum signal.",
              "expectedHorizon": "1-3 trading days",
              "reason": "Quant score 1.94: 5d momentum 13.6%, 20d 16.7%, annualized 10d realized vol 41%, volume 0.94x, max selected correlation 0.00.",
              "createdAt": "2026-10-06T12:15:49.745Z",
              "lastReviewedAt": "2026-10-06T12:15:49.745Z",
              "setupId": "ON-20261006-daily-quant"
            },
            {
              "symbol": "SHOP",
              "rank": 3,
              "previousRank": 12,
              "rankChange": 9,
              "rankChangeLabel": "+9",
              "status": "SELECTED",
              "quantScore": 1.902,
              "metrics": {
                "momentum5d": 11.18,
                "momentum20d": 9.755,
                "realizedVol10dAnnualized": 48.69,
                "volumeRatio": 1.296,
                "atrPct": 4.395,
                "gapPct": 1.103,
                "relativeStrength5dPct": 9.976,
                "relativeStrength20dPct": 9.54,
                "avgDollarVolume10d": 1685843027,
                "maxSelectedCorrelation": 0.114
              },
              "selectionReason": "Top-ranked eligible candidate passing the correlation gate.",
              "factors": {
                "momentum": 2.068,
                "participation": 1.894,
                "volatility": 1.673,
                "gap": 1.454,
                "correlation": 0.114,
                "regimeFit": null
              },
              "setup": "Daily quant momentum / volatility breakout",
              "entryRule": {
                "operator": "ABOVE",
                "level": 162.81,
                "timeframeMinutes": 5,
                "requiredCloses": 1,
                "requireParticipation": true
              },
              "invalidationRule": {
                "operator": "BELOW",
                "level": 157.41,
                "timeframeMinutes": 5,
                "requiredCloses": 1
              },
              "expiresAt": "2026-10-09T12:15:49.745Z",
              "trigger": "Break above $162.81 with sustained participation.",
              "invalidation": "Loss of $157.41 or failed breakout/reversal of the ranked momentum signal.",
              "expectedHorizon": "1-3 trading days",
              "reason": "Quant score 1.90: 5d momentum 11.2%, 20d 9.8%, annualized 10d realized vol 49%, volume 1.30x, max selected correlation 0.11.",
              "createdAt": "2026-10-06T12:15:49.745Z",
              "lastReviewedAt": "2026-10-06T12:15:49.745Z",
              "setupId": "SHOP-20261006-daily-quant"
            },
            {
              "symbol": "HPE",
              "rank": 4,
              "previousRank": 1,
              "rankChange": -3,
              "rankChangeLabel": "-3",
              "status": "SELECTED",
              "quantScore": 1.821,
              "metrics": {
                "momentum5d": 9.149,
                "momentum20d": 25.569,
                "realizedVol10dAnnualized": 43.53,
                "volumeRatio": 0.745,
                "atrPct": 5.257,
                "gapPct": -0.591,
                "relativeStrength5dPct": 7.945,
                "relativeStrength20dPct": 25.355,
                "avgDollarVolume10d": 1300024690,
                "maxSelectedCorrelation": 0.343
              },
              "selectionReason": "Top-ranked eligible candidate passing the correlation gate.",
              "factors": {
                "momentum": 2.239,
                "participation": -0.516,
                "volatility": 1.984,
                "gap": 0.921,
                "correlation": 0.343,
                "regimeFit": null
              },
              "setup": "Daily quant momentum / volatility breakout",
              "entryRule": {
                "operator": "ABOVE",
                "level": 69.39,
                "timeframeMinutes": 5,
                "requiredCloses": 1,
                "requireParticipation": true
              },
              "invalidationRule": {
                "operator": "BELOW",
                "level": 67.33,
                "timeframeMinutes": 5,
                "requiredCloses": 1
              },
              "expiresAt": "2026-10-09T12:15:49.745Z",
              "trigger": "Break above $69.39 with sustained participation.",
              "invalidation": "Loss of $67.33 or failed breakout/reversal of the ranked momentum signal.",
              "expectedHorizon": "1-3 trading days",
              "reason": "Quant score 1.82: 5d momentum 9.1%, 20d 25.6%, annualized 10d realized vol 44%, volume 0.74x, max selected correlation 0.34.",
              "createdAt": "2026-10-06T12:15:49.745Z",
              "lastReviewedAt": "2026-10-06T12:15:49.745Z",
              "setupId": "HPE-20261006-daily-quant"
            },
            {
              "symbol": "MSTR",
              "rank": 7,
              "previousRank": 5,
              "rankChange": -2,
              "rankChangeLabel": "-2",
              "status": "WATCH",
              "quantScore": 1.432,
              "metrics": {
                "momentum5d": 4.639,
                "momentum20d": 13.541,
                "realizedVol10dAnnualized": 34.96,
                "volumeRatio": 0.934,
                "atrPct": 5.782,
                "gapPct": 2.919,
                "relativeStrength5dPct": 3.435,
                "relativeStrength20dPct": 13.326,
                "avgDollarVolume10d": 3219784257,
                "maxSelectedCorrelation": 0.368
              },
              "selectionReason": "Passed liquidity and correlation gates; below the 5 selection slots.",
              "factors": {
                "momentum": 1.082,
                "participation": 0.313,
                "volatility": 2.019,
                "gap": 3.999,
                "correlation": 0.368,
                "regimeFit": null
              }
            }
          ],
          "setups": [
            {
              "symbol": "SHOP",
              "setup": "Daily quant momentum / volatility breakout",
              "entryRule": {
                "operator": "ABOVE",
                "level": 162.81,
                "timeframeMinutes": 5,
                "requiredCloses": 1,
                "requireParticipation": true
              },
              "invalidationRule": {
                "operator": "BELOW",
                "level": 157.41,
                "timeframeMinutes": 5,
                "requiredCloses": 1
              },
              "expiresAt": "2026-10-09T12:15:49.745Z",
              "trigger": "Break above $162.81 with sustained participation.",
              "invalidation": "Loss of $157.41 or failed breakout/reversal of the ranked momentum signal.",
              "expectedHorizon": "1-3 trading days",
              "reason": "Quant score 1.90: 5d momentum 11.2%, 20d 9.8%, annualized 10d realized vol 49%, volume 1.30x, max selected correlation 0.11.",
              "quantScore": 1.902,
              "metrics": {
                "momentum5d": 11.18,
                "momentum20d": 9.755,
                "realizedVol10dAnnualized": 48.69,
                "volumeRatio": 1.296,
                "atrPct": 4.395,
                "gapPct": 1.103,
                "relativeStrength5dPct": 9.976,
                "relativeStrength20dPct": 9.54,
                "avgDollarVolume10d": 1685843027,
                "maxSelectedCorrelation": 0.114
              },
              "createdAt": "2026-10-06T12:15:49.745Z",
              "lastReviewedAt": "2026-10-06T12:15:49.745Z",
              "status": "WATCH_ONLY",
              "setupId": "SHOP-20261006-daily-quant"
            },
            {
              "symbol": "HPE",
              "setup": "Daily quant momentum / volatility breakout",
              "entryRule": {
                "operator": "ABOVE",
                "level": 69.39,
                "timeframeMinutes": 5,
                "requiredCloses": 1,
                "requireParticipation": true
              },
              "invalidationRule": {
                "operator": "BELOW",
                "level": 67.33,
                "timeframeMinutes": 5,
                "requiredCloses": 1
              },
              "expiresAt": "2026-10-09T12:15:49.745Z",
              "trigger": "Break above $69.39 with sustained participation.",
              "invalidation": "Loss of $67.33 or failed breakout/reversal of the ranked momentum signal.",
              "expectedHorizon": "1-3 trading days",
              "reason": "Quant score 1.82: 5d momentum 9.1%, 20d 25.6%, annualized 10d realized vol 44%, volume 0.74x, max selected correlation 0.34.",
              "quantScore": 1.821,
              "metrics": {
                "momentum5d": 9.149,
                "momentum20d": 25.569,
                "realizedVol10dAnnualized": 43.53,
                "volumeRatio": 0.745,
                "atrPct": 5.257,
                "gapPct": -0.591,
                "relativeStrength5dPct": 7.945,
                "relativeStrength20dPct": 25.355,
                "avgDollarVolume10d": 1300024690,
                "maxSelectedCorrelation": 0.343
              },
              "createdAt": "2026-10-06T12:15:49.745Z",
              "lastReviewedAt": "2026-10-06T12:15:49.745Z",
              "status": "WATCH_ONLY",
              "setupId": "HPE-20261006-daily-quant"
            },
            {
              "symbol": "SHOP",
              "setup": "Daily quant momentum / volatility breakout",
              "entryRule": {
                "operator": "ABOVE",
                "level": 162.81,
                "timeframeMinutes": 5,
                "requiredCloses": 1,
                "requireParticipation": true
              },
              "invalidationRule": {
                "operator": "BELOW",
                "level": 157.41,
                "timeframeMinutes": 5,
                "requiredCloses": 1
              },
              "expiresAt": "2026-10-09T12:15:49.745Z",
              "trigger": "Break above $162.81 with sustained participation.",
              "invalidation": "Loss of $157.41 or failed breakout/reversal of the ranked momentum signal.",
              "expectedHorizon": "1-3 trading days",
              "reason": "Quant score 1.90: 5d momentum 11.2%, 20d 9.8%, annualized 10d realized vol 49%, volume 1.30x, max selected correlation 0.11.",
              "quantScore": 1.902,
              "metrics": {
                "momentum5d": 11.18,
                "momentum20d": 9.755,
                "realizedVol10dAnnualized": 48.69,
                "volumeRatio": 1.296,
                "atrPct": 4.395,
                "gapPct": 1.103,
                "relativeStrength5dPct": 9.976,
                "relativeStrength20dPct": 9.54,
                "avgDollarVolume10d": 1685843027,
                "maxSelectedCorrelation": 0.114
              },
              "createdAt": "2026-10-06T12:15:49.745Z",
              "lastReviewedAt": "2026-10-06T12:15:49.745Z",
              "status": "UNTRIGGERED",
              "setupId": "SHOP-20261006-daily-quant"
            },
            {
              "symbol": "HPE",
              "setup": "Daily quant momentum / volatility breakout",
              "entryRule": {
                "operator": "ABOVE",
                "level": 69.39,
                "timeframeMinutes": 5,
                "requiredCloses": 1,
                "requireParticipation": true
              },
              "invalidationRule": {
                "operator": "BELOW",
                "level": 67.33,
                "timeframeMinutes": 5,
                "requiredCloses": 1
              },
              "expiresAt": "2026-10-09T12:15:49.745Z",
              "trigger": "Break above $69.39 with sustained participation.",
              "invalidation": "Loss of $67.33 or failed breakout/reversal of the ranked momentum signal.",
              "expectedHorizon": "1-3 trading days",
              "reason": "Quant score 1.82: 5d momentum 9.1%, 20d 25.6%, annualized 10d realized vol 44%, volume 0.74x, max selected correlation 0.34.",
              "quantScore": 1.821,
              "metrics": {
                "momentum5d": 9.149,
                "momentum20d": 25.569,
                "realizedVol10dAnnualized": 43.53,
                "volumeRatio": 0.745,
                "atrPct": 5.257,
                "gapPct": -0.591,
                "relativeStrength5dPct": 7.945,
                "relativeStrength20dPct": 25.355,
                "avgDollarVolume10d": 1300024690,
                "maxSelectedCorrelation": 0.343
              },
              "createdAt": "2026-10-06T12:15:49.745Z",
              "lastReviewedAt": "2026-10-06T12:15:49.745Z",
              "status": "UNTRIGGERED",
              "setupId": "HPE-20261006-daily-quant"
            }
          ],
          "reason": "Existing daily universe ranking; every open position and valid triggered setup is reviewed. No second scanner or schedule."
        },
        "quantMacro": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0,
          "reason": "Maintain the existing MSTR paper position. The $164.76 quote remains above the documented $163.17 entry threshold and well above the $156.85 5-minute-close invalidation. The target-level trigger is not actionable because the recorded target duplicates the entry threshold rather than defining an independent evidence-backed exit level. Do not add: MSTR has fallen to rank 7, has weaker 5-day momentum (+4.64%), sub-baseline daily volume (0.934x), elevated ATR (5.78%), and the portfolio already has concentrated short-horizon long-momentum exposure. Do not reduce or sell without a documented invalidation or confirmed reversal signal.",
          "timeHorizon": "1-3 trading days; reassess before setup expiry or on a completed 5-minute close below $156.85.",
          "riskLevel": "HIGH",
          "evidenceLimitations": "No live catalyst, earnings, or news feed was supplied, so event risk is unknown rather than absent. The macro regime observation is dated 2026-10-01 versus current quotes on 2026-10-06, and includes delayed/timezone-ambiguous inputs. The supplied trigger has duplicate entry/target fields and does not provide an independent profit-taking level. Intraday confirmation data establish no MSTR reversal or invalidation but do not establish fresh upside participation.",
          "quantView": "MSTR remains marginally above its original breakout level, but its current rank is 7, down from 5, with a quant score of 1.432 versus stronger selected names. Momentum remains positive over 5 and 20 days (+4.64% and +13.54%), but participation is below baseline and volatility/range risk remains high. HPE and SHOP are above their respective entry levels but their latest 5-minute continuation checks failed participation requirements (0.99x and 0.49x), reinforcing a no-add posture across the momentum basket. ON has not confirmed its new $87.14 breakout. No supplied position has completed its documented invalidation condition.",
          "macroView": "The supplied regime is neutral risk, range trend, normal volatility, and tight liquidity, with a 0.68 position-size multiplier. Its underlying observations indicate elevated yields, firmer USD, weak regional-bank relative performance, and fragile participation, which are unfavorable for expanding exposure to volatile growth/momentum equities. The regime is informative but stale and shadow-only; it supports retaining existing risk controls rather than forcing a reduction without price-based confirmation.",
          "disagreements": "Positive price location above MSTR's breakout threshold argues against selling, while rank deterioration, sub-baseline participation, tight-liquidity conditions, and clustered portfolio exposure argue against buying. Neither side has sufficient new evidence to justify changing the existing position, so HOLD is preferred."
        },
        "risk": {
          "verdict": "APPROVE",
          "reason": "The proposed HOLD of MSTR adds no exposure and is consistent with the documented risk framework. MSTR's quoted price of $164.76 remains above the $163.17 breakout threshold and above the $156.85 invalidation, with no supplied completed 5-minute close below invalidation or independently documented reversal. A target-level alert at $163.17 is not a valid exit signal because it duplicates the entry threshold. Given rank deterioration, sub-baseline daily volume, elevated ATR, tight-liquidity/range conditions, and an already clustered short-horizon long-momentum basket, the no-add posture is appropriate. Approval is only a risk assessment, not an instruction to trade.",
          "checks": {
            "action": "HOLD only; no purchase, sale, or sizing increase is supported by this assessment",
            "cashAndSizing": {
              "cashEur": 448.57,
              "mstrValueEur": 150.31,
              "mstrPortfolioPctApprox": 15,
              "incrementalExposureEur": 0,
              "result": "No cash, max-buy, or max-position limit is engaged by HOLD"
            },
            "portfolioExposure": {
              "grossLongEquityExposureEurApprox": 552.72,
              "grossLongEquityPctApprox": 55.2,
              "assessment": "Materially clustered exposure across ON, MSTR, HPE, and SHOP; all are short-horizon long momentum equities and may correlate substantially in a broad risk-off move despite selected-universe correlation statistics."
            },
            "mstrSetup": {
              "quotedPriceUsd": 164.755,
              "entryThresholdUsd": 163.17,
              "invalidationUsd": 156.85,
              "distanceToInvalidationPctApprox": 4.8,
              "expiry": "2026-10-08T12:10:16.000Z",
              "assessment": "Position remains technically valid on supplied prices, but has limited remaining setup life and requires reassessment by expiry."
            },
            "participationAndQuality": {
              "rank": 7,
              "previousRank": 5,
              "dailyVolumeRatio": 0.934,
              "atrPct": 5.782,
              "assessment": "Deteriorating rank and below-baseline participation support neither adding nor relaxing invalidation discipline."
            },
            "exitDiscipline": {
              "validExitTrigger": "One completed 5-minute close below $156.85, or independently evidenced reversal/failure consistent with the recorded invalidation.",
              "targetAlert": "Non-actionable: recorded target is the same $163.17 level as the entry trigger."
            }
          },
          "evidenceLimitations": [
            "No live catalyst, earnings-calendar, or news evidence is supplied; event risk is unknown, not absent.",
            "The regime inputs are dated 2026-10-01 while quotes are dated 2026-10-06; they are stale, shadow-mode observations and include delayed/timezone-ambiguous components.",
            "No MSTR-specific latest completed-candle volume/participation confirmation is supplied in this trigger payload; current price alone cannot establish upside continuation.",
            "Selected-set correlation metrics do not measure correlation to the actual held portfolio under stress; ON, MSTR, HPE, and SHOP remain concentrated long-equity momentum exposure.",
            "The $163.17 target/entry duplication prevents evaluation of a defined reward-to-risk or evidence-backed profit-taking plan."
          ]
        },
        "pm": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0,
          "reason": "Maintain the existing MSTR paper position. The supplied quote of $164.76 remains above its documented $163.17 breakout-entry level and no completed 5-minute close below the $156.85 invalidation, or independently evidenced reversal, is supplied. The target-level alert is not actionable because the recorded target duplicates the entry threshold rather than providing an independent profit-taking level. Do not BUY: MSTR has deteriorated to rank 7 from 5, with sub-baseline daily volume (0.934x), elevated ATR (5.782%), and the portfolio is already about 55% allocated to clustered short-horizon long-equity momentum exposure in a tight-liquidity range regime. Do not REDUCE or SELL without the documented invalidation or new confirmed reversal evidence.",
          "timeHorizon": "1-3 trading days; reassess by the 2026-10-08 setup expiry or immediately on one completed 5-minute close below $156.85.",
          "riskLevel": "HIGH",
          "evidenceLimitations": "No live catalyst, earnings-calendar, or news feed is provided, so event risk is unknown. The macro regime evidence is dated 2026-10-01 versus quotes dated 2026-10-06, is shadow-mode only, and contains delayed/timezone-ambiguous inputs. No current MSTR-specific completed-candle participation evidence is supplied. The duplicated target/entry field prevents an evidence-backed reward-to-risk or profit-taking assessment. Selected-set correlations may understate common stress exposure across the held long-equity momentum basket.",
          "reportTreatment": "Quant/Macro recommends HOLD of MSTR and Risk APPROVES that no-exposure-change decision; neither report issues a veto. The positive price position above entry supports holding rather than exiting, while rank deterioration, weaker participation, elevated range risk, tight liquidity, and concentrated portfolio exposure oppose adding. These considerations disagree on directional conviction but jointly support HOLD because no documented exit condition has occurred."
        },
        "hardRisk": {
          "verdict": "APPROVE",
          "errors": []
        },
        "critic": {
          "verdict": "PASS",
          "reason": "The final proposal is a no-exposure-change HOLD of the existing MSTR paper position. It is consistent with the supplied current quote ($164.755), which is above both the documented $163.17 entry threshold and $156.85 invalidation level. The proposal correctly treats the $163.17 target alert as non-actionable because it duplicates the entry threshold. It does not invent a catalyst, take-profit, reversal, or new participation confirmation, and it appropriately rejects adding exposure amid rank deterioration, sub-baseline daily volume, high ATR, tight-liquidity/range conditions, and clustered long-equity momentum exposure. Missing MSTR completed-candle evidence prevents confirmation of intraday continuation or invalidation history, but does not make a HOLD invalid.",
          "checks": {
            "timestampFreshness": "PASS with limitation. MSTR quote/trigger data are contemporaneous on 2026-10-06 around 17:55Z. The cited macro regime is dated 2026-10-01 and therefore stale relative to the quote, but the proposal explicitly identifies it as stale and shadow-only rather than treating it as current execution-grade evidence.",
            "priceAndTriggerConsistency": "PASS. Supplied MSTR price is $164.755, above the $163.17 breakout threshold. The documented invalidation is one completed 5-minute close below $156.85; no such completed close is supplied.",
            "targetInterpretation": "PASS. MSTR's recorded target is \"Break above $163.17 with sustained participation,\" identical to its entry trigger. The proposal correctly declines to portray the target-level event as a valid profit-taking signal.",
            "arithmeticAndSizing": "PASS. MSTR value of approximately €150.31 is consistent with 1.02771459 shares at $164.755 and EURUSD 1.1265067. Total held-position value is approximately €552.72 (€202.30 + €150.31 + €100.49 + €99.62), or about 55.2% of €1,001.30 portfolio value. Cash plus position values is approximately €1,001.29, consistent with stated €1,001.30 after rounding. HOLD adds €0, so max-buy and max-position limits are not engaged.",
            "riskVeto": "PASS. Risk and hard-risk reports approve the no-change decision. No supplied veto requires a reduction or exit, and HOLD does not increase the already clustered long-equity exposure.",
            "thesisAndInvalidation": "PASS with limitation. The proposal preserves the documented $156.85 5-minute-close invalidation and does not relax it. Rank decline from 5 to 7, 0.934x daily volume, and 5.782% ATR reasonably support no-add. The proposal's statement that no reversal is supplied is supportable; it does not assert a reversal has been disproven.",
            "participation": "PASS for HOLD; insufficient for continuation/add. No current MSTR-specific completed 5-minute candle or participation ratio is provided. Therefore, the evidence cannot validate fresh upside participation, but the proposal explicitly uses that absence to avoid adding rather than to justify a trade.",
            "evidenceQuality": "PASS with caveat. The proposal correctly limits conclusions to supplied evidence and acknowledges absent news, earnings, catalyst, and current MSTR intraday participation data."
          },
          "evidenceLimitations": [
            "No latest MSTR completed 5-minute candle sequence is supplied. A current quote above $156.85 cannot independently prove that no earlier completed intraday close crossed below invalidation.",
            "The quant/macro narrative says intraday data establish no MSTR reversal or invalidation, but no MSTR-specific completed-candle evidence appears in the payload. This is an overstatement in supporting commentary, though it does not change the defensible HOLD outcome.",
            "Macro regime evidence is approximately five days older than the quote and is explicitly SHADOW-mode; delayed and timezone-ambiguous source components further limit its decision weight.",
            "No catalyst, earnings-calendar, or live-news evidence is supplied; event risk is unknown.",
            "Selected-universe correlation statistics do not fully establish stress correlation for the actual four-position long-equity momentum basket.",
            "The duplicated MSTR target/entry field leaves no independent evidence-backed profit objective or reward-to-risk assessment."
          ]
        }
      },
      "decision": {
        "decision": "HOLD",
        "symbol": "MSTR",
        "eurAmount": 0,
        "reason": "Maintain the existing MSTR paper position. The supplied quote of $164.76 remains above its documented $163.17 breakout-entry level and no completed 5-minute close below the $156.85 invalidation, or independently evidenced reversal, is supplied. The target-level alert is not actionable because the recorded target duplicates the entry threshold rather than providing an independent profit-taking level. Do not BUY: MSTR has deteriorated to rank 7 from 5, with sub-baseline daily volume (0.934x), elevated ATR (5.782%), and the portfolio is already about 55% allocated to clustered short-horizon long-equity momentum exposure in a tight-liquidity range regime. Do not REDUCE or SELL without the documented invalidation or new confirmed reversal evidence.",
        "timeHorizon": "1-3 trading days; reassess by the 2026-10-08 setup expiry or immediately on one completed 5-minute close below $156.85.",
        "riskLevel": "HIGH",
        "evidenceLimitations": "No live catalyst, earnings-calendar, or news feed is provided, so event risk is unknown. The macro regime evidence is dated 2026-10-01 versus quotes dated 2026-10-06, is shadow-mode only, and contains delayed/timezone-ambiguous inputs. No current MSTR-specific completed-candle participation evidence is supplied. The duplicated target/entry field prevents an evidence-backed reward-to-risk or profit-taking assessment. Selected-set correlations may understate common stress exposure across the held long-equity momentum basket.",
        "reportTreatment": "Quant/Macro recommends HOLD of MSTR and Risk APPROVES that no-exposure-change decision; neither report issues a veto. The positive price position above entry supports holding rather than exiting, while rank deterioration, weaker participation, elevated range risk, tight liquidity, and concentrated portfolio exposure oppose adding. These considerations disagree on directional conviction but jointly support HOLD because no documented exit condition has occurred."
      },
      "tradePermitted": false,
      "decisionKey": "caed3fdc6be68eb1",
      "triggerKey": "d471d1e8f6e76006",
      "baseCommitSha": "72e2b4d5c367c8f41caf1ab00a7edf26f22f4385",
      "portfolioMutation": false
    },
    "agentTeamHistory": [
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T04:29:39.250Z",
        "decisionKey": "8247d7c5f03cf973",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "bc1ef21b331382ab452ca4c271546ce41d4357ac",
        "evidenceHash": "6658ce02aed9b02ddc2986b1f46a052c3ab41985416cad83a7f4d29395f9d89c",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/8247d7c5f03cf973.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T04:45:43.590Z",
        "decisionKey": "3aa8bd26014fd40c",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "9bce10ad5bd8e73487aedaf5c90eb542cd003d71",
        "evidenceHash": "3302ff9d1ef10fcd43bd3b6ce7c3898e0e31a584b893bcbfc3e9db4af363cfb5",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/3aa8bd26014fd40c.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T05:08:19.179Z",
        "decisionKey": "6e001ddd049ac3c8",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "4b203c56374ac60040443101f9739a57dfaf25e8",
        "evidenceHash": "0e776c32a568965f8facf58eb3ecced487e728b574396a980d75f4087bf339e6",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/6e001ddd049ac3c8.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T05:27:34.087Z",
        "decisionKey": "161549ce38c13516",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "e9d3db05769b499b1326e0468ff2dbcc8aaf0bd4",
        "evidenceHash": "8c56778e9327afb25dd5f7ad0b8b9656a6affd0a7fe890463d474432b859aec1",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/161549ce38c13516.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T05:43:32.228Z",
        "decisionKey": "156c9a0b5175efda",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "9c9f455ff60bc3c07517e06ff8e36ab026a73d82",
        "evidenceHash": "b5adf56fa2bf9a3759d76eaac502d8ddbac13680e0e211f13b8528bd745915d4",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/156c9a0b5175efda.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T05:56:45.542Z",
        "decisionKey": "6bfa91da63b47143",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "f8ca12569c0c4f4b0df294ef4745a10577fd0abe",
        "evidenceHash": "1b639575c934a73fa8e436663c22d85ec60f7be4b781bd789517b45e00aeb914",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/6bfa91da63b47143.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T06:13:10.254Z",
        "decisionKey": "2aff5b6ddbbfb752",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "c583809e92f1903d8119dfc11b70907ac297dd66",
        "evidenceHash": "22295940b78ca1f3ad83214a79890433c1c8efd3867390afb5b1be5afbeba0f1",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/2aff5b6ddbbfb752.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T06:37:12.564Z",
        "decisionKey": "a3ba9885248238a5",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "c0dd17a397c15f251c98e964ff93ae98a358bbd1",
        "evidenceHash": "1f5a1aca45eb7cda13b3b0e5aa508bc9d2e51586ed06e54fe8869777f899f25e",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/a3ba9885248238a5.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T06:59:14.050Z",
        "decisionKey": "b6a5c2cff084b94b",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "0c99cd1600cd79d4ee4177bf130535a8d50b49e6",
        "evidenceHash": "fef8158ab2ed1aef71697118b96e9310d10f951091cc9cf3f711410ac6544025",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/b6a5c2cff084b94b.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T07:17:03.897Z",
        "decisionKey": "78ffaa5a9322141e",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "ad85daf4306f313457fe196ce629cbd383ea261c",
        "evidenceHash": "65b8b9f37c98df159d957945cd7ae7fbc33fd6cd8c56b9894f5140eba6706c69",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/78ffaa5a9322141e.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T07:41:31.669Z",
        "decisionKey": "0d66ce755dbd1dc8",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "d37fdcf7f74cdfed6e5e04330bafd99b049ad956",
        "evidenceHash": "b44be48122d79ca97077bdb90b80989713b2254730d8cf57fe8d35db418bec2c",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/0d66ce755dbd1dc8.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T07:56:02.778Z",
        "decisionKey": "1c7721a6467dce85",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "890e3b5fc9962c1d576a633daf156624bed0c893",
        "evidenceHash": "3faa1af0992ec218be74100afa94f439f8fe8da623cb4757597127d0960fa14f",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/1c7721a6467dce85.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T08:10:33.369Z",
        "decisionKey": "b79ba49a9c1e2890",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "565ff4de708eb02fdfecf540c5b41f99a6b73e5b",
        "evidenceHash": "2b3fc564157b0aaf1f5496b35276f7cc7a9d88f77cb70d9b5e0962b264a8aa26",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/b79ba49a9c1e2890.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T08:30:29.098Z",
        "decisionKey": "3479d9de307c0c16",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "d86555b0c77a30a8a0fef9d8235cbbbc58869d2c",
        "evidenceHash": "dc96b352aab0ed83b78270f9c963d8f9b4002168b35fc6a921cfdee7d0537d00",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/3479d9de307c0c16.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T08:55:34.378Z",
        "decisionKey": "28d28103cc9f3f54",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "951ba8271507316d1f1fd6ad1e088f42c3caceea",
        "evidenceHash": "150b6f1fea39c37a52b8ff93c7913e4352e577c478cfe428a28bfaac4b535970",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/28d28103cc9f3f54.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T09:09:32.907Z",
        "decisionKey": "05ab8c2520920ce1",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "676534bac50b880725e1ddfe7197d45b9455bafb",
        "evidenceHash": "ce3f6023b295a3bb71b289274ca18f5ff4bcc951f79b16ed1221dc989519eb30",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/05ab8c2520920ce1.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T09:29:47.957Z",
        "decisionKey": "038570a8987590f9",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "922a59c583349b77caf25cac440ec6d67d11da31",
        "evidenceHash": "874c656b6143e68b242aafc5fe79854d16b2d8ac1e039981850afb593e59bfbb",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/038570a8987590f9.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T09:48:05.201Z",
        "decisionKey": "85c9ab3cd9190b7b",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "b890896a72a98f81972a93a03049030175526842",
        "evidenceHash": "70e2bfddfc95d204de7111c1c97c92e63534571ef2f41b1843220d6fc21fe719",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/85c9ab3cd9190b7b.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T10:08:09.928Z",
        "decisionKey": "28b07e4159527476",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "69ac87014caded0cf21b19d27e7e1dd6337aa912",
        "evidenceHash": "733f06c44f1726654d4d769848122b061efde9d0139bb1f1294c03211f4edb54",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/28b07e4159527476.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T10:28:32.858Z",
        "decisionKey": "3c856ecc120f25c6",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "41b9a3cf6a892454521c3c0a6cb68a5fe963dfea",
        "evidenceHash": "c950a25fde07f0de14fdeb2091ef550213a15f094b8697b49b0b2c97c9c8b1a0",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/3c856ecc120f25c6.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T10:46:37.197Z",
        "decisionKey": "032c812bdc13a2e8",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "b4522951441594f0198b8b7ab2cb87eac4c3d874",
        "evidenceHash": "959b4864fe07f68c9ea1eca8e8657219be38f71cd03609445400874c30690c75",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/032c812bdc13a2e8.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T11:08:07.197Z",
        "decisionKey": "4e60824c637d9549",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "1a11e11d625cc5bc13f4f9440cb6e5da516d9578",
        "evidenceHash": "92b7f8cd2d2e0e9d47ef672fe9708f57e9aaa2a9f92d821b428c3a8fcd457329",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/4e60824c637d9549.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T11:27:33.606Z",
        "decisionKey": "745c844dbc29185c",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "670144642a30e288085b3978d16b287f83756980",
        "evidenceHash": "1e365dd34da807747e8b14d0536ba4af0bab0e72cf393268681b2fa95b6338ce",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/745c844dbc29185c.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T11:43:39.603Z",
        "decisionKey": "9dff3894ebb5dd86",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "ad971815cf061dab92ede2262906739f676de8a1",
        "evidenceHash": "1819ef87a5329bea350050ca87ef37c54c578565869cdf6fbdb09031db1e5a13",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/9dff3894ebb5dd86.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T11:57:44.000Z",
        "decisionKey": "496aa01c34a9309d",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "1f168fef7ef27ac390c7ef4926a3a78c280d486e",
        "evidenceHash": "c45aa2b1294ad28167ac830b8005d8717285821722ad0910bda4b161fa47dc00",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/496aa01c34a9309d.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T12:15:57.232Z",
        "decisionKey": "7057cee8a9307db8",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "dc1610df520e47bfd4b99ae4519193e9497214f0",
        "evidenceHash": "883caf4f4d880e4c597e88d9089808aef509dd8a16b6418591348cfacffa8edb",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/7057cee8a9307db8.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T12:46:13.154Z",
        "decisionKey": "a7907da66eae3112",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "60f4e82c58341afb7b669e2ee894a76d47360740",
        "evidenceHash": "386fbeb0a4212d19cedef66ee13a3ae7ea8e0197189adb429a317bc04b4ceaaf",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/a7907da66eae3112.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T13:09:27.302Z",
        "decisionKey": "42ebaeee6fcc767f",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "223ae18ae4700fc3efce398998050d3f732189ad",
        "evidenceHash": "0cb132d49b2a97d9a188fab881a76063ea2a99eb38f887c964005c185c0b7b14",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/42ebaeee6fcc767f.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T13:30:07.692Z",
        "decisionKey": "66b6884d6b7f24ae",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "a9e7aee6afe4d79cba0054118eb651175a7cff2d",
        "evidenceHash": "d7e58c792eeb644a08d5bf88b2ecae9a46c35e50044f5e4554f97d17e6077a30",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/66b6884d6b7f24ae.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T13:48:26.952Z",
        "decisionKey": "e30d1b647220f764",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "225c10ae83cab8f8760680c7fa4fc606cc852012",
        "evidenceHash": "0e382f9ff4abaecc7ff7e88caae58ab817b69af512c169fec22bd4ebaa7e0d08",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/e30d1b647220f764.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T14:10:22.681Z",
        "decisionKey": "9ad2f160a9cbe13f",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "4f3b9921ebfd3c17846478be7415807ec6cb3439",
        "evidenceHash": "4b7cf4e5b76efdc393451f1481223833d9f4784caa88599f4aac3763506232df",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/9ad2f160a9cbe13f.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T14:30:03.694Z",
        "decisionKey": "dd078f17946c16e0",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "eafb371c233b9b798ea87783f58f68cd69c84b47",
        "evidenceHash": "ec5d8ac7c30044ff00c96e0b70a595673e47c6728c966f109f593c4310596093",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/dd078f17946c16e0.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T14:48:24.825Z",
        "decisionKey": "b0c098606bdc18e1",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "ec02a4875b25356d4ae16a68a2ee1374c378e923",
        "evidenceHash": "eb28f0bf239951dfd968322080cd9ad17db7029c13c83c512ecbbb3df8cdf923",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/b0c098606bdc18e1.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T15:10:22.578Z",
        "decisionKey": "f68fcab743b14e2f",
        "triggerKey": "c3d75e106e0d7373",
        "baseCommitSha": "3725144b14a9aabaf67bd8e6b08c2a62cca32905",
        "evidenceHash": "3b14f8f194d80c85a366afebd3a97240b23b109aea762c88e9f628264b821e9d",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/f68fcab743b14e2f.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T15:28:42.454Z",
        "decisionKey": "2dd87a2fd4de4df7",
        "triggerKey": "03ab4d0a11c8dca9",
        "baseCommitSha": "1b5ea2854f3be1254ed6f6c39474180f31342017",
        "evidenceHash": "396d06a1dc2ba3d07ed5a4cf2e7b4fce13c56960f0f4ca09c3287fce2d6a5419",
        "portfolioMutation": true,
        "decision": {
          "decision": "BUY",
          "symbol": "HPE",
          "eurAmount": 100
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/2dd87a2fd4de4df7.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T15:45:22.739Z",
        "decisionKey": "68b827fd62e481c9",
        "triggerKey": "037fc880ce4e6c9f",
        "baseCommitSha": "17cca069723b4f125f3feea7577965a84924885a",
        "evidenceHash": "068b40a7996fdbef96c9ac52e15f6ab7edc730c7c96fb13673e2cb8ca6aac35c",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/68b827fd62e481c9.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T16:09:26.261Z",
        "decisionKey": "2c794cd68ad52840",
        "triggerKey": "aacbd48833877d82",
        "baseCommitSha": "e74d2462409cefb603c471ebfe5a9fe93e5fb00d",
        "evidenceHash": "007946cf68af9a059bc0ffff049cb97dba53a5ef685c21b07731ced7b0e2f64f",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "SHOP",
          "eurAmount": null
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/2c794cd68ad52840.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T16:30:42.469Z",
        "decisionKey": "5f9599327eef800b",
        "triggerKey": "037fc880ce4e6c9f",
        "baseCommitSha": "8333fc743fed8760816ffbdf0b7935abca354c61",
        "evidenceHash": "9ccae038b001ef969133d0070f4bd4d31459013f916f8daa05c6f406786b68a7",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "HPE",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/5f9599327eef800b.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T16:56:05.680Z",
        "decisionKey": "e33436172c17b3de",
        "triggerKey": "6cb540b370525a3a",
        "baseCommitSha": "06796518ced449cc347fcea38f1469f31c005382",
        "evidenceHash": "f323456cd2dfe2a2167718ee1227c5350a0a456b843251126e0d39b98cef5ef0",
        "portfolioMutation": true,
        "decision": {
          "decision": "BUY",
          "symbol": "SHOP",
          "eurAmount": 100
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/e33436172c17b3de.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T17:08:59.715Z",
        "decisionKey": "d77ecef076315d10",
        "triggerKey": "d471d1e8f6e76006",
        "baseCommitSha": "b8c802a302845ece7d0f4ad104c8cf54bb633a91",
        "evidenceHash": "13e13cd6b5824adf6a579c4ae45b1656a6c089f65c2388d4d43f2362f166ec39",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "SHOP",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/d77ecef076315d10.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T17:26:18.357Z",
        "decisionKey": "89a3606307bc660c",
        "triggerKey": "d471d1e8f6e76006",
        "baseCommitSha": "a0c83820308aa71e426c513d92e400dd584b728b",
        "evidenceHash": "e5426a338876d2d686e4680a5219d4dc17dd2b8e576f45cca0abc4d35a252837",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/89a3606307bc660c.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T17:42:11.554Z",
        "decisionKey": "831f550587fec1f6",
        "triggerKey": "853e92bcf2b79fa8",
        "baseCommitSha": "22638951cb4f202edc386ce6d7b3f1e41ad20ea9",
        "evidenceHash": "098d7a177dffb0d3f075a7012a3980be03901f0735dece55a5e05276da52684f",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "HPE",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/831f550587fec1f6.json"
      },
      {
        "schemaVersion": 1,
        "processedAt": "2026-10-06T17:55:43.011Z",
        "decisionKey": "caed3fdc6be68eb1",
        "triggerKey": "d471d1e8f6e76006",
        "baseCommitSha": "72e2b4d5c367c8f41caf1ab00a7edf26f22f4385",
        "evidenceHash": "f2ba97479c6a35f16423fcbe29cd190dde51f3070a5c5e078db294c9cc61d027",
        "portfolioMutation": false,
        "decision": {
          "decision": "HOLD",
          "symbol": "MSTR",
          "eurAmount": 0
        },
        "reports": {
          "risk": {
            "verdict": "APPROVE"
          },
          "critic": {
            "verdict": "PASS"
          }
        },
        "archivePath": "quant/agent-reviews/caed3fdc6be68eb1.json"
      }
    ],
    "triggerProcessing": {
      "lastTriggerKey": "d471d1e8f6e76006",
      "processedAt": "2026-10-06T17:55:43.011Z",
      "decisionKey": "caed3fdc6be68eb1"
    },
    "agentTeamStats": {
      "reviews": 43,
      "riskVetoes": 0,
      "criticRejections": 0
    }
  },
  "strategyMemory": {
    "observations": []
  },
  "strategyFeedback": {
    "schemaVersion": 1,
    "selections": [
      {
        "selectedAt": "2026-10-02T13:13:32.224Z",
        "method": "35% 5d momentum + 20% 20d momentum + 30% realized volatility + 15% volume expansion; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "MSTR",
            "quantScore": 1.515,
            "entryPrice": null,
            "entryRule": null,
            "invalidationRule": null,
            "metrics": {
              "momentum5d": -0.687,
              "momentum20d": 28.523,
              "realizedVol10dAnnualized": 94.52,
              "volumeRatio": 1.121,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -1.359,
              "h4": -3.788,
              "d1": 0.687,
              "d3": 0.687
            },
            "selectionPrice": 163
          },
          {
            "symbol": "ON",
            "quantScore": 1.453,
            "entryPrice": null,
            "entryRule": null,
            "invalidationRule": null,
            "metrics": {
              "momentum5d": 9.474,
              "momentum20d": 10.227,
              "realizedVol10dAnnualized": 34.95,
              "volumeRatio": 1.123,
              "maxSelectedCorrelation": 0.274
            },
            "outcomes": {
              "h1": 1.231,
              "h4": 0.109,
              "d1": 1.909,
              "d3": 1.909
            },
            "selectionPrice": 83.2699966430664
          },
          {
            "symbol": "MU",
            "quantScore": 0.997,
            "entryPrice": null,
            "entryRule": null,
            "invalidationRule": null,
            "metrics": {
              "momentum5d": 1.56,
              "momentum20d": 17.564,
              "realizedVol10dAnnualized": 37.75,
              "volumeRatio": 1.963,
              "maxSelectedCorrelation": 0.589
            },
            "outcomes": {
              "h1": -1.784,
              "h4": -1.901,
              "d1": -2.189,
              "d3": -2.189
            },
            "selectionPrice": 1095.72998046875
          },
          {
            "symbol": "AMD",
            "quantScore": 0.73,
            "entryPrice": null,
            "entryRule": null,
            "invalidationRule": null,
            "metrics": {
              "momentum5d": -2.15,
              "momentum20d": 33.968,
              "realizedVol10dAnnualized": 53.48,
              "volumeRatio": 0.869,
              "maxSelectedCorrelation": 0.596
            },
            "outcomes": {
              "h1": -1.329,
              "h4": -1.845,
              "d1": -2.704,
              "d3": -2.704
            },
            "selectionPrice": 643.1901245117188
          },
          {
            "symbol": "HPE",
            "quantScore": 0.64,
            "entryPrice": null,
            "entryRule": null,
            "invalidationRule": null,
            "metrics": {
              "momentum5d": 1.669,
              "momentum20d": 26.951,
              "realizedVol10dAnnualized": 27.42,
              "volumeRatio": 0.846,
              "maxSelectedCorrelation": 0.26
            },
            "outcomes": {
              "h1": 0.649,
              "h4": 2.043,
              "d1": -1.489,
              "d3": -1.489
            },
            "selectionPrice": 68.5199966430664
          }
        ]
      },
      {
        "selectedAt": "2026-10-03T12:01:01.670Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "HPE",
            "quantScore": 2.268,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 70.33,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 68.33,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.153,
              "momentum20d": 33.764,
              "realizedVol10dAnnualized": 41.56,
              "volumeRatio": 1.577,
              "atrPct": 5.178,
              "gapPct": 3.561,
              "relativeStrength5dPct": 10.374,
              "relativeStrength20dPct": 33.179,
              "avgDollarVolume10d": 1350994228,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 1.951
            },
            "selectionPrice": 69.33000183105469,
            "invalidatedAt": "2026-10-05T13:30:00.000Z",
            "triggeredAt": "2026-10-06T13:30:00.000Z"
          },
          {
            "symbol": "ON",
            "quantScore": 2.096,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 86.09,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 83.69,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.961,
              "momentum20d": 17.349,
              "realizedVol10dAnnualized": 40.68,
              "volumeRatio": 2.344,
              "atrPct": 4.369,
              "gapPct": 5.832,
              "relativeStrength5dPct": 10.183,
              "relativeStrength20dPct": 16.763,
              "avgDollarVolume10d": 981230769,
              "maxSelectedCorrelation": 0.322
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 2.076
            },
            "selectionPrice": 84.88999938964844,
            "triggeredAt": "2026-10-05T17:30:00.000Z",
            "invalidatedAt": "2026-10-07T13:30:00.000Z"
          },
          {
            "symbol": "ARM",
            "quantScore": 1.755,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 319.08,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 295.9,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -0.912,
              "momentum20d": 30.925,
              "realizedVol10dAnnualized": 108.76,
              "volumeRatio": 0.995,
              "atrPct": 6.634,
              "gapPct": 4.938,
              "relativeStrength5dPct": -0.69,
              "relativeStrength20dPct": 30.339,
              "avgDollarVolume10d": 2226667240,
              "maxSelectedCorrelation": 0.536
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -0.246
            },
            "selectionPrice": 307.489990234375,
            "invalidatedAt": "2026-10-07T13:30:00.000Z"
          },
          {
            "symbol": "AMAT",
            "quantScore": 1.661,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 545.37,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 534.71,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.348,
              "momentum20d": 23.167,
              "realizedVol10dAnnualized": 28.51,
              "volumeRatio": 0.986,
              "atrPct": 3.325,
              "gapPct": 2.628,
              "relativeStrength5dPct": 11.57,
              "relativeStrength20dPct": 22.582,
              "avgDollarVolume10d": 3289880343,
              "maxSelectedCorrelation": 0.716
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -0.793
            },
            "selectionPrice": 540.0399780273438,
            "triggeredAt": "2026-10-05T13:30:00.000Z",
            "invalidatedAt": "2026-10-05T13:30:00.000Z"
          },
          {
            "symbol": "MSTR",
            "quantScore": 1.58,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 163.17,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 156.85,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 0.883,
              "momentum20d": 29.889,
              "realizedVol10dAnnualized": 57.03,
              "volumeRatio": 1.551,
              "atrPct": 6.179,
              "gapPct": 3.358,
              "relativeStrength5dPct": 1.104,
              "relativeStrength20dPct": 29.303,
              "avgDollarVolume10d": 3511652944,
              "maxSelectedCorrelation": 0.658
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 0.94
            },
            "selectionPrice": 160.00999450683594,
            "triggeredAt": "2026-10-05T13:30:00.000Z",
            "invalidatedAt": "2026-10-07T13:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-04T17:31:23.915Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "HPE",
            "quantScore": 2.263,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 70.33,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 68.33,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.153,
              "momentum20d": 33.764,
              "realizedVol10dAnnualized": 41.56,
              "volumeRatio": 1.577,
              "atrPct": 5.178,
              "gapPct": 3.561,
              "relativeStrength5dPct": 10.374,
              "relativeStrength20dPct": 33.179,
              "avgDollarVolume10d": 1350994228,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0.27,
              "d3": 6.226
            },
            "selectionPrice": 69.33000183105469,
            "invalidatedAt": "2026-10-05T13:30:00.000Z",
            "triggeredAt": "2026-10-06T13:30:00.000Z"
          },
          {
            "symbol": "ON",
            "quantScore": 2.094,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 86.09,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 83.69,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.961,
              "momentum20d": 17.349,
              "realizedVol10dAnnualized": 40.68,
              "volumeRatio": 2.344,
              "atrPct": 4.369,
              "gapPct": 5.832,
              "relativeStrength5dPct": 10.183,
              "relativeStrength20dPct": 16.763,
              "avgDollarVolume10d": 981230769,
              "maxSelectedCorrelation": 0.322
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 1.191,
              "d3": -2.618
            },
            "selectionPrice": 84.88999938964844,
            "triggeredAt": "2026-10-05T17:30:00.000Z",
            "invalidatedAt": "2026-10-07T13:30:00.000Z"
          },
          {
            "symbol": "ARM",
            "quantScore": 1.752,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 319.08,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 295.9,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -0.912,
              "momentum20d": 30.925,
              "realizedVol10dAnnualized": 108.76,
              "volumeRatio": 0.995,
              "atrPct": 6.634,
              "gapPct": 4.938,
              "relativeStrength5dPct": -0.69,
              "relativeStrength20dPct": 30.339,
              "avgDollarVolume10d": 2226667240,
              "maxSelectedCorrelation": 0.536
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -1.529,
              "d3": -2.209
            },
            "selectionPrice": 307.489990234375,
            "invalidatedAt": "2026-10-07T13:30:00.000Z"
          },
          {
            "symbol": "AMAT",
            "quantScore": 1.656,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 545.37,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 534.71,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.348,
              "momentum20d": 23.167,
              "realizedVol10dAnnualized": 28.51,
              "volumeRatio": 0.986,
              "atrPct": 3.325,
              "gapPct": 2.628,
              "relativeStrength5dPct": 11.57,
              "relativeStrength20dPct": 22.582,
              "avgDollarVolume10d": 3289880343,
              "maxSelectedCorrelation": 0.716
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -0.346,
              "d3": -3.17
            },
            "selectionPrice": 540.0399780273438,
            "triggeredAt": "2026-10-05T13:30:00.000Z",
            "invalidatedAt": "2026-10-05T13:30:00.000Z"
          },
          {
            "symbol": "MSTR",
            "quantScore": 1.577,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 163.17,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 156.85,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 0.883,
              "momentum20d": 29.889,
              "realizedVol10dAnnualized": 57.03,
              "volumeRatio": 1.551,
              "atrPct": 6.179,
              "gapPct": 3.358,
              "relativeStrength5dPct": 1.104,
              "relativeStrength20dPct": 29.303,
              "avgDollarVolume10d": 3511652944,
              "maxSelectedCorrelation": 0.658
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -1.937,
              "d3": -6.503
            },
            "selectionPrice": 160.00999450683594,
            "triggeredAt": "2026-10-05T13:30:00.000Z",
            "invalidatedAt": "2026-10-07T13:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-05T12:10:16.000Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "HPE",
            "quantScore": 2.261,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 70.33,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 68.33,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.153,
              "momentum20d": 33.764,
              "realizedVol10dAnnualized": 41.56,
              "volumeRatio": 1.577,
              "atrPct": 5.178,
              "gapPct": 3.561,
              "relativeStrength5dPct": 10.374,
              "relativeStrength20dPct": 33.179,
              "avgDollarVolume10d": 1350994228,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0.161,
              "d1": 1.951,
              "d3": 3.661
            },
            "selectionPrice": 69.33000183105469,
            "invalidatedAt": "2026-10-05T13:30:00.000Z",
            "triggeredAt": "2026-10-06T13:30:00.000Z"
          },
          {
            "symbol": "ON",
            "quantScore": 2.095,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 86.09,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 83.69,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.961,
              "momentum20d": 17.349,
              "realizedVol10dAnnualized": 40.68,
              "volumeRatio": 2.344,
              "atrPct": 4.369,
              "gapPct": 5.832,
              "relativeStrength5dPct": 10.183,
              "relativeStrength20dPct": 16.763,
              "avgDollarVolume10d": 981230769,
              "maxSelectedCorrelation": 0.322
            },
            "outcomes": {
              "h1": 0,
              "h4": 0.89,
              "d1": 2.076,
              "d3": -4.647
            },
            "selectionPrice": 84.88999938964844,
            "triggeredAt": "2026-10-05T17:30:00.000Z",
            "invalidatedAt": "2026-10-07T13:30:00.000Z"
          },
          {
            "symbol": "ARM",
            "quantScore": 1.749,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 319.08,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 295.9,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -0.912,
              "momentum20d": 30.925,
              "realizedVol10dAnnualized": 108.76,
              "volumeRatio": 0.995,
              "atrPct": 6.634,
              "gapPct": 4.938,
              "relativeStrength5dPct": -0.69,
              "relativeStrength20dPct": 30.339,
              "avgDollarVolume10d": 2226667240,
              "maxSelectedCorrelation": 0.536
            },
            "outcomes": {
              "h1": 0,
              "h4": -0.965,
              "d1": -0.246,
              "d3": -7.528
            },
            "selectionPrice": 307.489990234375,
            "invalidatedAt": "2026-10-07T13:30:00.000Z"
          },
          {
            "symbol": "AMAT",
            "quantScore": 1.652,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 545.37,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 534.71,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.348,
              "momentum20d": 23.167,
              "realizedVol10dAnnualized": 28.51,
              "volumeRatio": 0.986,
              "atrPct": 3.325,
              "gapPct": 2.628,
              "relativeStrength5dPct": 11.57,
              "relativeStrength20dPct": 22.582,
              "avgDollarVolume10d": 3289880343,
              "maxSelectedCorrelation": 0.716
            },
            "outcomes": {
              "h1": 0,
              "h4": -0.001,
              "d1": -0.793,
              "d3": -5.807
            },
            "selectionPrice": 540.0399780273438,
            "triggeredAt": "2026-10-05T13:30:00.000Z",
            "invalidatedAt": "2026-10-05T13:30:00.000Z"
          },
          {
            "symbol": "MSTR",
            "quantScore": 1.576,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 163.17,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 156.85,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 0.883,
              "momentum20d": 29.889,
              "realizedVol10dAnnualized": 57.03,
              "volumeRatio": 1.551,
              "atrPct": 6.179,
              "gapPct": 3.358,
              "relativeStrength5dPct": 1.104,
              "relativeStrength20dPct": 29.303,
              "avgDollarVolume10d": 3511652944,
              "maxSelectedCorrelation": 0.658
            },
            "outcomes": {
              "h1": 0,
              "h4": -1.457,
              "d1": 0.94,
              "d3": -8.264
            },
            "selectionPrice": 160.00999450683594,
            "triggeredAt": "2026-10-05T13:30:00.000Z",
            "invalidatedAt": "2026-10-07T13:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-06T12:15:49.745Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "ON",
            "quantScore": 1.939,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 87.14,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 84.72,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 13.589,
              "momentum20d": 16.673,
              "realizedVol10dAnnualized": 40.73,
              "volumeRatio": 0.936,
              "atrPct": 4.235,
              "gapPct": 0.247,
              "relativeStrength5dPct": 12.385,
              "relativeStrength20dPct": 16.459,
              "avgDollarVolume10d": 984874668,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0.654,
              "d1": -0.834,
              "d3": -5.987
            },
            "selectionPrice": 85.93000030517578,
            "invalidatedAt": "2026-10-07T13:30:00.000Z"
          },
          {
            "symbol": "ARM",
            "quantScore": 1.906,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 310.2,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 295.6,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.907,
              "momentum20d": 24.861,
              "realizedVol10dAnnualized": 69.55,
              "volumeRatio": 0.508,
              "atrPct": 6.665,
              "gapPct": 0.176,
              "relativeStrength5dPct": 5.703,
              "relativeStrength20dPct": 24.646,
              "avgDollarVolume10d": 1887536457,
              "maxSelectedCorrelation": 0.765
            },
            "outcomes": {
              "h1": 0,
              "h4": -0.334,
              "d1": -2.962,
              "d3": -7.849
            },
            "selectionPrice": 302.8999938964844,
            "invalidatedAt": "2026-10-07T13:30:00.000Z"
          },
          {
            "symbol": "SHOP",
            "quantScore": 1.902,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 162.81,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 157.41,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.18,
              "momentum20d": 9.755,
              "realizedVol10dAnnualized": 48.69,
              "volumeRatio": 1.296,
              "atrPct": 4.395,
              "gapPct": 1.103,
              "relativeStrength5dPct": 9.976,
              "relativeStrength20dPct": 9.54,
              "avgDollarVolume10d": 1685843027,
              "maxSelectedCorrelation": 0.114
            },
            "outcomes": {
              "h1": 0,
              "h4": 0.859,
              "d1": -0.615,
              "d3": 2.022
            },
            "selectionPrice": 160.11000061035156,
            "triggeredAt": "2026-10-06T13:30:00.000Z",
            "invalidatedAt": "2026-10-30T14:30:00.000Z"
          },
          {
            "symbol": "HPE",
            "quantScore": 1.821,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 69.39,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 67.33,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.149,
              "momentum20d": 25.569,
              "realizedVol10dAnnualized": 43.53,
              "volumeRatio": 0.745,
              "atrPct": 5.257,
              "gapPct": -0.591,
              "relativeStrength5dPct": 7.945,
              "relativeStrength20dPct": 25.355,
              "avgDollarVolume10d": 1300024690,
              "maxSelectedCorrelation": 0.343
            },
            "outcomes": {
              "h1": 0,
              "h4": 0.54,
              "d1": 0.937,
              "d3": 3.298
            },
            "selectionPrice": 68.36000061035156,
            "triggeredAt": "2026-10-06T13:30:00.000Z",
            "invalidatedAt": "2026-10-13T13:30:00.000Z"
          },
          {
            "symbol": "AMAT",
            "quantScore": 1.505,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 547.19,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 537.37,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.406,
              "momentum20d": 24.402,
              "realizedVol10dAnnualized": 26.15,
              "volumeRatio": 0.733,
              "atrPct": 3.298,
              "gapPct": 0.176,
              "relativeStrength5dPct": 10.202,
              "relativeStrength20dPct": 24.187,
              "avgDollarVolume10d": 3040678003,
              "maxSelectedCorrelation": 0.642
            },
            "outcomes": {
              "h1": 0,
              "h4": -0.121,
              "d1": -2.517,
              "d3": -2.884
            },
            "selectionPrice": 542.280029296875,
            "invalidatedAt": "2026-10-06T13:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-07T12:20:06.325Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "HPE",
            "quantScore": 2.644,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 71.52,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 69.44,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 14.62,
              "momentum20d": 35.538,
              "realizedVol10dAnnualized": 42.77,
              "volumeRatio": 0.781,
              "atrPct": 5.072,
              "gapPct": 2.063,
              "relativeStrength5dPct": 12.672,
              "relativeStrength20dPct": 34.383,
              "avgDollarVolume10d": 1339672627,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 1.192,
              "d1": -1.725,
              "d3": -0.928
            },
            "selectionPrice": 70.4800033569336,
            "triggeredAt": "2026-10-07T13:30:00.000Z",
            "invalidatedAt": "2026-10-13T13:30:00.000Z"
          },
          {
            "symbol": "MRVL",
            "quantScore": 2.624,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 291.1,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 282.92,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.017,
              "momentum20d": 28.387,
              "realizedVol10dAnnualized": 41.14,
              "volumeRatio": 3.326,
              "atrPct": 4.717,
              "gapPct": 0.004,
              "relativeStrength5dPct": 7.069,
              "relativeStrength20dPct": 27.232,
              "avgDollarVolume10d": 5295986193,
              "maxSelectedCorrelation": 0.132
            },
            "outcomes": {
              "h1": 0,
              "h4": -0.475,
              "d1": -2.613,
              "d3": -4.999
            },
            "selectionPrice": 287.010009765625,
            "invalidatedAt": "2026-10-07T13:30:00.000Z"
          },
          {
            "symbol": "SHOP",
            "quantScore": 2.016,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 166.7,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 162.18,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.913,
              "momentum20d": 13.337,
              "realizedVol10dAnnualized": 39.66,
              "volumeRatio": 1.384,
              "atrPct": 4.37,
              "gapPct": 3.691,
              "relativeStrength5dPct": 8.965,
              "relativeStrength20dPct": 12.181,
              "avgDollarVolume10d": 1473444909,
              "maxSelectedCorrelation": 0.204
            },
            "outcomes": {
              "h1": 0,
              "h4": 0.733,
              "d1": 1.897,
              "d3": 8.054
            },
            "selectionPrice": 164.44000244140625,
            "invalidatedAt": "2026-10-07T13:30:00.000Z",
            "triggeredAt": "2026-10-07T17:30:00.000Z"
          },
          {
            "symbol": "AMD",
            "quantScore": 1.846,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 656.26,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 642.58,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.888,
              "momentum20d": 35.984,
              "realizedVol10dAnnualized": 30.4,
              "volumeRatio": 1.441,
              "atrPct": 3.899,
              "gapPct": 2.579,
              "relativeStrength5dPct": 4.94,
              "relativeStrength20dPct": 34.829,
              "avgDollarVolume10d": 12312626212,
              "maxSelectedCorrelation": 0.628
            },
            "outcomes": {
              "h1": 0,
              "h4": 0.35,
              "d1": -0.572,
              "d3": -7.166
            },
            "selectionPrice": 649.4199829101562,
            "invalidatedAt": "2026-10-07T13:30:00.000Z"
          },
          {
            "symbol": "ON",
            "quantScore": 1.834,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 87.54,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 85.08,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 13.641,
              "momentum20d": 16.039,
              "realizedVol10dAnnualized": 41.02,
              "volumeRatio": 0.708,
              "atrPct": 3.644,
              "gapPct": 1.129,
              "relativeStrength5dPct": 11.692,
              "relativeStrength20dPct": 14.884,
              "avgDollarVolume10d": 961230127,
              "maxSelectedCorrelation": 0.395
            },
            "outcomes": {
              "h1": 0,
              "h4": -1.447,
              "d1": -3.324,
              "d3": -9.088
            },
            "selectionPrice": 86.30999755859375,
            "invalidatedAt": "2026-10-07T13:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-08T12:10:27.632Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "HPE",
            "quantScore": 2.477,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 73.16,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 71.02,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 12.835,
              "momentum20d": 28.663,
              "realizedVol10dAnnualized": 42.83,
              "volumeRatio": 1.157,
              "atrPct": 4.764,
              "gapPct": -0.525,
              "relativeStrength5dPct": 10.921,
              "relativeStrength20dPct": 27.193,
              "avgDollarVolume10d": 1447680308,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": -1.101,
              "d1": 0.681,
              "d3": -1.011
            },
            "selectionPrice": 72.08999633789062,
            "invalidatedAt": "2026-10-08T13:30:00.000Z",
            "triggeredAt": "2026-10-09T17:30:00.000Z"
          },
          {
            "symbol": "SHOP",
            "quantScore": 2.024,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 167.8,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 164.26,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.955,
              "momentum20d": 23.811,
              "realizedVol10dAnnualized": 30.79,
              "volumeRatio": 0.889,
              "atrPct": 4.433,
              "gapPct": -1.137,
              "relativeStrength5dPct": 10.042,
              "relativeStrength20dPct": 22.341,
              "avgDollarVolume10d": 1248260019,
              "maxSelectedCorrelation": 0.179
            },
            "outcomes": {
              "h1": 0,
              "h4": -0.508,
              "d1": 0.117,
              "d3": 5.358
            },
            "selectionPrice": 166.02999877929688,
            "invalidatedAt": "2026-10-08T13:30:00.000Z",
            "triggeredAt": "2026-10-08T13:30:00.000Z"
          },
          {
            "symbol": "MRVL",
            "quantScore": 1.86,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 288.76,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 280.6,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.748,
              "momentum20d": 26.294,
              "realizedVol10dAnnualized": 41.39,
              "volumeRatio": 1.069,
              "atrPct": 4.564,
              "gapPct": -1.989,
              "relativeStrength5dPct": 5.835,
              "relativeStrength20dPct": 24.824,
              "avgDollarVolume10d": 5542884572,
              "maxSelectedCorrelation": 0.127
            },
            "outcomes": {
              "h1": 0,
              "h4": -1.095,
              "d1": 0.384,
              "d3": -3.968
            },
            "selectionPrice": 284.67999267578125,
            "invalidatedAt": "2026-10-08T13:30:00.000Z"
          },
          {
            "symbol": "SMCI",
            "quantScore": 1.841,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 45.55,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 44.33,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.423,
              "momentum20d": 11.624,
              "realizedVol10dAnnualized": 39.24,
              "volumeRatio": 1.323,
              "atrPct": 4.733,
              "gapPct": -1.979,
              "relativeStrength5dPct": 7.51,
              "relativeStrength20dPct": 10.154,
              "avgDollarVolume10d": 1493411431,
              "maxSelectedCorrelation": 0.521
            },
            "outcomes": {
              "h1": 0,
              "h4": -2.495,
              "d1": -1.606,
              "d3": -8.431
            },
            "selectionPrice": 44.939998626708984,
            "invalidatedAt": "2026-10-08T13:30:00.000Z"
          },
          {
            "symbol": "ON",
            "quantScore": 1.58,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 83.94,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 81.08,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.337,
              "momentum20d": 16.08,
              "realizedVol10dAnnualized": 50.14,
              "volumeRatio": 1.066,
              "atrPct": 3.856,
              "gapPct": -2.433,
              "relativeStrength5dPct": 5.424,
              "relativeStrength20dPct": 14.61,
              "avgDollarVolume10d": 950705823,
              "maxSelectedCorrelation": 0.484
            },
            "outcomes": {
              "h1": 0,
              "h4": -0.75,
              "d1": -0.91,
              "d3": -6.482
            },
            "selectionPrice": 82.51000213623047,
            "invalidatedAt": "2026-10-08T13:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-09T12:17:00.858Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "SHOP",
            "quantScore": 2.06,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 166.43,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 162.69,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.376,
              "momentum20d": 29.789,
              "realizedVol10dAnnualized": 32.79,
              "volumeRatio": 1.007,
              "atrPct": 4.531,
              "gapPct": -0.452,
              "relativeStrength5dPct": 9.075,
              "relativeStrength20dPct": 28.277,
              "avgDollarVolume10d": 1200401004,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0.267,
              "d1": 4.617,
              "d3": 4.617
            },
            "selectionPrice": 164.55999755859375,
            "triggeredAt": "2026-10-09T13:30:00.000Z",
            "invalidatedAt": "2026-10-29T13:30:00.000Z"
          },
          {
            "symbol": "HPE",
            "quantScore": 1.987,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 72.11,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 69.89,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.941,
              "momentum20d": 20.543,
              "realizedVol10dAnnualized": 45.05,
              "volumeRatio": 0.776,
              "atrPct": 4.882,
              "gapPct": -2.275,
              "relativeStrength5dPct": 8.64,
              "relativeStrength20dPct": 19.031,
              "avgDollarVolume10d": 1388211880,
              "maxSelectedCorrelation": 0.053
            },
            "outcomes": {
              "h1": 0,
              "h4": 0.868,
              "d1": 0.07,
              "d3": 0.07
            },
            "selectionPrice": 71,
            "triggeredAt": "2026-10-09T13:30:00.000Z",
            "invalidatedAt": "2026-10-12T14:30:00.000Z"
          },
          {
            "symbol": "MRVL",
            "quantScore": 1.261,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 279.04,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 270.28,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 2.454,
              "momentum20d": 16.872,
              "realizedVol10dAnnualized": 46.03,
              "volumeRatio": 1.184,
              "atrPct": 5.001,
              "gapPct": -2.487,
              "relativeStrength5dPct": 1.153,
              "relativeStrength20dPct": 15.359,
              "avgDollarVolume10d": 5781128902,
              "maxSelectedCorrelation": 0.287
            },
            "outcomes": {
              "h1": 0,
              "h4": 0.625,
              "d1": -0.418,
              "d3": -0.418
            },
            "selectionPrice": 274.6600036621094,
            "triggeredAt": "2026-10-09T13:30:00.000Z",
            "invalidatedAt": "2026-10-09T13:30:00.000Z"
          },
          {
            "symbol": "PLTR",
            "quantScore": 1.235,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 200.37,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 197.19,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.599,
              "momentum20d": 17.254,
              "realizedVol10dAnnualized": 19.23,
              "volumeRatio": 2.405,
              "atrPct": 2.932,
              "gapPct": 2.514,
              "relativeStrength5dPct": 3.298,
              "relativeStrength20dPct": 15.741,
              "avgDollarVolume10d": 3929353809,
              "maxSelectedCorrelation": 0.05
            },
            "outcomes": {
              "h1": 0,
              "h4": 1.481,
              "d1": 2.385,
              "d3": 2.385
            },
            "selectionPrice": 198.77999877929688,
            "triggeredAt": "2026-10-09T13:30:00.000Z",
            "invalidatedAt": "2026-10-15T13:30:00.000Z"
          },
          {
            "symbol": "DELL",
            "quantScore": 1.173,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 582.77,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 566.33,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.056,
              "momentum20d": 7.342,
              "realizedVol10dAnnualized": 41.29,
              "volumeRatio": 1.002,
              "atrPct": 4.351,
              "gapPct": -1.755,
              "relativeStrength5dPct": 4.755,
              "relativeStrength20dPct": 5.83,
              "avgDollarVolume10d": 3284995301,
              "maxSelectedCorrelation": 0.579
            },
            "outcomes": {
              "h1": 0,
              "h4": 0.092,
              "d1": 0.523,
              "d3": 0.523
            },
            "selectionPrice": 574.5499877929688,
            "triggeredAt": "2026-10-09T13:30:00.000Z",
            "invalidatedAt": "2026-10-09T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-10T12:08:07.738Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "SHOP",
            "quantScore": 2.085,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 172.61,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 169.09,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 12.854,
              "momentum20d": 34.953,
              "realizedVol10dAnnualized": 29.66,
              "volumeRatio": 0.886,
              "atrPct": 4.149,
              "gapPct": 0.902,
              "relativeStrength5dPct": 11.694,
              "relativeStrength20dPct": 32.216,
              "avgDollarVolume10d": 1259378107,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 0.488
            },
            "selectionPrice": 170.85000610351562,
            "triggeredAt": "2026-10-12T13:30:00.000Z",
            "invalidatedAt": "2026-10-15T13:30:00.000Z"
          },
          {
            "symbol": "PLTR",
            "quantScore": 1.777,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 211.05,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 207.05,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.755,
              "momentum20d": 26.04,
              "realizedVol10dAnnualized": 27.62,
              "volumeRatio": 1.69,
              "atrPct": 2.947,
              "gapPct": 1.356,
              "relativeStrength5dPct": 9.595,
              "relativeStrength20dPct": 23.303,
              "avgDollarVolume10d": 4544933121,
              "maxSelectedCorrelation": 0.108
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 0.637
            },
            "selectionPrice": 209.0500030517578,
            "triggeredAt": "2026-10-12T13:30:00.000Z",
            "invalidatedAt": "2026-10-12T13:30:00.000Z"
          },
          {
            "symbol": "HPE",
            "quantScore": 1.634,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 74.6,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 72.32,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.957,
              "momentum20d": 33.032,
              "realizedVol10dAnnualized": 44.8,
              "volumeRatio": 0.652,
              "atrPct": 4.673,
              "gapPct": 1.197,
              "relativeStrength5dPct": 4.797,
              "relativeStrength20dPct": 30.295,
              "avgDollarVolume10d": 1421623613,
              "maxSelectedCorrelation": 0.126
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -2.155
            },
            "selectionPrice": 73.45999908447266,
            "invalidatedAt": "2026-10-12T13:30:00.000Z"
          },
          {
            "symbol": "PANW",
            "quantScore": 1.168,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 424.84,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 412.72,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 3.854,
              "momentum20d": 23.72,
              "realizedVol10dAnnualized": 41.79,
              "volumeRatio": 0.83,
              "atrPct": 3.882,
              "gapPct": 1.478,
              "relativeStrength5dPct": 2.694,
              "relativeStrength20dPct": 20.983,
              "avgDollarVolume10d": 2071306813,
              "maxSelectedCorrelation": 0.322
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -1.195
            },
            "selectionPrice": 418.7799987792969,
            "invalidatedAt": "2026-10-12T13:30:00.000Z",
            "triggeredAt": "2026-12-03T14:30:00.000Z"
          },
          {
            "symbol": "DELL",
            "quantScore": 1.124,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 593.27,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 578.85,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.185,
              "momentum20d": 15.68,
              "realizedVol10dAnnualized": 35.5,
              "volumeRatio": 1.133,
              "atrPct": 4.312,
              "gapPct": 1.236,
              "relativeStrength5dPct": 3.024,
              "relativeStrength20dPct": 12.944,
              "avgDollarVolume10d": 3162133602,
              "maxSelectedCorrelation": 0.772
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -0.314
            },
            "selectionPrice": 586.0599975585938,
            "invalidatedAt": "2026-10-12T13:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-11T16:46:34.519Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "SHOP",
            "quantScore": 2.094,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 172.61,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 169.09,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 12.854,
              "momentum20d": 34.953,
              "realizedVol10dAnnualized": 29.66,
              "volumeRatio": 0.886,
              "atrPct": 4.149,
              "gapPct": 0.902,
              "relativeStrength5dPct": 11.694,
              "relativeStrength20dPct": 32.216,
              "avgDollarVolume10d": 1259378107,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -3.397
            },
            "selectionPrice": 170.85000610351562,
            "triggeredAt": "2026-10-12T13:30:00.000Z",
            "invalidatedAt": "2026-10-15T13:30:00.000Z"
          },
          {
            "symbol": "PLTR",
            "quantScore": 1.787,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 211.05,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 207.05,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.755,
              "momentum20d": 26.04,
              "realizedVol10dAnnualized": 27.62,
              "volumeRatio": 1.69,
              "atrPct": 2.947,
              "gapPct": 1.356,
              "relativeStrength5dPct": 9.595,
              "relativeStrength20dPct": 23.303,
              "avgDollarVolume10d": 4544933121,
              "maxSelectedCorrelation": 0.108
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -0.179,
              "d3": -2.911
            },
            "selectionPrice": 209.0500030517578,
            "triggeredAt": "2026-10-12T13:30:00.000Z",
            "invalidatedAt": "2026-10-12T13:30:00.000Z"
          },
          {
            "symbol": "HPE",
            "quantScore": 1.634,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 74.6,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 72.32,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.957,
              "momentum20d": 33.032,
              "realizedVol10dAnnualized": 44.8,
              "volumeRatio": 0.652,
              "atrPct": 4.673,
              "gapPct": 1.197,
              "relativeStrength5dPct": 4.797,
              "relativeStrength20dPct": 30.295,
              "avgDollarVolume10d": 1421623613,
              "maxSelectedCorrelation": 0.126
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -1.593,
              "d3": -11.446
            },
            "selectionPrice": 73.45999908447266,
            "invalidatedAt": "2026-10-12T13:30:00.000Z"
          },
          {
            "symbol": "PANW",
            "quantScore": 1.167,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 424.84,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 412.72,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 3.854,
              "momentum20d": 23.72,
              "realizedVol10dAnnualized": 41.79,
              "volumeRatio": 0.83,
              "atrPct": 3.882,
              "gapPct": 1.478,
              "relativeStrength5dPct": 2.694,
              "relativeStrength20dPct": 20.983,
              "avgDollarVolume10d": 2071306813,
              "maxSelectedCorrelation": 0.322
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -2.34,
              "d3": -7.709
            },
            "selectionPrice": 418.7799987792969,
            "invalidatedAt": "2026-10-12T13:30:00.000Z",
            "triggeredAt": "2026-12-03T14:30:00.000Z"
          },
          {
            "symbol": "DELL",
            "quantScore": 1.125,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 593.27,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 578.85,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.185,
              "momentum20d": 15.68,
              "realizedVol10dAnnualized": 35.5,
              "volumeRatio": 1.133,
              "atrPct": 4.312,
              "gapPct": 1.236,
              "relativeStrength5dPct": 3.024,
              "relativeStrength20dPct": 12.944,
              "avgDollarVolume10d": 3162133602,
              "maxSelectedCorrelation": 0.772
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -0.21,
              "d3": -11.73
            },
            "selectionPrice": 586.0599975585938,
            "invalidatedAt": "2026-10-12T13:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-12T14:08:45.612Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "SHOP",
            "quantScore": 2.333,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 178.45,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 174.75,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.299,
              "momentum20d": 37.122,
              "realizedVol10dAnnualized": 30.25,
              "volumeRatio": 0.37,
              "atrPct": 3.867,
              "gapPct": 1.785,
              "relativeStrength5dPct": 9.895,
              "relativeStrength20dPct": 35.334,
              "avgDollarVolume10d": 1209069231,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.471,
              "h4": 0.46,
              "d1": 0.871,
              "d3": -2.326
            },
            "selectionPrice": 176.71499633789062,
            "triggeredAt": "2026-10-12T19:30:00.000Z",
            "invalidatedAt": "2026-10-13T13:30:00.000Z"
          },
          {
            "symbol": "PLTR",
            "quantScore": 1.586,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 209.43,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 205.57,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.556,
              "momentum20d": 24.081,
              "realizedVol10dAnnualized": 26.87,
              "volumeRatio": 0.272,
              "atrPct": 3.04,
              "gapPct": -0.072,
              "relativeStrength5dPct": 9.153,
              "relativeStrength20dPct": 22.292,
              "avgDollarVolume10d": 4275548954,
              "maxSelectedCorrelation": 0.016
            },
            "outcomes": {
              "h1": -0.586,
              "h4": -0.456,
              "d1": -0.192,
              "d3": -4.994
            },
            "selectionPrice": 207.5500030517578,
            "triggeredAt": "2026-10-13T13:30:00.000Z",
            "invalidatedAt": "2026-10-14T13:30:00.000Z"
          },
          {
            "symbol": "HPE",
            "quantScore": 1.356,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 72.6,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 70.19,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.434,
              "momentum20d": 14.981,
              "realizedVol10dAnnualized": 48.73,
              "volumeRatio": 0.147,
              "atrPct": 4.825,
              "gapPct": -0.83,
              "relativeStrength5dPct": 4.031,
              "relativeStrength20dPct": 13.192,
              "avgDollarVolume10d": 1292844975,
              "maxSelectedCorrelation": 0.24
            },
            "outcomes": {
              "h1": 0.61,
              "h4": 0.079,
              "d1": -1.589,
              "d3": -15.774
            },
            "selectionPrice": 71.41500091552734,
            "invalidatedAt": "2026-10-12T14:30:00.000Z"
          },
          {
            "symbol": "NOW",
            "quantScore": 1.323,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 145.26,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 142.64,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.783,
              "momentum20d": 8.617,
              "realizedVol10dAnnualized": 26.2,
              "volumeRatio": 0.382,
              "atrPct": 3.685,
              "gapPct": 3.322,
              "relativeStrength5dPct": 5.379,
              "relativeStrength20dPct": 6.828,
              "avgDollarVolume10d": 1223074633,
              "maxSelectedCorrelation": 0.325
            },
            "outcomes": {
              "h1": -1.002,
              "h4": -1.518,
              "d1": 0.302,
              "d3": 3.753
            },
            "selectionPrice": 143.85000610351562,
            "invalidatedAt": "2026-10-12T14:30:00.000Z",
            "triggeredAt": "2026-10-15T13:30:00.000Z"
          },
          {
            "symbol": "PANW",
            "quantScore": 1.1,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 416.57,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 405.31,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 1.028,
              "momentum20d": 24.282,
              "realizedVol10dAnnualized": 39.56,
              "volumeRatio": 0.183,
              "atrPct": 3.924,
              "gapPct": 0.628,
              "relativeStrength5dPct": 0.624,
              "relativeStrength20dPct": 22.494,
              "avgDollarVolume10d": 1817905082,
              "maxSelectedCorrelation": 0.563
            },
            "outcomes": {
              "h1": -0.091,
              "h4": -0.703,
              "d1": -0.421,
              "d3": -8.977
            },
            "selectionPrice": 410.4849853515625,
            "invalidatedAt": "2026-10-12T14:30:00.000Z",
            "triggeredAt": "2026-12-03T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-13T17:47:59.128Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "SHOP",
            "quantScore": 1.744,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 180.22,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 175.88,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.277,
              "momentum20d": 32.982,
              "realizedVol10dAnnualized": 35.1,
              "volumeRatio": 0.484,
              "atrPct": 3.482,
              "gapPct": -1.908,
              "relativeStrength5dPct": 8.499,
              "relativeStrength20dPct": 30.817,
              "avgDollarVolume10d": 1307446562,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0.062,
              "h4": -0.048,
              "d1": -2.413,
              "d3": -3.692
            },
            "selectionPrice": 178.05999755859375,
            "invalidatedAt": "2026-10-14T13:30:00.000Z",
            "triggeredAt": "2026-10-16T13:30:00.000Z"
          },
          {
            "symbol": "HPE",
            "quantScore": 1.364,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 70.26,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 67.75,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -2.093,
              "momentum20d": 24.535,
              "realizedVol10dAnnualized": 52.31,
              "volumeRatio": 0.712,
              "atrPct": 5.306,
              "gapPct": -3.939,
              "relativeStrength5dPct": -1.87,
              "relativeStrength20dPct": 22.37,
              "avgDollarVolume10d": 1372630823,
              "maxSelectedCorrelation": 0.181
            },
            "outcomes": {
              "h1": 0.189,
              "h4": -4.558,
              "d1": -8.053,
              "d3": -19.368
            },
            "selectionPrice": 69.0199966430664,
            "invalidatedAt": "2026-10-14T13:30:00.000Z"
          },
          {
            "symbol": "PLTR",
            "quantScore": 1.156,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 209.79,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 206.01,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.242,
              "momentum20d": 19.958,
              "realizedVol10dAnnualized": 26.24,
              "volumeRatio": 0.405,
              "atrPct": 2.876,
              "gapPct": -0.526,
              "relativeStrength5dPct": 8.464,
              "relativeStrength20dPct": 17.793,
              "avgDollarVolume10d": 4567672076,
              "maxSelectedCorrelation": 0.117
            },
            "outcomes": {
              "h1": 0.192,
              "h4": -0.451,
              "d1": -3.569,
              "d3": -10.346
            },
            "selectionPrice": 207.9499969482422,
            "invalidatedAt": "2026-10-14T13:30:00.000Z",
            "triggeredAt": "2026-12-21T14:30:00.000Z"
          },
          {
            "symbol": "UNG",
            "quantScore": 0.987,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 11.45,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 11.21,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.493,
              "momentum20d": 9.68,
              "realizedVol10dAnnualized": 30.99,
              "volumeRatio": 0.622,
              "atrPct": 3.748,
              "gapPct": 0.916,
              "relativeStrength5dPct": 5.715,
              "relativeStrength20dPct": 7.514,
              "avgDollarVolume10d": 322899717,
              "maxSelectedCorrelation": 0.408
            },
            "outcomes": {
              "h1": 0.131,
              "h4": -4.347,
              "d1": -4.074,
              "d3": -6.615
            },
            "selectionPrice": 11.324999809265137,
            "invalidatedAt": "2026-10-14T13:30:00.000Z"
          },
          {
            "symbol": "META",
            "quantScore": 0.941,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 770.3,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 755.63,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 3.26,
              "momentum20d": 14.628,
              "realizedVol10dAnnualized": 27.74,
              "volumeRatio": 1.024,
              "atrPct": 3.029,
              "gapPct": -0.925,
              "relativeStrength5dPct": 3.482,
              "relativeStrength20dPct": 12.463,
              "avgDollarVolume10d": 11856784755,
              "maxSelectedCorrelation": 0.674
            },
            "outcomes": {
              "h1": -0.306,
              "h4": -2.623,
              "d1": -3.431,
              "d3": -7.567
            },
            "selectionPrice": 763.0700073242188,
            "invalidatedAt": "2026-10-14T13:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-14T16:19:55.543Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "SHOP",
            "quantScore": 1.504,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 174.89,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 169.99,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 3.861,
              "momentum20d": 32.789,
              "realizedVol10dAnnualized": 41.09,
              "volumeRatio": 0.501,
              "atrPct": 3.661,
              "gapPct": -1.116,
              "relativeStrength5dPct": 4.853,
              "relativeStrength20dPct": 31.19,
              "avgDollarVolume10d": 1263956714,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.277,
              "h4": -0.186,
              "d1": 0.699,
              "d3": 1.063
            },
            "selectionPrice": 172.46499633789062,
            "invalidatedAt": "2026-10-15T13:30:00.000Z",
            "triggeredAt": "2026-10-15T17:30:00.000Z"
          },
          {
            "symbol": "PLTR",
            "quantScore": 0.915,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 205.88,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 201.58,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.951,
              "momentum20d": 18.063,
              "realizedVol10dAnnualized": 30.4,
              "volumeRatio": 0.377,
              "atrPct": 2.917,
              "gapPct": -0.628,
              "relativeStrength5dPct": 5.943,
              "relativeStrength20dPct": 16.464,
              "avgDollarVolume10d": 4474108997,
              "maxSelectedCorrelation": 0.328
            },
            "outcomes": {
              "h1": -0.465,
              "h4": -3.501,
              "d1": -1.44,
              "d3": -3.964
            },
            "selectionPrice": 203.92990112304688,
            "invalidatedAt": "2026-10-14T17:30:00.000Z",
            "triggeredAt": "2026-12-18T14:30:00.000Z"
          },
          {
            "symbol": "MSTR",
            "quantScore": 0.725,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 146.57,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 141.32,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -6.145,
              "momentum20d": 11.069,
              "realizedVol10dAnnualized": 52.62,
              "volumeRatio": 0.561,
              "atrPct": 5.741,
              "gapPct": -1.627,
              "relativeStrength5dPct": -5.153,
              "relativeStrength20dPct": 9.469,
              "avgDollarVolume10d": 2578649934,
              "maxSelectedCorrelation": 0.424
            },
            "outcomes": {
              "h1": -0.761,
              "h4": -2.704,
              "d1": 3.083,
              "d3": -2.906
            },
            "selectionPrice": 144.0399932861328,
            "triggeredAt": "2026-10-15T14:30:00.000Z",
            "invalidatedAt": "2026-10-15T13:30:00.000Z"
          },
          {
            "symbol": "HPE",
            "quantScore": 0.707,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 65.56,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 62.78,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -10.986,
              "momentum20d": 14.835,
              "realizedVol10dAnnualized": 62.4,
              "volumeRatio": 0.499,
              "atrPct": 5.699,
              "gapPct": -5.77,
              "relativeStrength5dPct": -9.994,
              "relativeStrength20dPct": 13.236,
              "avgDollarVolume10d": 1200343246,
              "maxSelectedCorrelation": 0.434
            },
            "outcomes": {
              "h1": 0.032,
              "h4": -9.064,
              "d1": -6.437,
              "d3": -9.957
            },
            "selectionPrice": 64.22250366210938,
            "invalidatedAt": "2026-10-14T18:30:00.000Z"
          },
          {
            "symbol": "META",
            "quantScore": 0.57,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 743,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 726.66,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 1.874,
              "momentum20d": 9.637,
              "realizedVol10dAnnualized": 32.1,
              "volumeRatio": 0.449,
              "atrPct": 3.061,
              "gapPct": -0.23,
              "relativeStrength5dPct": 2.867,
              "relativeStrength20dPct": 8.037,
              "avgDollarVolume10d": 11069290894,
              "maxSelectedCorrelation": 0.556
            },
            "outcomes": {
              "h1": 0.282,
              "h4": -0.537,
              "d1": 0.772,
              "d3": -5.223
            },
            "selectionPrice": 735.52001953125,
            "invalidatedAt": "2026-10-15T13:30:00.000Z",
            "triggeredAt": "2026-10-15T16:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-15T16:07:28.035Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "SHOP",
            "quantScore": 1.625,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 174.87,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 169.91,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.758,
              "momentum20d": 32.648,
              "realizedVol10dAnnualized": 41.48,
              "volumeRatio": 0.531,
              "atrPct": 3.987,
              "gapPct": -5.008,
              "relativeStrength5dPct": 5.258,
              "relativeStrength20dPct": 30.525,
              "avgDollarVolume10d": 1330026737,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 1.816,
              "h4": 2.545,
              "d1": -2.031,
              "d3": 0.362
            },
            "selectionPrice": 172.44000244140625,
            "triggeredAt": "2026-10-15T17:30:00.000Z",
            "invalidatedAt": "2026-10-16T16:30:00.000Z"
          },
          {
            "symbol": "MSTR",
            "quantScore": 1.194,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 151.29,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 146.01,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -1.862,
              "momentum20d": 17.808,
              "realizedVol10dAnnualized": 51.19,
              "volumeRatio": 0.705,
              "atrPct": 6.062,
              "gapPct": -3.852,
              "relativeStrength5dPct": -1.362,
              "relativeStrength20dPct": 15.685,
              "avgDollarVolume10d": 2718499627,
              "maxSelectedCorrelation": 0.432
            },
            "outcomes": {
              "h1": 0.178,
              "h4": -1.904,
              "d1": -7.574,
              "d3": -5.81
            },
            "selectionPrice": 148.72999572753906,
            "triggeredAt": "2026-10-15T19:30:00.000Z",
            "invalidatedAt": "2026-10-16T13:30:00.000Z"
          },
          {
            "symbol": "LLY",
            "quantScore": 1.089,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1286.28,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1256.96,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.723,
              "momentum20d": 11.759,
              "realizedVol10dAnnualized": 33.27,
              "volumeRatio": 0.794,
              "atrPct": 2.908,
              "gapPct": 2.176,
              "relativeStrength5dPct": 9.223,
              "relativeStrength20dPct": 9.636,
              "avgDollarVolume10d": 2659006494,
              "maxSelectedCorrelation": 0.197
            },
            "outcomes": {
              "h1": 0.289,
              "h4": 0.208,
              "d1": -0.319,
              "d3": -0.721
            },
            "selectionPrice": 1271.35498046875,
            "invalidatedAt": "2026-10-15T19:30:00.000Z",
            "triggeredAt": "2026-10-20T13:30:00.000Z"
          },
          {
            "symbol": "UNH",
            "quantScore": 1.05,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 416.34,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 407.49,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.043,
              "momentum20d": 9.768,
              "realizedVol10dAnnualized": 30.98,
              "volumeRatio": 0.596,
              "atrPct": 2.895,
              "gapPct": 1.421,
              "relativeStrength5dPct": 11.543,
              "relativeStrength20dPct": 7.645,
              "avgDollarVolume10d": 2709135559,
              "maxSelectedCorrelation": 0.684
            },
            "outcomes": {
              "h1": 0.004,
              "h4": -2.864,
              "d1": -2.147,
              "d3": -1.359
            },
            "selectionPrice": 412.1199951171875,
            "invalidatedAt": "2026-10-15T19:30:00.000Z",
            "triggeredAt": "2026-10-20T13:30:00.000Z"
          },
          {
            "symbol": "WMT",
            "quantScore": 0.835,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 119.71,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 117.81,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.417,
              "momentum20d": 10.474,
              "realizedVol10dAnnualized": 18.42,
              "volumeRatio": 0.893,
              "atrPct": 2.166,
              "gapPct": 3.366,
              "relativeStrength5dPct": 7.917,
              "relativeStrength20dPct": 8.351,
              "avgDollarVolume10d": 2260499614,
              "maxSelectedCorrelation": 0.574
            },
            "outcomes": {
              "h1": -0.101,
              "h4": 0.379,
              "d1": 0.211,
              "d3": -0.059
            },
            "selectionPrice": 118.70999908447266,
            "invalidatedAt": "2026-10-15T19:30:00.000Z",
            "triggeredAt": "2026-10-20T13:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-16T14:49:43.722Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "SHOP",
            "quantScore": 1.698,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 181.18,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 175.98,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.523,
              "momentum20d": 38.863,
              "realizedVol10dAnnualized": 42.04,
              "volumeRatio": 0.32,
              "atrPct": 3.896,
              "gapPct": -0.14,
              "relativeStrength5dPct": 5.318,
              "relativeStrength20dPct": 37.58,
              "avgDollarVolume10d": 1438882487,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -3.469,
              "h4": -3.377,
              "d1": -1.112,
              "d3": -1.679
            },
            "selectionPrice": 178.57000732421875,
            "invalidatedAt": "2026-10-16T15:30:00.000Z",
            "triggeredAt": "2026-12-24T14:30:00.000Z"
          },
          {
            "symbol": "MSTR",
            "quantScore": 0.955,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 147.99,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 142.13,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -6.013,
              "momentum20d": 9.686,
              "realizedVol10dAnnualized": 58.33,
              "volumeRatio": 0.365,
              "atrPct": 6.383,
              "gapPct": -3.404,
              "relativeStrength5dPct": -5.218,
              "relativeStrength20dPct": 8.404,
              "avgDollarVolume10d": 2491969292,
              "maxSelectedCorrelation": 0.609
            },
            "outcomes": {
              "h1": -0.816,
              "h4": -1.142,
              "d1": 1.077,
              "d3": 0.441
            },
            "selectionPrice": 145.0399932861328,
            "invalidatedAt": "2026-10-16T15:30:00.000Z",
            "triggeredAt": "2026-10-21T13:30:00.000Z"
          },
          {
            "symbol": "NOW",
            "quantScore": 0.823,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 146.68,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 143.26,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 2.918,
              "momentum20d": 4.694,
              "realizedVol10dAnnualized": 34.05,
              "volumeRatio": 0.427,
              "atrPct": 4.231,
              "gapPct": 2.255,
              "relativeStrength5dPct": 3.713,
              "relativeStrength20dPct": 3.412,
              "avgDollarVolume10d": 1484846264,
              "maxSelectedCorrelation": 0.641
            },
            "outcomes": {
              "h1": 0.135,
              "h4": 0.795,
              "d1": 1.892,
              "d3": 2.464
            },
            "selectionPrice": 144.89500427246094,
            "invalidatedAt": "2026-10-16T15:30:00.000Z",
            "triggeredAt": "2026-10-20T13:30:00.000Z"
          },
          {
            "symbol": "LLY",
            "quantScore": 0.788,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1280.88,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1256.6,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.587,
              "momentum20d": 10.092,
              "realizedVol10dAnnualized": 27.62,
              "volumeRatio": 0.288,
              "atrPct": 2.898,
              "gapPct": 0.351,
              "relativeStrength5dPct": 8.382,
              "relativeStrength20dPct": 8.809,
              "avgDollarVolume10d": 2735440466,
              "maxSelectedCorrelation": 0.409
            },
            "outcomes": {
              "h1": -0.251,
              "h4": -0.372,
              "d1": -0.653,
              "d3": -1.25
            },
            "selectionPrice": 1268.4150390625,
            "invalidatedAt": "2026-10-16T16:30:00.000Z",
            "triggeredAt": "2026-10-20T13:30:00.000Z"
          },
          {
            "symbol": "NKE",
            "quantScore": 0.672,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 37.77,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 37.1,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.851,
              "momentum20d": 2.957,
              "realizedVol10dAnnualized": 25.75,
              "volumeRatio": 0.282,
              "atrPct": 3.237,
              "gapPct": 1.427,
              "relativeStrength5dPct": 8.646,
              "relativeStrength20dPct": 1.674,
              "avgDollarVolume10d": 1335065504,
              "maxSelectedCorrelation": 0.743
            },
            "outcomes": {
              "h1": -0.629,
              "h4": -0.695,
              "d1": -1.15,
              "d3": -1.538
            },
            "selectionPrice": 37.435001373291016,
            "invalidatedAt": "2026-10-16T17:30:00.000Z",
            "triggeredAt": "2026-10-20T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-17T14:25:30.828Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "SHOP",
            "quantScore": 1.447,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 172.59,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 166.45,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -0.778,
              "momentum20d": 31.82,
              "realizedVol10dAnnualized": 52.21,
              "volumeRatio": 1.684,
              "atrPct": 4.486,
              "gapPct": -0.239,
              "relativeStrength5dPct": 1.189,
              "relativeStrength20dPct": 31.734,
              "avgDollarVolume10d": 1575493492,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 0.418
            },
            "selectionPrice": 169.52000427246094,
            "triggeredAt": "2026-10-19T13:30:00.000Z",
            "invalidatedAt": "2026-10-22T17:30:00.000Z"
          },
          {
            "symbol": "USO",
            "quantScore": 0.871,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 163.12,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 160.4,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.15,
              "momentum20d": 4.153,
              "realizedVol10dAnnualized": 24.29,
              "volumeRatio": 2.029,
              "atrPct": 2.936,
              "gapPct": -0.216,
              "relativeStrength5dPct": 11.118,
              "relativeStrength20dPct": 4.068,
              "avgDollarVolume10d": 636910567,
              "maxSelectedCorrelation": 0.461
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -1.747
            },
            "selectionPrice": 161.75999450683594,
            "invalidatedAt": "2026-10-19T13:30:00.000Z",
            "triggeredAt": "2026-10-22T13:30:00.000Z"
          },
          {
            "symbol": "MSTR",
            "quantScore": 0.853,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 140.17,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 133.49,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -11.345,
              "momentum20d": 3.463,
              "realizedVol10dAnnualized": 70.38,
              "volumeRatio": 1.878,
              "atrPct": 7.233,
              "gapPct": -3.53,
              "relativeStrength5dPct": -9.377,
              "relativeStrength20dPct": 3.378,
              "avgDollarVolume10d": 2704216480,
              "maxSelectedCorrelation": 0.743
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 3.245
            },
            "selectionPrice": 136.8300018310547,
            "triggeredAt": "2026-10-19T13:30:00.000Z",
            "invalidatedAt": "2026-10-30T13:30:00.000Z"
          },
          {
            "symbol": "COP",
            "quantScore": 0.734,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 147.68,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 145.34,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.254,
              "momentum20d": 10.001,
              "realizedVol10dAnnualized": 20.83,
              "volumeRatio": 1.349,
              "atrPct": 2.084,
              "gapPct": 0.677,
              "relativeStrength5dPct": 11.222,
              "relativeStrength20dPct": 9.916,
              "avgDollarVolume10d": 863935740,
              "maxSelectedCorrelation": 0.508
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -1.195
            },
            "selectionPrice": 146.50999450683594,
            "invalidatedAt": "2026-10-19T13:30:00.000Z",
            "triggeredAt": "2026-10-23T13:30:00.000Z"
          },
          {
            "symbol": "LLY",
            "quantScore": 0.651,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1269.1,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1244.96,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.594,
              "momentum20d": 9.076,
              "realizedVol10dAnnualized": 27.72,
              "volumeRatio": 1.058,
              "atrPct": 2.96,
              "gapPct": 0.351,
              "relativeStrength5dPct": 8.562,
              "relativeStrength20dPct": 8.99,
              "avgDollarVolume10d": 2930941498,
              "maxSelectedCorrelation": 0.727
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 3.699
            },
            "selectionPrice": 1257.030029296875,
            "invalidatedAt": "2026-10-19T13:30:00.000Z",
            "triggeredAt": "2026-10-20T13:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-18T14:49:16.299Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "SHOP",
            "quantScore": 1.449,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 172.59,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 166.45,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -0.778,
              "momentum20d": 31.82,
              "realizedVol10dAnnualized": 52.21,
              "volumeRatio": 1.684,
              "atrPct": 4.486,
              "gapPct": -0.239,
              "relativeStrength5dPct": 1.189,
              "relativeStrength20dPct": 31.734,
              "avgDollarVolume10d": 1575493492,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -0.574,
              "d3": 2.378
            },
            "selectionPrice": 169.52000427246094,
            "triggeredAt": "2026-10-19T13:30:00.000Z",
            "invalidatedAt": "2026-10-22T17:30:00.000Z"
          },
          {
            "symbol": "USO",
            "quantScore": 0.877,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 163.12,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 160.4,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.15,
              "momentum20d": 4.153,
              "realizedVol10dAnnualized": 24.29,
              "volumeRatio": 2.029,
              "atrPct": 2.936,
              "gapPct": -0.216,
              "relativeStrength5dPct": 11.118,
              "relativeStrength20dPct": 4.068,
              "avgDollarVolume10d": 636910567,
              "maxSelectedCorrelation": 0.461
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0.366,
              "d3": 0.135
            },
            "selectionPrice": 161.75999450683594,
            "invalidatedAt": "2026-10-19T13:30:00.000Z",
            "triggeredAt": "2026-10-22T13:30:00.000Z"
          },
          {
            "symbol": "MSTR",
            "quantScore": 0.859,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 140.17,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 133.49,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -11.345,
              "momentum20d": 3.463,
              "realizedVol10dAnnualized": 70.38,
              "volumeRatio": 1.878,
              "atrPct": 7.233,
              "gapPct": -3.53,
              "relativeStrength5dPct": -9.377,
              "relativeStrength20dPct": 3.378,
              "avgDollarVolume10d": 2704216480,
              "maxSelectedCorrelation": 0.743
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -0.629,
              "d3": 9.435
            },
            "selectionPrice": 136.8300018310547,
            "triggeredAt": "2026-10-19T13:30:00.000Z",
            "invalidatedAt": "2026-10-30T13:30:00.000Z"
          },
          {
            "symbol": "COP",
            "quantScore": 0.737,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 147.68,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 145.34,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.254,
              "momentum20d": 10.001,
              "realizedVol10dAnnualized": 20.83,
              "volumeRatio": 1.349,
              "atrPct": 2.084,
              "gapPct": 0.677,
              "relativeStrength5dPct": 11.222,
              "relativeStrength20dPct": 9.916,
              "avgDollarVolume10d": 863935740,
              "maxSelectedCorrelation": 0.508
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -0.406,
              "d3": 0.571
            },
            "selectionPrice": 146.50999450683594,
            "invalidatedAt": "2026-10-19T13:30:00.000Z",
            "triggeredAt": "2026-10-23T13:30:00.000Z"
          },
          {
            "symbol": "LLY",
            "quantScore": 0.652,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1269.1,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1244.96,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.594,
              "momentum20d": 9.076,
              "realizedVol10dAnnualized": 27.72,
              "volumeRatio": 1.058,
              "atrPct": 2.96,
              "gapPct": 0.351,
              "relativeStrength5dPct": 8.562,
              "relativeStrength20dPct": 8.99,
              "avgDollarVolume10d": 2930941498,
              "maxSelectedCorrelation": 0.727
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -0.601,
              "d3": 1.077
            },
            "selectionPrice": 1257.030029296875,
            "invalidatedAt": "2026-10-19T13:30:00.000Z",
            "triggeredAt": "2026-10-20T13:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-19T15:46:48.769Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "SHOP",
            "quantScore": 1.124,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 175.18,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 169.62,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -3.805,
              "momentum20d": 34.163,
              "realizedVol10dAnnualized": 46.53,
              "volumeRatio": 0.292,
              "atrPct": 4.325,
              "gapPct": 1.481,
              "relativeStrength5dPct": -2.758,
              "relativeStrength20dPct": 33.079,
              "avgDollarVolume10d": 1502120905,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.088,
              "h4": -0.064,
              "d1": 1.577,
              "d3": -1.63
            },
            "selectionPrice": 172.32479858398438,
            "triggeredAt": "2026-10-20T14:30:00.000Z",
            "invalidatedAt": "2026-10-22T14:30:00.000Z"
          },
          {
            "symbol": "USO",
            "quantScore": 0.784,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 161.52,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 158.96,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.098,
              "momentum20d": 4.174,
              "realizedVol10dAnnualized": 20.26,
              "volumeRatio": 0.469,
              "atrPct": 2.798,
              "gapPct": -1.706,
              "relativeStrength5dPct": 7.146,
              "relativeStrength20dPct": 3.089,
              "avgDollarVolume10d": 604646448,
              "maxSelectedCorrelation": 0.235
            },
            "outcomes": {
              "h1": -0.827,
              "h4": -0.79,
              "d1": -1.24,
              "d3": 0.185
            },
            "selectionPrice": 160.24000549316406,
            "triggeredAt": "2026-10-19T16:30:00.000Z",
            "invalidatedAt": "2026-10-20T13:30:00.000Z"
          },
          {
            "symbol": "AMZN",
            "quantScore": 0.776,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 266.62,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 259.81,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 1.42,
              "momentum20d": 3.746,
              "realizedVol10dAnnualized": 37.31,
              "volumeRatio": 0.752,
              "atrPct": 2.506,
              "gapPct": 2.136,
              "relativeStrength5dPct": 2.467,
              "relativeStrength20dPct": 2.662,
              "avgDollarVolume10d": 8676345054,
              "maxSelectedCorrelation": 0.738
            },
            "outcomes": {
              "h1": -0.306,
              "h4": -0.086,
              "d1": 0.257,
              "d3": -4.547
            },
            "selectionPrice": 263.2349853515625,
            "invalidatedAt": "2026-10-21T13:30:00.000Z",
            "triggeredAt": "2026-11-04T14:30:00.000Z"
          },
          {
            "symbol": "NOW",
            "quantScore": 0.768,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 146.22,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 142.24,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 2.786,
              "momentum20d": 6.466,
              "realizedVol10dAnnualized": 39.9,
              "volumeRatio": 0.295,
              "atrPct": 4.384,
              "gapPct": -0.62,
              "relativeStrength5dPct": 3.834,
              "relativeStrength20dPct": 5.382,
              "avgDollarVolume10d": 1572780940,
              "maxSelectedCorrelation": 0.579
            },
            "outcomes": {
              "h1": -0.163,
              "h4": 0.345,
              "d1": 3.369,
              "d3": 7.745
            },
            "selectionPrice": 144.14500427246094,
            "triggeredAt": "2026-10-20T13:30:00.000Z",
            "invalidatedAt": "2026-10-29T13:30:00.000Z"
          },
          {
            "symbol": "LLY",
            "quantScore": 0.706,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1259.55,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1234.78,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.458,
              "momentum20d": 8.174,
              "realizedVol10dAnnualized": 28.67,
              "volumeRatio": 0.252,
              "atrPct": 2.955,
              "gapPct": -1.085,
              "relativeStrength5dPct": 6.505,
              "relativeStrength20dPct": 7.089,
              "avgDollarVolume10d": 2739526466,
              "maxSelectedCorrelation": 0.402
            },
            "outcomes": {
              "h1": 0.188,
              "h4": -0.738,
              "d1": 3.608,
              "d3": 4.912
            },
            "selectionPrice": 1247.1650390625,
            "triggeredAt": "2026-10-20T13:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-20T14:37:00.003Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "NOC",
            "quantScore": 1.333,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 549.61,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 534.51,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 12.605,
              "momentum20d": 2.924,
              "realizedVol10dAnnualized": 40.18,
              "volumeRatio": 0.694,
              "atrPct": 2.468,
              "gapPct": 2.544,
              "relativeStrength5dPct": 13.526,
              "relativeStrength20dPct": 3.267,
              "avgDollarVolume10d": 515148507,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.323,
              "h4": -0.22,
              "d1": 0.125,
              "d3": 1.72
            },
            "selectionPrice": 542.0599975585938,
            "invalidatedAt": "2026-10-20T16:30:00.000Z",
            "triggeredAt": "2026-10-22T13:30:00.000Z"
          },
          {
            "symbol": "LLY",
            "quantScore": 1.262,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1316,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1284.3,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.456,
              "momentum20d": 11.611,
              "realizedVol10dAnnualized": 35.19,
              "volumeRatio": 0.413,
              "atrPct": 2.905,
              "gapPct": 1.867,
              "relativeStrength5dPct": 12.377,
              "relativeStrength20dPct": 11.954,
              "avgDollarVolume10d": 2893104366,
              "maxSelectedCorrelation": 0.439
            },
            "outcomes": {
              "h1": -0.074,
              "h4": -1.02,
              "d1": -2.186,
              "d3": -0.958
            },
            "selectionPrice": 1301,
            "invalidatedAt": "2026-10-20T18:30:00.000Z",
            "triggeredAt": "2026-10-22T14:30:00.000Z"
          },
          {
            "symbol": "NOW",
            "quantScore": 0.976,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 149.6,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 145.45,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.432,
              "momentum20d": 7.151,
              "realizedVol10dAnnualized": 40.61,
              "volumeRatio": 0.261,
              "atrPct": 4.247,
              "gapPct": 1.871,
              "relativeStrength5dPct": 7.352,
              "relativeStrength20dPct": 7.493,
              "avgDollarVolume10d": 1603645957,
              "maxSelectedCorrelation": 0.332
            },
            "outcomes": {
              "h1": 0.893,
              "h4": 0.569,
              "d1": 3.366,
              "d3": 5.869
            },
            "selectionPrice": 147.5,
            "triggeredAt": "2026-10-20T16:30:00.000Z",
            "invalidatedAt": "2026-10-29T13:30:00.000Z"
          },
          {
            "symbol": "UNH",
            "quantScore": 0.973,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 421.59,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 412.89,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.451,
              "momentum20d": 10.51,
              "realizedVol10dAnnualized": 30.1,
              "volumeRatio": 0.194,
              "atrPct": 3.114,
              "gapPct": 0.796,
              "relativeStrength5dPct": 11.372,
              "relativeStrength20dPct": 10.852,
              "avgDollarVolume10d": 2990784303,
              "maxSelectedCorrelation": 0.674
            },
            "outcomes": {
              "h1": -0.005,
              "h4": -0.285,
              "d1": -1.106,
              "d3": 0.844
            },
            "selectionPrice": 417.2077941894531,
            "triggeredAt": "2026-10-20T15:30:00.000Z",
            "invalidatedAt": "2026-10-26T14:30:00.000Z"
          },
          {
            "symbol": "SHOP",
            "quantScore": 0.876,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 177.09,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 171.59,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -1.235,
              "momentum20d": 26.407,
              "realizedVol10dAnnualized": 45.58,
              "volumeRatio": 0.166,
              "atrPct": 4.256,
              "gapPct": -0.362,
              "relativeStrength5dPct": -0.315,
              "relativeStrength20dPct": 26.749,
              "avgDollarVolume10d": 1439005067,
              "maxSelectedCorrelation": 0.567
            },
            "outcomes": {
              "h1": -0.452,
              "h4": -0.633,
              "d1": 1.689,
              "d3": -3.003
            },
            "selectionPrice": 174.33999633789062,
            "triggeredAt": "2026-10-21T13:30:00.000Z",
            "invalidatedAt": "2026-10-21T13:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-21T15:12:53.690Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "SMCI",
            "quantScore": 1.501,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 37.05,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 34.88,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 0.517,
              "momentum20d": -13.421,
              "realizedVol10dAnnualized": 87.28,
              "volumeRatio": 1.119,
              "atrPct": 7.593,
              "gapPct": 12.165,
              "relativeStrength5dPct": 0.303,
              "relativeStrength20dPct": -13.145,
              "avgDollarVolume10d": 1237136602,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 1.045,
              "h4": 0.155,
              "d1": -5.59,
              "d3": -7.212
            },
            "selectionPrice": 35.935001373291016,
            "invalidatedAt": "2026-10-22T13:30:00.000Z"
          },
          {
            "symbol": "NOW",
            "quantScore": 1.413,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 155.65,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 151.15,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.587,
              "momentum20d": 11.971,
              "realizedVol10dAnnualized": 42.25,
              "volumeRatio": 0.318,
              "atrPct": 4.016,
              "gapPct": 0.067,
              "relativeStrength5dPct": 9.373,
              "relativeStrength20dPct": 12.247,
              "avgDollarVolume10d": 1719505662,
              "maxSelectedCorrelation": 0.528
            },
            "outcomes": {
              "h1": -0.176,
              "h4": -0.371,
              "d1": 2.052,
              "d3": 3.088
            },
            "selectionPrice": 153.41000366210938,
            "triggeredAt": "2026-10-22T13:30:00.000Z",
            "invalidatedAt": "2026-10-28T13:30:00.000Z"
          },
          {
            "symbol": "SHOP",
            "quantScore": 0.995,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 180.23,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 174.57,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 2.841,
              "momentum20d": 20.076,
              "realizedVol10dAnnualized": 45.98,
              "volumeRatio": 0.198,
              "atrPct": 4.341,
              "gapPct": -0.507,
              "relativeStrength5dPct": 2.627,
              "relativeStrength20dPct": 20.352,
              "avgDollarVolume10d": 1473858681,
              "maxSelectedCorrelation": 0.588
            },
            "outcomes": {
              "h1": -0.423,
              "h4": -1.491,
              "d1": -3.886,
              "d3": -3.678
            },
            "selectionPrice": 177.61000061035156,
            "invalidatedAt": "2026-10-21T18:30:00.000Z",
            "triggeredAt": "2026-12-24T14:30:00.000Z"
          },
          {
            "symbol": "NOC",
            "quantScore": 0.835,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 542.98,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 531.01,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.333,
              "momentum20d": 5.322,
              "realizedVol10dAnnualized": 32.15,
              "volumeRatio": 0.232,
              "atrPct": 2.556,
              "gapPct": 0.599,
              "relativeStrength5dPct": 8.119,
              "relativeStrength20dPct": 5.598,
              "avgDollarVolume10d": 558444777,
              "maxSelectedCorrelation": 0.448
            },
            "outcomes": {
              "h1": -0.486,
              "h4": -0.533,
              "d1": 2.1,
              "d3": 3.346
            },
            "selectionPrice": 537.094970703125,
            "triggeredAt": "2026-10-22T13:30:00.000Z",
            "invalidatedAt": "2026-11-04T14:30:00.000Z"
          },
          {
            "symbol": "ISRG",
            "quantScore": 0.76,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 427.93,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 420.88,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 0.991,
              "momentum20d": 5.55,
              "realizedVol10dAnnualized": 24,
              "volumeRatio": 0.854,
              "atrPct": 3.071,
              "gapPct": -8.106,
              "relativeStrength5dPct": 0.777,
              "relativeStrength20dPct": 5.826,
              "avgDollarVolume10d": 947071086,
              "maxSelectedCorrelation": 0.372
            },
            "outcomes": {
              "h1": 0.147,
              "h4": 0.012,
              "d1": 2.668,
              "d3": 6.15
            },
            "selectionPrice": 426.0299987792969,
            "triggeredAt": "2026-10-21T15:30:00.000Z",
            "invalidatedAt": "2026-11-18T20:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-22T15:39:50.156Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "LMT",
            "quantScore": 1.568,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 595.44,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 580.3,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.369,
              "momentum20d": 12.044,
              "realizedVol10dAnnualized": 37.15,
              "volumeRatio": 1.014,
              "atrPct": 2.524,
              "gapPct": 5.076,
              "relativeStrength5dPct": 11.455,
              "relativeStrength20dPct": 12.617,
              "avgDollarVolume10d": 754774458,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0.783,
              "h4": 1.409,
              "d1": 3.696,
              "d3": 6.795
            },
            "selectionPrice": 587.8699951171875,
            "invalidatedAt": "2026-10-22T16:30:00.000Z",
            "triggeredAt": "2026-10-23T13:30:00.000Z"
          },
          {
            "symbol": "ADBE",
            "quantScore": 1.037,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 272.54,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 264.9,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.775,
              "momentum20d": 11.646,
              "realizedVol10dAnnualized": 41.08,
              "volumeRatio": 0.516,
              "atrPct": 3.163,
              "gapPct": 1.407,
              "relativeStrength5dPct": 7.861,
              "relativeStrength20dPct": 12.219,
              "avgDollarVolume10d": 1043627278,
              "maxSelectedCorrelation": 0.412
            },
            "outcomes": {
              "h1": 0.69,
              "h4": 0.891,
              "d1": -1.175,
              "d3": -2.696
            },
            "selectionPrice": 268.92498779296875,
            "invalidatedAt": "2026-10-23T13:30:00.000Z"
          },
          {
            "symbol": "IBM",
            "quantScore": 1.024,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 251.46,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 246.83,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.418,
              "momentum20d": 7.039,
              "realizedVol10dAnnualized": 26.79,
              "volumeRatio": 0.906,
              "atrPct": 2.787,
              "gapPct": -4.062,
              "relativeStrength5dPct": 7.503,
              "relativeStrength20dPct": 7.613,
              "avgDollarVolume10d": 1347231181,
              "maxSelectedCorrelation": 0.615
            },
            "outcomes": {
              "h1": 0.282,
              "h4": 1.33,
              "d1": 1.773,
              "d3": 2.283
            },
            "selectionPrice": 248.91270446777344,
            "triggeredAt": "2026-10-22T18:30:00.000Z",
            "invalidatedAt": "2026-11-03T14:30:00.000Z"
          },
          {
            "symbol": "NOW",
            "quantScore": 1.018,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 158.92,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 154.31,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.415,
              "momentum20d": 11.248,
              "realizedVol10dAnnualized": 42.47,
              "volumeRatio": 0.532,
              "atrPct": 3.863,
              "gapPct": 0.738,
              "relativeStrength5dPct": 6.501,
              "relativeStrength20dPct": 11.821,
              "avgDollarVolume10d": 1819145011,
              "maxSelectedCorrelation": 0.776
            },
            "outcomes": {
              "h1": 0.373,
              "h4": 0.589,
              "d1": 1.019,
              "d3": 1.39
            },
            "selectionPrice": 156.72000122070312,
            "invalidatedAt": "2026-10-23T13:30:00.000Z",
            "triggeredAt": "2026-10-23T19:30:00.000Z"
          },
          {
            "symbol": "NOC",
            "quantScore": 0.962,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 559.96,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 547.56,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.834,
              "momentum20d": 7.647,
              "realizedVol10dAnnualized": 32.29,
              "volumeRatio": 0.245,
              "atrPct": 2.524,
              "gapPct": 0.999,
              "relativeStrength5dPct": 11.92,
              "relativeStrength20dPct": 8.221,
              "avgDollarVolume10d": 582294599,
              "maxSelectedCorrelation": 0.582
            },
            "outcomes": {
              "h1": 0.373,
              "h4": 0.125,
              "d1": -0.398,
              "d3": 1.536
            },
            "selectionPrice": 553.7449951171875,
            "invalidatedAt": "2026-10-23T13:30:00.000Z",
            "triggeredAt": "2026-10-26T13:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-23T15:28:20.354Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "CRWD",
            "quantScore": 1.497,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 256.69,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 246.09,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.554,
              "momentum20d": -3.189,
              "realizedVol10dAnnualized": 60.82,
              "volumeRatio": 0.565,
              "atrPct": 5.258,
              "gapPct": 0.235,
              "relativeStrength5dPct": 10.589,
              "relativeStrength20dPct": -2.642,
              "avgDollarVolume10d": 2233843121,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0.223,
              "h4": 1.702,
              "d1": 3.911,
              "d3": 3.465
            },
            "selectionPrice": 251.23500061035156,
            "triggeredAt": "2026-10-23T19:30:00.000Z",
            "invalidatedAt": "2026-10-30T16:30:00.000Z"
          },
          {
            "symbol": "NOW",
            "quantScore": 1.323,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 159.53,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 154.85,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.721,
              "momentum20d": 14.088,
              "realizedVol10dAnnualized": 42.94,
              "volumeRatio": 0.315,
              "atrPct": 3.895,
              "gapPct": -0.395,
              "relativeStrength5dPct": 10.756,
              "relativeStrength20dPct": 14.635,
              "avgDollarVolume10d": 1954960303,
              "maxSelectedCorrelation": 0.372
            },
            "outcomes": {
              "h1": 0.948,
              "h4": 1.095,
              "d1": 1.319,
              "d3": -0.307
            },
            "selectionPrice": 157.12579345703125,
            "invalidatedAt": "2026-10-27T13:30:00.000Z"
          },
          {
            "symbol": "MSTR",
            "quantScore": 1.295,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 152.79,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 144.33,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.573,
              "momentum20d": -8.075,
              "realizedVol10dAnnualized": 82.21,
              "volumeRatio": 0.301,
              "atrPct": 6.513,
              "gapPct": -0.974,
              "relativeStrength5dPct": 8.608,
              "relativeStrength20dPct": -7.528,
              "avgDollarVolume10d": 2682945809,
              "maxSelectedCorrelation": 0.694
            },
            "outcomes": {
              "h1": 1.175,
              "h4": -1.667,
              "d1": -5.397,
              "d3": -4.488
            },
            "selectionPrice": 148.41000366210938,
            "invalidatedAt": "2026-10-26T13:30:00.000Z"
          },
          {
            "symbol": "SLB",
            "quantScore": 0.982,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 53.68,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 52.21,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.96,
              "momentum20d": 2.946,
              "realizedVol10dAnnualized": 40.28,
              "volumeRatio": 0.609,
              "atrPct": 2.891,
              "gapPct": 0.827,
              "relativeStrength5dPct": 6.995,
              "relativeStrength20dPct": 3.493,
              "avgDollarVolume10d": 555773938,
              "maxSelectedCorrelation": 0.477
            },
            "outcomes": {
              "h1": -1.003,
              "h4": -0.685,
              "d1": -2.682,
              "d3": -1.894
            },
            "selectionPrice": 52.935001373291016,
            "invalidatedAt": "2026-10-26T13:30:00.000Z",
            "triggeredAt": "2026-10-27T13:30:00.000Z"
          },
          {
            "symbol": "ADBE",
            "quantScore": 0.93,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 268.96,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 260.54,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.973,
              "momentum20d": 10.807,
              "realizedVol10dAnnualized": 45.86,
              "volumeRatio": 0.242,
              "atrPct": 3.35,
              "gapPct": -0.647,
              "relativeStrength5dPct": 8.008,
              "relativeStrength20dPct": 11.354,
              "avgDollarVolume10d": 1076332600,
              "maxSelectedCorrelation": 0.754
            },
            "outcomes": {
              "h1": 0.144,
              "h4": -0.31,
              "d1": -1.398,
              "d3": -3.654
            },
            "selectionPrice": 264.7300109863281,
            "invalidatedAt": "2026-10-26T13:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-24T13:59:38.806Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "CRWD",
            "quantScore": 1.833,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 263.69,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 251.45,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 13.272,
              "momentum20d": -0.809,
              "realizedVol10dAnnualized": 68.56,
              "volumeRatio": 1.344,
              "atrPct": 5.277,
              "gapPct": 0.567,
              "relativeStrength5dPct": 13.702,
              "relativeStrength20dPct": 0.131,
              "avgDollarVolume10d": 2488803680,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 2.018
            },
            "selectionPrice": 257.57000732421875,
            "triggeredAt": "2026-10-26T14:30:00.000Z",
            "invalidatedAt": "2026-10-29T13:30:00.000Z"
          },
          {
            "symbol": "NOW",
            "quantScore": 1.415,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 161.31,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 156.61,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.967,
              "momentum20d": 15.372,
              "realizedVol10dAnnualized": 42.6,
              "volumeRatio": 0.835,
              "atrPct": 3.906,
              "gapPct": -0.395,
              "relativeStrength5dPct": 12.397,
              "relativeStrength20dPct": 16.312,
              "avgDollarVolume10d": 2087054281,
              "maxSelectedCorrelation": 0.396
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -1.978
            },
            "selectionPrice": 158.9600067138672,
            "invalidatedAt": "2026-10-26T13:30:00.000Z"
          },
          {
            "symbol": "LMT",
            "quantScore": 1.16,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 612.15,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 596.21,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.435,
              "momentum20d": 15.368,
              "realizedVol10dAnnualized": 38.08,
              "volumeRatio": 1.023,
              "atrPct": 2.729,
              "gapPct": -0.968,
              "relativeStrength5dPct": 9.865,
              "relativeStrength20dPct": 16.307,
              "avgDollarVolume10d": 925458746,
              "maxSelectedCorrelation": 0.18
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 1.441
            },
            "selectionPrice": 604.1799926757812,
            "triggeredAt": "2026-10-26T13:30:00.000Z",
            "invalidatedAt": "2026-11-04T15:30:00.000Z"
          },
          {
            "symbol": "MSTR",
            "quantScore": 1.158,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 150.13,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 141.89,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.709,
              "momentum20d": -9.653,
              "realizedVol10dAnnualized": 81.48,
              "volumeRatio": 0.873,
              "atrPct": 6.742,
              "gapPct": -0.94,
              "relativeStrength5dPct": 7.139,
              "relativeStrength20dPct": -8.713,
              "avgDollarVolume10d": 2814336804,
              "maxSelectedCorrelation": 0.693
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 0.057
            },
            "selectionPrice": 146.00999450683594,
            "invalidatedAt": "2026-10-26T13:30:00.000Z"
          },
          {
            "symbol": "SLB",
            "quantScore": 1.121,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 53.82,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 52.3,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.192,
              "momentum20d": 3.169,
              "realizedVol10dAnnualized": 41.16,
              "volumeRatio": 1.593,
              "atrPct": 2.945,
              "gapPct": 0.827,
              "relativeStrength5dPct": 7.622,
              "relativeStrength20dPct": 4.109,
              "avgDollarVolume10d": 619471802,
              "maxSelectedCorrelation": 0.572
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 3.093
            },
            "selectionPrice": 53.060001373291016,
            "invalidatedAt": "2026-10-26T13:30:00.000Z",
            "triggeredAt": "2026-10-27T13:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-25T13:10:27.002Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "CRWD",
            "quantScore": 1.828,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 263.69,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 251.45,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 13.272,
              "momentum20d": -0.809,
              "realizedVol10dAnnualized": 68.56,
              "volumeRatio": 1.344,
              "atrPct": 5.277,
              "gapPct": 0.567,
              "relativeStrength5dPct": 13.702,
              "relativeStrength20dPct": 0.131,
              "avgDollarVolume10d": 2488803680,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 2.466
            },
            "selectionPrice": 257.57000732421875,
            "triggeredAt": "2026-10-26T14:30:00.000Z",
            "invalidatedAt": "2026-10-29T13:30:00.000Z"
          },
          {
            "symbol": "NOW",
            "quantScore": 1.414,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 161.31,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 156.61,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.967,
              "momentum20d": 15.372,
              "realizedVol10dAnnualized": 42.6,
              "volumeRatio": 0.835,
              "atrPct": 3.906,
              "gapPct": -0.395,
              "relativeStrength5dPct": 12.397,
              "relativeStrength20dPct": 16.312,
              "avgDollarVolume10d": 2087054281,
              "maxSelectedCorrelation": 0.396
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -3.321
            },
            "selectionPrice": 158.9600067138672,
            "invalidatedAt": "2026-10-26T13:30:00.000Z"
          },
          {
            "symbol": "MSTR",
            "quantScore": 1.16,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 150.13,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 141.89,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.709,
              "momentum20d": -9.653,
              "realizedVol10dAnnualized": 81.48,
              "volumeRatio": 0.873,
              "atrPct": 6.742,
              "gapPct": -0.94,
              "relativeStrength5dPct": 7.139,
              "relativeStrength20dPct": -8.713,
              "avgDollarVolume10d": 2814336804,
              "maxSelectedCorrelation": 0.693
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -0.167
            },
            "selectionPrice": 146.00999450683594,
            "invalidatedAt": "2026-10-26T13:30:00.000Z"
          },
          {
            "symbol": "LMT",
            "quantScore": 1.158,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 612.15,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 596.21,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.435,
              "momentum20d": 15.368,
              "realizedVol10dAnnualized": 38.08,
              "volumeRatio": 1.023,
              "atrPct": 2.729,
              "gapPct": -0.968,
              "relativeStrength5dPct": 9.865,
              "relativeStrength20dPct": 16.307,
              "avgDollarVolume10d": 925458746,
              "maxSelectedCorrelation": 0.547
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -0.038
            },
            "selectionPrice": 604.1799926757812,
            "triggeredAt": "2026-10-26T13:30:00.000Z",
            "invalidatedAt": "2026-11-04T15:30:00.000Z"
          },
          {
            "symbol": "SLB",
            "quantScore": 1.118,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 53.82,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 52.3,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.192,
              "momentum20d": 3.169,
              "realizedVol10dAnnualized": 41.16,
              "volumeRatio": 1.593,
              "atrPct": 2.945,
              "gapPct": 0.827,
              "relativeStrength5dPct": 7.622,
              "relativeStrength20dPct": 4.109,
              "avgDollarVolume10d": 619471802,
              "maxSelectedCorrelation": 0.572
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 2.891
            },
            "selectionPrice": 53.060001373291016,
            "invalidatedAt": "2026-10-26T13:30:00.000Z",
            "triggeredAt": "2026-10-27T13:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-26T17:20:58.865Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "LMT",
            "quantScore": 1.731,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 637.14,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 620.22,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 14.675,
              "momentum20d": 21.002,
              "realizedVol10dAnnualized": 38.85,
              "volumeRatio": 0.593,
              "atrPct": 2.83,
              "gapPct": 1.521,
              "relativeStrength5dPct": 14.674,
              "relativeStrength20dPct": 21.633,
              "avgDollarVolume10d": 976317019,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.249,
              "h4": -0.991,
              "d1": -1.318,
              "d3": 2.458
            },
            "selectionPrice": 628.6799926757812,
            "invalidatedAt": "2026-10-28T13:30:00.000Z",
            "triggeredAt": "2026-10-29T13:30:00.000Z"
          },
          {
            "symbol": "CRWD",
            "quantScore": 1.652,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 266.4,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 254.52,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 14.187,
              "momentum20d": 3.304,
              "realizedVol10dAnnualized": 65.8,
              "volumeRatio": 0.488,
              "atrPct": 5.098,
              "gapPct": 0.373,
              "relativeStrength5dPct": 14.186,
              "relativeStrength20dPct": 3.935,
              "avgDollarVolume10d": 2455102339,
              "maxSelectedCorrelation": 0.214
            },
            "outcomes": {
              "h1": -0.682,
              "h4": 0.171,
              "d1": 1.588,
              "d3": -1.306
            },
            "selectionPrice": 260.3999938964844,
            "triggeredAt": "2026-10-27T13:30:00.000Z",
            "invalidatedAt": "2026-10-29T13:30:00.000Z"
          },
          {
            "symbol": "TSLA",
            "quantScore": 1.305,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 403.43,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 390.31,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.828,
              "momentum20d": 6.654,
              "realizedVol10dAnnualized": 47.73,
              "volumeRatio": 0.851,
              "atrPct": 3.313,
              "gapPct": 3.157,
              "relativeStrength5dPct": 7.827,
              "relativeStrength20dPct": 7.285,
              "avgDollarVolume10d": 15056161064,
              "maxSelectedCorrelation": 0.405
            },
            "outcomes": {
              "h1": -0.11,
              "h4": 2.063,
              "d1": 2.969,
              "d3": 2.761
            },
            "selectionPrice": 396.9150085449219,
            "triggeredAt": "2026-10-27T13:30:00.000Z",
            "invalidatedAt": "2026-10-30T13:30:00.000Z"
          },
          {
            "symbol": "MSTR",
            "quantScore": 1.26,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 147.28,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 139.17,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.297,
              "momentum20d": -9.7,
              "realizedVol10dAnnualized": 81.75,
              "volumeRatio": 0.555,
              "atrPct": 7.033,
              "gapPct": -2.966,
              "relativeStrength5dPct": 5.296,
              "relativeStrength20dPct": -9.069,
              "avgDollarVolume10d": 2718509527,
              "maxSelectedCorrelation": 0.578
            },
            "outcomes": {
              "h1": -0.61,
              "h4": -0.354,
              "d1": -0.748,
              "d3": -0.078
            },
            "selectionPrice": 143.16000366210938,
            "invalidatedAt": "2026-10-27T13:30:00.000Z"
          },
          {
            "symbol": "NOW",
            "quantScore": 1.157,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 158.14,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 153.3,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.127,
              "momentum20d": 14.821,
              "realizedVol10dAnnualized": 44.87,
              "volumeRatio": 0.62,
              "atrPct": 3.976,
              "gapPct": -0.258,
              "relativeStrength5dPct": 7.126,
              "relativeStrength20dPct": 15.452,
              "avgDollarVolume10d": 2014140673,
              "maxSelectedCorrelation": 0.682
            },
            "outcomes": {
              "h1": 0.006,
              "h4": -1.75,
              "d1": -1.052,
              "d3": -30.099
            },
            "selectionPrice": 155.72000122070312,
            "triggeredAt": "2026-10-26T19:30:00.000Z",
            "invalidatedAt": "2026-10-27T13:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-27T16:46:11.087Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "PANW",
            "quantScore": 1.884,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 413.6,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 394.94,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 18.805,
              "momentum20d": 3.106,
              "realizedVol10dAnnualized": 66.63,
              "volumeRatio": 0.362,
              "atrPct": 4.78,
              "gapPct": 0.136,
              "relativeStrength5dPct": 18.75,
              "relativeStrength20dPct": 2.602,
              "avgDollarVolume10d": 2288867848,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.319,
              "h4": -1.039,
              "d1": -1.715,
              "d3": -10.354
            },
            "selectionPrice": 404.239990234375,
            "invalidatedAt": "2026-10-28T15:30:00.000Z",
            "triggeredAt": "2026-12-03T14:30:00.000Z"
          },
          {
            "symbol": "LMT",
            "quantScore": 1.673,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 637.3,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 620.14,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 14.581,
              "momentum20d": 21.351,
              "realizedVol10dAnnualized": 39.38,
              "volumeRatio": 0.472,
              "atrPct": 2.924,
              "gapPct": -1.305,
              "relativeStrength5dPct": 14.527,
              "relativeStrength20dPct": 20.847,
              "avgDollarVolume10d": 1083886572,
              "maxSelectedCorrelation": 0.135
            },
            "outcomes": {
              "h1": -0.016,
              "h4": -0.526,
              "d1": 0.267,
              "d3": 2.571
            },
            "selectionPrice": 628.7100219726562,
            "invalidatedAt": "2026-10-28T13:30:00.000Z",
            "triggeredAt": "2026-10-29T13:30:00.000Z"
          },
          {
            "symbol": "DELL",
            "quantScore": 1.419,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 518.82,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 487.34,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.996,
              "momentum20d": -7.425,
              "realizedVol10dAnnualized": 90.28,
              "volumeRatio": 0.725,
              "atrPct": 6.566,
              "gapPct": 1.479,
              "relativeStrength5dPct": 8.941,
              "relativeStrength20dPct": -7.929,
              "avgDollarVolume10d": 3791778354,
              "maxSelectedCorrelation": 0.6
            },
            "outcomes": {
              "h1": -0.293,
              "h4": -1.851,
              "d1": -1.835,
              "d3": -17.342
            },
            "selectionPrice": 503.2650146484375,
            "invalidatedAt": "2026-10-29T13:30:00.000Z"
          },
          {
            "symbol": "NOW",
            "quantScore": 1.004,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 158.56,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 153.94,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.487,
              "momentum20d": 18.866,
              "realizedVol10dAnnualized": 42.71,
              "volumeRatio": 0.45,
              "atrPct": 4.054,
              "gapPct": -1.315,
              "relativeStrength5dPct": 4.432,
              "relativeStrength20dPct": 18.362,
              "avgDollarVolume10d": 2019305656,
              "maxSelectedCorrelation": 0.258
            },
            "outcomes": {
              "h1": -0.068,
              "h4": -1.421,
              "d1": -3.293,
              "d3": -32.861
            },
            "selectionPrice": 156.26499938964844,
            "invalidatedAt": "2026-10-28T13:30:00.000Z"
          },
          {
            "symbol": "PLTR",
            "quantScore": 0.768,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 203.61,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 196.13,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 3.775,
              "momentum20d": 6.609,
              "realizedVol10dAnnualized": 53.95,
              "volumeRatio": 0.469,
              "atrPct": 4.572,
              "gapPct": -0.412,
              "relativeStrength5dPct": 3.72,
              "relativeStrength20dPct": 6.105,
              "avgDollarVolume10d": 4168153456,
              "maxSelectedCorrelation": 0.666
            },
            "outcomes": {
              "h1": 0.393,
              "h4": -2.186,
              "d1": -2.829,
              "d3": -7.387
            },
            "selectionPrice": 199.72999572753906,
            "invalidatedAt": "2026-10-28T13:30:00.000Z",
            "triggeredAt": "2026-12-18T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-28T12:48:39.723Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "CRWD",
            "quantScore": 1.858,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 274.23,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 261.81,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 17.878,
              "momentum20d": 3.383,
              "realizedVol10dAnnualized": 66.82,
              "volumeRatio": 0.738,
              "atrPct": 4.871,
              "gapPct": -0.569,
              "relativeStrength5dPct": 17.799,
              "relativeStrength20dPct": 2.854,
              "avgDollarVolume10d": 2650152169,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.743,
              "h4": -0.92,
              "d1": -2.263,
              "d3": -6.655
            },
            "selectionPrice": 268.0199890136719,
            "invalidatedAt": "2026-10-29T13:30:00.000Z",
            "triggeredAt": "2026-12-03T15:30:00.000Z"
          },
          {
            "symbol": "LMT",
            "quantScore": 1.6,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 631.94,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 614.04,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 13.537,
              "momentum20d": 20.245,
              "realizedVol10dAnnualized": 41.46,
              "volumeRatio": 1.072,
              "atrPct": 2.951,
              "gapPct": -1.305,
              "relativeStrength5dPct": 13.458,
              "relativeStrength20dPct": 19.716,
              "avgDollarVolume10d": 1151478629,
              "maxSelectedCorrelation": 0.283
            },
            "outcomes": {
              "h1": 0.912,
              "h4": 0.797,
              "d1": 3.551,
              "d3": 2.488
            },
            "selectionPrice": 622.989990234375,
            "triggeredAt": "2026-10-28T16:30:00.000Z",
            "invalidatedAt": "2026-10-28T13:30:00.000Z"
          },
          {
            "symbol": "DELL",
            "quantScore": 1.333,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 517.56,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 486.36,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.753,
              "momentum20d": -7.631,
              "realizedVol10dAnnualized": 89.69,
              "volumeRatio": 1.141,
              "atrPct": 6.581,
              "gapPct": 1.479,
              "relativeStrength5dPct": 8.674,
              "relativeStrength20dPct": -8.16,
              "avgDollarVolume10d": 3900570466,
              "maxSelectedCorrelation": 0.672
            },
            "outcomes": {
              "h1": 0.436,
              "h4": 0.016,
              "d1": -1.169,
              "d3": -15.344
            },
            "selectionPrice": 501.9599914550781,
            "invalidatedAt": "2026-10-29T13:30:00.000Z"
          },
          {
            "symbol": "NOW",
            "quantScore": 0.918,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 157.15,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 152.41,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 3.504,
              "momentum20d": 17.748,
              "realizedVol10dAnnualized": 44.26,
              "volumeRatio": 1.003,
              "atrPct": 4.093,
              "gapPct": -1.315,
              "relativeStrength5dPct": 3.425,
              "relativeStrength20dPct": 17.219,
              "avgDollarVolume10d": 2115319427,
              "maxSelectedCorrelation": 0.225
            },
            "outcomes": {
              "h1": -1.134,
              "h4": -1.899,
              "d1": -25.645,
              "d3": -29.524
            },
            "selectionPrice": 154.77999877929688,
            "invalidatedAt": "2026-10-28T13:30:00.000Z"
          },
          {
            "symbol": "SLB",
            "quantScore": 0.72,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 54.85,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 53.31,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.203,
              "momentum20d": 5.03,
              "realizedVol10dAnnualized": 40.87,
              "volumeRatio": 0.864,
              "atrPct": 2.856,
              "gapPct": 0.17,
              "relativeStrength5dPct": 8.124,
              "relativeStrength20dPct": 4.501,
              "avgDollarVolume10d": 663328538,
              "maxSelectedCorrelation": 0.54
            },
            "outcomes": {
              "h1": 0.974,
              "h4": 0.693,
              "d1": 0.937,
              "d3": 0.3
            },
            "selectionPrice": 54.08000183105469,
            "invalidatedAt": "2026-10-28T13:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-29T15:22:52.648Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "ORCL",
            "quantScore": 1.192,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 144.03,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 137.73,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 12.219,
              "momentum20d": 2.607,
              "realizedVol10dAnnualized": 64.6,
              "volumeRatio": 0.421,
              "atrPct": 5.351,
              "gapPct": -0.28,
              "relativeStrength5dPct": 11.46,
              "relativeStrength20dPct": 1.673,
              "avgDollarVolume10d": 4436802067,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -1.196,
              "h4": -0.007,
              "d1": -5.516,
              "d3": -10.856
            },
            "selectionPrice": 140.85000610351562,
            "invalidatedAt": "2026-10-29T16:30:00.000Z"
          },
          {
            "symbol": "LMT",
            "quantScore": 1.054,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 656.16,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 637.71,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.667,
              "momentum20d": 27.037,
              "realizedVol10dAnnualized": 41.17,
              "volumeRatio": 0.18,
              "atrPct": 3.063,
              "gapPct": 1.574,
              "relativeStrength5dPct": 8.908,
              "relativeStrength20dPct": 26.102,
              "avgDollarVolume10d": 1141776354,
              "maxSelectedCorrelation": 0.473
            },
            "outcomes": {
              "h1": 0.096,
              "h4": -0.449,
              "d1": -0.821,
              "d3": -1.566
            },
            "selectionPrice": 646.9349975585938,
            "triggeredAt": "2026-10-30T13:30:00.000Z",
            "invalidatedAt": "2026-10-30T14:30:00.000Z"
          },
          {
            "symbol": "KLAC",
            "quantScore": 1.026,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 173.9,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 165.53,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 14.804,
              "momentum20d": -12.935,
              "realizedVol10dAnnualized": 71.12,
              "volumeRatio": 0.369,
              "atrPct": 4.753,
              "gapPct": 2.066,
              "relativeStrength5dPct": 14.045,
              "relativeStrength20dPct": -13.87,
              "avgDollarVolume10d": 1961822316,
              "maxSelectedCorrelation": 0.478
            },
            "outcomes": {
              "h1": 0.285,
              "h4": -0.208,
              "d1": -5.051,
              "d3": -3.827
            },
            "selectionPrice": 169.72000122070312,
            "invalidatedAt": "2026-10-30T13:30:00.000Z"
          },
          {
            "symbol": "AMD",
            "quantScore": 0.998,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 585.61,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 559.83,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 12.756,
              "momentum20d": -6.382,
              "realizedVol10dAnnualized": 64.94,
              "volumeRatio": 0.312,
              "atrPct": 4.965,
              "gapPct": -2.842,
              "relativeStrength5dPct": 11.996,
              "relativeStrength20dPct": -7.317,
              "avgDollarVolume10d": 10394998621,
              "maxSelectedCorrelation": 0.753
            },
            "outcomes": {
              "h1": -0.67,
              "h4": -0.766,
              "d1": -11.997,
              "d3": -11.104
            },
            "selectionPrice": 573.010009765625,
            "invalidatedAt": "2026-10-30T13:30:00.000Z",
            "triggeredAt": "2026-11-12T15:30:00.000Z"
          },
          {
            "symbol": "LLY",
            "quantScore": 0.921,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1392.01,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1353.79,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.067,
              "momentum20d": 18.652,
              "realizedVol10dAnnualized": 40.17,
              "volumeRatio": 0.992,
              "atrPct": 3.201,
              "gapPct": 3.449,
              "relativeStrength5dPct": 4.308,
              "relativeStrength20dPct": 17.717,
              "avgDollarVolume10d": 3064515769,
              "maxSelectedCorrelation": 0.414
            },
            "outcomes": {
              "h1": -0.607,
              "h4": -0.113,
              "d1": 3.667,
              "d3": 2.466
            },
            "selectionPrice": 1373.47998046875,
            "triggeredAt": "2026-10-30T13:30:00.000Z",
            "invalidatedAt": "2026-11-06T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-30T17:11:12.801Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "LLY",
            "quantScore": 1.24,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1441.28,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1400.06,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.56,
              "momentum20d": 23.553,
              "realizedVol10dAnnualized": 41.87,
              "volumeRatio": 0.999,
              "atrPct": 3.396,
              "gapPct": 4.013,
              "relativeStrength5dPct": 12.164,
              "relativeStrength20dPct": 24.68,
              "avgDollarVolume10d": 3498685680,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.939,
              "h4": -0.995,
              "d1": -0.995,
              "d3": -0.7
            },
            "selectionPrice": 1420.6700439453125,
            "invalidatedAt": "2026-11-02T14:30:00.000Z",
            "triggeredAt": "2026-11-04T14:30:00.000Z"
          },
          {
            "symbol": "GM",
            "quantScore": 1.106,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 89.06,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 85.88,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 15.213,
              "momentum20d": 10.289,
              "realizedVol10dAnnualized": 52.55,
              "volumeRatio": 0.493,
              "atrPct": 3.338,
              "gapPct": -0.251,
              "relativeStrength5dPct": 15.817,
              "relativeStrength20dPct": 11.416,
              "avgDollarVolume10d": 855815877,
              "maxSelectedCorrelation": 0.199
            },
            "outcomes": {
              "h1": 0.287,
              "h4": 2.528,
              "d1": 2.528,
              "d3": 2.397
            },
            "selectionPrice": 87.48999786376953,
            "triggeredAt": "2026-11-02T14:30:00.000Z",
            "invalidatedAt": "2026-11-16T14:30:00.000Z"
          },
          {
            "symbol": "LMT",
            "quantScore": 0.754,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 649.53,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 631.15,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.985,
              "momentum20d": 26.675,
              "realizedVol10dAnnualized": 41.42,
              "volumeRatio": 0.333,
              "atrPct": 3.26,
              "gapPct": 0.987,
              "relativeStrength5dPct": 6.589,
              "relativeStrength20dPct": 27.802,
              "avgDollarVolume10d": 1177317519,
              "maxSelectedCorrelation": 0.148
            },
            "outcomes": {
              "h1": 0.067,
              "h4": -0.207,
              "d1": -0.207,
              "d3": 0.568
            },
            "selectionPrice": 640.3400268554688,
            "invalidatedAt": "2026-11-02T14:30:00.000Z"
          },
          {
            "symbol": "TSLA",
            "quantScore": 0.702,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 404.75,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 393.25,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.195,
              "momentum20d": 12.677,
              "realizedVol10dAnnualized": 41.56,
              "volumeRatio": 0.594,
              "atrPct": 3.604,
              "gapPct": -2.544,
              "relativeStrength5dPct": 7.799,
              "relativeStrength20dPct": 13.804,
              "avgDollarVolume10d": 15383219326,
              "maxSelectedCorrelation": 0.404
            },
            "outcomes": {
              "h1": 0.79,
              "h4": 4.028,
              "d1": 4.028,
              "d3": 3.343
            },
            "selectionPrice": 398.93499755859375,
            "triggeredAt": "2026-11-02T14:30:00.000Z",
            "invalidatedAt": "2026-11-04T14:30:00.000Z"
          },
          {
            "symbol": "KLAC",
            "quantScore": 0.618,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 162.49,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 154.99,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.017,
              "momentum20d": -20.761,
              "realizedVol10dAnnualized": 68.11,
              "volumeRatio": 0.607,
              "atrPct": 5.204,
              "gapPct": -4.857,
              "relativeStrength5dPct": 9.621,
              "relativeStrength20dPct": -19.634,
              "avgDollarVolume10d": 1904637749,
              "maxSelectedCorrelation": 0.55
            },
            "outcomes": {
              "h1": 0.701,
              "h4": 3.149,
              "d1": 3.149,
              "d3": 0.089
            },
            "selectionPrice": 158.7100067138672,
            "invalidatedAt": "2026-11-02T19:30:00.000Z",
            "triggeredAt": "2026-11-11T15:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-10-31T13:07:20.501Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "LLY",
            "quantScore": 1.276,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1437.96,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1397.12,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.314,
              "momentum20d": 23.28,
              "realizedVol10dAnnualized": 41.58,
              "volumeRatio": 2.073,
              "atrPct": 3.403,
              "gapPct": 4.013,
              "relativeStrength5dPct": 11.873,
              "relativeStrength20dPct": 24.363,
              "avgDollarVolume10d": 3878332845,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 0.963
            },
            "selectionPrice": 1417.5400390625,
            "invalidatedAt": "2026-11-02T14:30:00.000Z",
            "triggeredAt": "2026-11-04T14:30:00.000Z"
          },
          {
            "symbol": "GM",
            "quantScore": 1.165,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 88.99,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 85.81,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 15.121,
              "momentum20d": 10.2,
              "realizedVol10dAnnualized": 52.49,
              "volumeRatio": 1.321,
              "atrPct": 3.378,
              "gapPct": -0.245,
              "relativeStrength5dPct": 15.68,
              "relativeStrength20dPct": 11.283,
              "avgDollarVolume10d": 919179698,
              "maxSelectedCorrelation": 0.195
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -1.074
            },
            "selectionPrice": 87.4000015258789,
            "triggeredAt": "2026-11-02T14:30:00.000Z",
            "invalidatedAt": "2026-11-16T14:30:00.000Z"
          },
          {
            "symbol": "LMT",
            "quantScore": 0.727,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 646.25,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 627.65,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.424,
              "momentum20d": 26.004,
              "realizedVol10dAnnualized": 42.14,
              "volumeRatio": 0.898,
              "atrPct": 3.278,
              "gapPct": 0.987,
              "relativeStrength5dPct": 5.983,
              "relativeStrength20dPct": 27.086,
              "avgDollarVolume10d": 1246141743,
              "maxSelectedCorrelation": 0.139
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 1.004
            },
            "selectionPrice": 636.9500122070312,
            "triggeredAt": "2026-11-03T15:30:00.000Z",
            "invalidatedAt": "2026-11-04T14:30:00.000Z"
          },
          {
            "symbol": "KLAC",
            "quantScore": 0.7,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 161.69,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 154.13,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.447,
              "momentum20d": -21.175,
              "realizedVol10dAnnualized": 69.04,
              "volumeRatio": 1.924,
              "atrPct": 5.347,
              "gapPct": -4.712,
              "relativeStrength5dPct": 9.006,
              "relativeStrength20dPct": -20.093,
              "avgDollarVolume10d": 2137719307,
              "maxSelectedCorrelation": 0.312
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -3.612
            },
            "selectionPrice": 157.91000366210938,
            "triggeredAt": "2026-11-02T14:30:00.000Z",
            "invalidatedAt": "2026-11-02T19:30:00.000Z"
          },
          {
            "symbol": "TSLA",
            "quantScore": 0.691,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 405.53,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 394.09,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.412,
              "momentum20d": 12.906,
              "realizedVol10dAnnualized": 41.3,
              "volumeRatio": 1.087,
              "atrPct": 3.597,
              "gapPct": -2.499,
              "relativeStrength5dPct": 7.972,
              "relativeStrength20dPct": 13.988,
              "avgDollarVolume10d": 16180942301,
              "maxSelectedCorrelation": 0.547
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -2.264
            },
            "selectionPrice": 399.80999755859375,
            "triggeredAt": "2026-11-02T14:30:00.000Z",
            "invalidatedAt": "2026-11-04T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-01T16:25:35.795Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "LLY",
            "quantScore": 1.276,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1437.96,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1397.12,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.314,
              "momentum20d": 23.28,
              "realizedVol10dAnnualized": 41.58,
              "volumeRatio": 2.073,
              "atrPct": 3.403,
              "gapPct": 4.013,
              "relativeStrength5dPct": 11.873,
              "relativeStrength20dPct": 24.363,
              "avgDollarVolume10d": 3878332845,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -0.249,
              "d3": 1.464
            },
            "selectionPrice": 1417.5400390625,
            "invalidatedAt": "2026-11-02T14:30:00.000Z",
            "triggeredAt": "2026-11-04T14:30:00.000Z"
          },
          {
            "symbol": "GM",
            "quantScore": 1.165,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 88.99,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 85.81,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 15.121,
              "momentum20d": 10.2,
              "realizedVol10dAnnualized": 52.49,
              "volumeRatio": 1.321,
              "atrPct": 3.378,
              "gapPct": -0.245,
              "relativeStrength5dPct": 15.68,
              "relativeStrength20dPct": 11.283,
              "avgDollarVolume10d": 919179698,
              "maxSelectedCorrelation": 0.195
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -0.341,
              "d3": 4.132
            },
            "selectionPrice": 87.4000015258789,
            "triggeredAt": "2026-11-02T14:30:00.000Z",
            "invalidatedAt": "2026-11-16T14:30:00.000Z"
          },
          {
            "symbol": "LMT",
            "quantScore": 0.727,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 646.25,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 627.65,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.424,
              "momentum20d": 26.004,
              "realizedVol10dAnnualized": 42.14,
              "volumeRatio": 0.898,
              "atrPct": 3.278,
              "gapPct": 0.987,
              "relativeStrength5dPct": 5.983,
              "relativeStrength20dPct": 27.086,
              "avgDollarVolume10d": 1246141743,
              "maxSelectedCorrelation": 0.139
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0.453,
              "d3": -6.73
            },
            "selectionPrice": 636.9500122070312,
            "triggeredAt": "2026-11-03T15:30:00.000Z",
            "invalidatedAt": "2026-11-04T14:30:00.000Z"
          },
          {
            "symbol": "KLAC",
            "quantScore": 0.7,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 161.69,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 154.13,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.447,
              "momentum20d": -21.175,
              "realizedVol10dAnnualized": 69.04,
              "volumeRatio": 1.924,
              "atrPct": 5.347,
              "gapPct": -4.712,
              "relativeStrength5dPct": 9.006,
              "relativeStrength20dPct": -20.093,
              "avgDollarVolume10d": 2137719307,
              "maxSelectedCorrelation": 0.312
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -1.891,
              "d3": -6.009
            },
            "selectionPrice": 157.91000366210938,
            "triggeredAt": "2026-11-02T14:30:00.000Z",
            "invalidatedAt": "2026-11-02T19:30:00.000Z"
          },
          {
            "symbol": "TSLA",
            "quantScore": 0.691,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 405.53,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 394.09,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.412,
              "momentum20d": 12.906,
              "realizedVol10dAnnualized": 41.3,
              "volumeRatio": 1.087,
              "atrPct": 3.597,
              "gapPct": -2.499,
              "relativeStrength5dPct": 7.972,
              "relativeStrength20dPct": 13.988,
              "avgDollarVolume10d": 16180942301,
              "maxSelectedCorrelation": 0.547
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -0.358,
              "d3": -5.565
            },
            "selectionPrice": 399.80999755859375,
            "triggeredAt": "2026-11-02T14:30:00.000Z",
            "invalidatedAt": "2026-11-04T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-02T21:21:56.888Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "RIVN",
            "quantScore": 1.239,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 13.47,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 12.91,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 15.398,
              "momentum20d": -7.762,
              "realizedVol10dAnnualized": 60.97,
              "volumeRatio": 1.673,
              "atrPct": 4.481,
              "gapPct": 4.852,
              "relativeStrength5dPct": 17.125,
              "relativeStrength20dPct": -5.49,
              "avgDollarVolume10d": 457681103,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 5.807,
              "d3": 0.45
            },
            "selectionPrice": 13.1899995803833,
            "triggeredAt": "2026-11-03T14:30:00.000Z",
            "invalidatedAt": "2026-11-05T14:30:00.000Z"
          },
          {
            "symbol": "GM",
            "quantScore": 1.123,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 91.58,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 88.3,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 17.861,
              "momentum20d": 14.91,
              "realizedVol10dAnnualized": 52.61,
              "volumeRatio": 0.852,
              "atrPct": 3.315,
              "gapPct": 1.259,
              "relativeStrength5dPct": 19.589,
              "relativeStrength20dPct": 17.182,
              "avgDollarVolume10d": 949586321,
              "maxSelectedCorrelation": 0.237
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 3.539,
              "d3": -0.226
            },
            "selectionPrice": 89.94000244140625,
            "invalidatedAt": "2026-11-03T16:30:00.000Z",
            "triggeredAt": "2026-11-04T14:30:00.000Z"
          },
          {
            "symbol": "LLY",
            "quantScore": 0.957,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1430.75,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1391.23,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.308,
              "momentum20d": 23.462,
              "realizedVol10dAnnualized": 40.42,
              "volumeRatio": 1.029,
              "atrPct": 3.445,
              "gapPct": -1.721,
              "relativeStrength5dPct": 12.035,
              "relativeStrength20dPct": 25.735,
              "avgDollarVolume10d": 4037757671,
              "maxSelectedCorrelation": 0.1
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -1.053,
              "d3": -3.945
            },
            "selectionPrice": 1410.989990234375,
            "triggeredAt": "2026-11-03T14:30:00.000Z",
            "invalidatedAt": "2026-11-05T16:30:00.000Z"
          },
          {
            "symbol": "LOW",
            "quantScore": 0.788,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 220.93,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 215.37,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.054,
              "momentum20d": 20.658,
              "realizedVol10dAnnualized": 36.8,
              "volumeRatio": 1.108,
              "atrPct": 2.537,
              "gapPct": 1.401,
              "relativeStrength5dPct": 11.782,
              "relativeStrength20dPct": 22.931,
              "avgDollarVolume10d": 706238572,
              "maxSelectedCorrelation": 0.671
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 4.803,
              "d3": 5.552
            },
            "selectionPrice": 218.14999389648438,
            "invalidatedAt": "2026-11-03T14:30:00.000Z",
            "triggeredAt": "2026-11-04T14:30:00.000Z"
          },
          {
            "symbol": "GE",
            "quantScore": 0.586,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 320.85,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 310.71,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.482,
              "momentum20d": 2.009,
              "realizedVol10dAnnualized": 46.37,
              "volumeRatio": 0.797,
              "atrPct": 3.441,
              "gapPct": 2.452,
              "relativeStrength5dPct": 11.21,
              "relativeStrength20dPct": 4.282,
              "avgDollarVolume10d": 2039480627,
              "maxSelectedCorrelation": 0.738
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -0.008,
              "d3": 0.702
            },
            "selectionPrice": 315.7799987792969,
            "triggeredAt": "2026-11-03T14:30:00.000Z",
            "invalidatedAt": "2026-11-20T19:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-03T18:02:39.669Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "LLY",
            "quantScore": 1.002,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1438.56,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1400.36,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.73,
              "momentum20d": 24.174,
              "realizedVol10dAnnualized": 38.84,
              "volumeRatio": 0.321,
              "atrPct": 3.39,
              "gapPct": -0.805,
              "relativeStrength5dPct": 12.518,
              "relativeStrength20dPct": 26.617,
              "avgDollarVolume10d": 3870977606,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.599,
              "h4": -0.782,
              "d1": 0.263,
              "d3": -3.752
            },
            "selectionPrice": 1419.5301513671875,
            "triggeredAt": "2026-11-04T14:30:00.000Z",
            "invalidatedAt": "2026-11-05T16:30:00.000Z"
          },
          {
            "symbol": "SHOP",
            "quantScore": 0.9,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 150.46,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 146.88,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -10.337,
              "momentum20d": -7.145,
              "realizedVol10dAnnualized": 34.76,
              "volumeRatio": 2.135,
              "atrPct": 5.997,
              "gapPct": -12.806,
              "relativeStrength5dPct": -8.549,
              "relativeStrength20dPct": -4.702,
              "avgDollarVolume10d": 1251656089,
              "maxSelectedCorrelation": 0.354
            },
            "outcomes": {
              "h1": -1.019,
              "h4": 2.504,
              "d1": 4.382,
              "d3": 2.545
            },
            "selectionPrice": 148.55499267578125,
            "invalidatedAt": "2026-11-03T18:30:00.000Z",
            "triggeredAt": "2026-11-04T15:30:00.000Z"
          },
          {
            "symbol": "RIVN",
            "quantScore": 0.8,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 13.52,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 12.96,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 12.014,
              "momentum20d": -9.315,
              "realizedVol10dAnnualized": 60.99,
              "volumeRatio": 0.321,
              "atrPct": 4.474,
              "gapPct": 1.744,
              "relativeStrength5dPct": 13.801,
              "relativeStrength20dPct": -6.872,
              "avgDollarVolume10d": 455282809,
              "maxSelectedCorrelation": 0.318
            },
            "outcomes": {
              "h1": -0.113,
              "h4": 6.245,
              "d1": 5.681,
              "d3": 1.354
            },
            "selectionPrice": 13.239999771118164,
            "triggeredAt": "2026-11-04T14:30:00.000Z",
            "invalidatedAt": "2026-11-05T14:30:00.000Z"
          },
          {
            "symbol": "LOW",
            "quantScore": 0.689,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 216.27,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 210.35,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.634,
              "momentum20d": 18.835,
              "realizedVol10dAnnualized": 40,
              "volumeRatio": 0.262,
              "atrPct": 2.652,
              "gapPct": -1.077,
              "relativeStrength5dPct": 9.422,
              "relativeStrength20dPct": 21.278,
              "avgDollarVolume10d": 643854785,
              "maxSelectedCorrelation": 0.657
            },
            "outcomes": {
              "h1": -0.363,
              "h4": 4.897,
              "d1": 6.748,
              "d3": 5.582
            },
            "selectionPrice": 213.3094940185547,
            "triggeredAt": "2026-11-04T14:30:00.000Z",
            "invalidatedAt": "2026-12-31T17:30:00.000Z"
          },
          {
            "symbol": "ORCL",
            "quantScore": 0.673,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 131.58,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 123.68,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -2.222,
              "momentum20d": -10.423,
              "realizedVol10dAnnualized": 89.37,
              "volumeRatio": 0.949,
              "atrPct": 6.195,
              "gapPct": 2.332,
              "relativeStrength5dPct": -0.434,
              "relativeStrength20dPct": -7.98,
              "avgDollarVolume10d": 5091110815,
              "maxSelectedCorrelation": 0.589
            },
            "outcomes": {
              "h1": 0.756,
              "h4": 2.066,
              "d1": 0.867,
              "d3": -7.678
            },
            "selectionPrice": 127.5250015258789,
            "invalidatedAt": "2026-11-04T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-04T18:22:53.847Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "RIVN",
            "quantScore": 0.944,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 14.36,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 13.73,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 20.344,
              "momentum20d": -3.211,
              "realizedVol10dAnnualized": 65.18,
              "volumeRatio": 0.602,
              "atrPct": 4.422,
              "gapPct": 3.01,
              "relativeStrength5dPct": 20.877,
              "relativeStrength20dPct": -1.812,
              "avgDollarVolume10d": 513688342,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.464,
              "h4": -8.098,
              "d1": -6.707,
              "d3": -0.397
            },
            "selectionPrice": 14.045000076293945,
            "invalidatedAt": "2026-11-05T14:30:00.000Z"
          },
          {
            "symbol": "LOW",
            "quantScore": 0.943,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 231.83,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 224.24,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 14.937,
              "momentum20d": 24.155,
              "realizedVol10dAnnualized": 48,
              "volumeRatio": 0.723,
              "atrPct": 2.685,
              "gapPct": 4.462,
              "relativeStrength5dPct": 15.47,
              "relativeStrength20dPct": 25.554,
              "avgDollarVolume10d": 731282694,
              "maxSelectedCorrelation": 0.357
            },
            "outcomes": {
              "h1": 0.464,
              "h4": 0.801,
              "d1": -0.653,
              "d3": -0.131
            },
            "selectionPrice": 228.03500366210938,
            "triggeredAt": "2026-11-05T14:30:00.000Z",
            "invalidatedAt": "2026-11-06T14:30:00.000Z"
          },
          {
            "symbol": "ISRG",
            "quantScore": 0.88,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 493.64,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 475.37,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.079,
              "momentum20d": 19.702,
              "realizedVol10dAnnualized": 54.43,
              "volumeRatio": 1.078,
              "atrPct": 3.345,
              "gapPct": 4.138,
              "relativeStrength5dPct": 9.612,
              "relativeStrength20dPct": 21.101,
              "avgDollarVolume10d": 1261298846,
              "maxSelectedCorrelation": 0.596
            },
            "outcomes": {
              "h1": 0.112,
              "h4": -1.184,
              "d1": -3.934,
              "d3": -5.639
            },
            "selectionPrice": 484.6300048828125,
            "invalidatedAt": "2026-11-05T15:30:00.000Z"
          },
          {
            "symbol": "LLY",
            "quantScore": 0.652,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1440.46,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1403.21,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.365,
              "momentum20d": 22.838,
              "realizedVol10dAnnualized": 37.8,
              "volumeRatio": 0.492,
              "atrPct": 3.271,
              "gapPct": 2.173,
              "relativeStrength5dPct": 10.899,
              "relativeStrength20dPct": 24.237,
              "avgDollarVolume10d": 4100151591,
              "maxSelectedCorrelation": 0.516
            },
            "outcomes": {
              "h1": -0.076,
              "h4": 1.342,
              "d1": -2.453,
              "d3": -1.574
            },
            "selectionPrice": 1421.8399658203125,
            "triggeredAt": "2026-11-05T14:30:00.000Z",
            "invalidatedAt": "2026-11-05T16:30:00.000Z"
          },
          {
            "symbol": "NEE",
            "quantScore": 0.631,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 89.56,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 87.56,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.306,
              "momentum20d": 13.713,
              "realizedVol10dAnnualized": 32.73,
              "volumeRatio": 1.208,
              "atrPct": 2.131,
              "gapPct": 3.723,
              "relativeStrength5dPct": 9.84,
              "relativeStrength20dPct": 15.112,
              "avgDollarVolume10d": 1155027571,
              "maxSelectedCorrelation": 0.786
            },
            "outcomes": {
              "h1": -0.124,
              "h4": 0.638,
              "d1": -0.768,
              "d3": -1.42
            },
            "selectionPrice": 88.57499694824219,
            "triggeredAt": "2026-11-05T14:30:00.000Z",
            "invalidatedAt": "2026-11-06T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-05T12:45:13.617Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "LOW",
            "quantScore": 1.029,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 233.34,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 225.42,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 15.615,
              "momentum20d": 24.887,
              "realizedVol10dAnnualized": 49.83,
              "volumeRatio": 1.461,
              "atrPct": 2.679,
              "gapPct": 4.462,
              "relativeStrength5dPct": 16.327,
              "relativeStrength20dPct": 26.463,
              "avgDollarVolume10d": 792659308,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": -1.203,
              "d1": -1.955,
              "d3": -0.925
            },
            "selectionPrice": 229.3800048828125,
            "triggeredAt": "2026-11-05T14:30:00.000Z",
            "invalidatedAt": "2026-11-06T14:30:00.000Z"
          },
          {
            "symbol": "RIVN",
            "quantScore": 0.916,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 14.38,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 13.74,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 20.48,
              "momentum20d": -3.101,
              "realizedVol10dAnnualized": 65.39,
              "volumeRatio": 0.918,
              "atrPct": 4.417,
              "gapPct": 3.085,
              "relativeStrength5dPct": 21.192,
              "relativeStrength20dPct": -1.525,
              "avgDollarVolume10d": 534915106,
              "maxSelectedCorrelation": 0.37
            },
            "outcomes": {
              "h1": 0,
              "h4": 0.759,
              "d1": 4.076,
              "d3": 8.38
            },
            "selectionPrice": 14.0600004196167,
            "invalidatedAt": "2026-11-05T14:30:00.000Z"
          },
          {
            "symbol": "ISRG",
            "quantScore": 0.87,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 490.83,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 473.37,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.537,
              "momentum20d": 19.108,
              "realizedVol10dAnnualized": 52.27,
              "volumeRatio": 1.889,
              "atrPct": 3.366,
              "gapPct": 4.138,
              "relativeStrength5dPct": 9.249,
              "relativeStrength20dPct": 20.684,
              "avgDollarVolume10d": 1356508892,
              "maxSelectedCorrelation": 0.619
            },
            "outcomes": {
              "h1": 0,
              "h4": -3.278,
              "d1": -4.352,
              "d3": -4.508
            },
            "selectionPrice": 482.1000061035156,
            "invalidatedAt": "2026-11-05T15:30:00.000Z"
          },
          {
            "symbol": "LLY",
            "quantScore": 0.653,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1436.6,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1399.38,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.067,
              "momentum20d": 22.506,
              "realizedVol10dAnnualized": 37.87,
              "volumeRatio": 0.997,
              "atrPct": 3.279,
              "gapPct": 2.173,
              "relativeStrength5dPct": 10.779,
              "relativeStrength20dPct": 24.082,
              "avgDollarVolume10d": 4362729803,
              "maxSelectedCorrelation": 0.473
            },
            "outcomes": {
              "h1": 0,
              "h4": -3.639,
              "d1": -5.175,
              "d3": -2.878
            },
            "selectionPrice": 1417.989990234375,
            "triggeredAt": "2026-11-05T14:30:00.000Z",
            "invalidatedAt": "2026-11-05T16:30:00.000Z"
          },
          {
            "symbol": "NEE",
            "quantScore": 0.631,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 89.44,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 87.46,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.171,
              "momentum20d": 13.572,
              "realizedVol10dAnnualized": 32.35,
              "volumeRatio": 2.001,
              "atrPct": 2.147,
              "gapPct": 3.723,
              "relativeStrength5dPct": 9.883,
              "relativeStrength20dPct": 15.148,
              "avgDollarVolume10d": 1250210634,
              "maxSelectedCorrelation": 0.791
            },
            "outcomes": {
              "h1": 0,
              "h4": -0.814,
              "d1": -1.555,
              "d3": -2.045
            },
            "selectionPrice": 88.44999694824219,
            "triggeredAt": "2026-11-05T14:30:00.000Z",
            "invalidatedAt": "2026-11-06T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-06T15:32:51.744Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "ABNB",
            "quantScore": 1.61,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 189.13,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 181.35,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 12.683,
              "momentum20d": 13.484,
              "realizedVol10dAnnualized": 60.54,
              "volumeRatio": 0.639,
              "atrPct": 3.596,
              "gapPct": 12.649,
              "relativeStrength5dPct": 15.032,
              "relativeStrength20dPct": 18.13,
              "avgDollarVolume10d": 791513168,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0.186,
              "h4": -0.179,
              "d1": 0.588,
              "d3": 2.122
            },
            "selectionPrice": 185.3300018310547,
            "triggeredAt": "2026-11-06T16:30:00.000Z",
            "invalidatedAt": "2026-11-11T14:30:00.000Z"
          },
          {
            "symbol": "LOW",
            "quantScore": 0.734,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 229.43,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 222.22,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.015,
              "momentum20d": 19.58,
              "realizedVol10dAnnualized": 46.09,
              "volumeRatio": 0.114,
              "atrPct": 2.991,
              "gapPct": -3.036,
              "relativeStrength5dPct": 10.364,
              "relativeStrength20dPct": 24.227,
              "avgDollarVolume10d": 749203867,
              "maxSelectedCorrelation": 0.472
            },
            "outcomes": {
              "h1": 0.276,
              "h4": -0.078,
              "d1": 1.455,
              "d3": 3.085
            },
            "selectionPrice": 225.8350067138672,
            "triggeredAt": "2026-11-09T14:30:00.000Z",
            "invalidatedAt": "2026-11-17T14:30:00.000Z"
          },
          {
            "symbol": "RIVN",
            "quantScore": 0.659,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 13.64,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 13.01,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.552,
              "momentum20d": -7.038,
              "realizedVol10dAnnualized": 68.48,
              "volumeRatio": 0.121,
              "atrPct": 4.914,
              "gapPct": 0.828,
              "relativeStrength5dPct": 11.901,
              "relativeStrength20dPct": -2.391,
              "avgDollarVolume10d": 508461521,
              "maxSelectedCorrelation": 0.51
            },
            "outcomes": {
              "h1": -0.704,
              "h4": 0.852,
              "d1": 3.402,
              "d3": 2.963
            },
            "selectionPrice": 13.329999923706055,
            "triggeredAt": "2026-11-06T20:30:00.000Z",
            "invalidatedAt": "2026-11-12T14:30:00.000Z"
          },
          {
            "symbol": "ISRG",
            "quantScore": 0.637,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 467.21,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 449.82,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.135,
              "momentum20d": 10.376,
              "realizedVol10dAnnualized": 54.75,
              "volumeRatio": 0.129,
              "atrPct": 3.838,
              "gapPct": -2.567,
              "relativeStrength5dPct": 8.484,
              "relativeStrength20dPct": 15.023,
              "avgDollarVolume10d": 1262469739,
              "maxSelectedCorrelation": 0.76
            },
            "outcomes": {
              "h1": -0.552,
              "h4": -0.977,
              "d1": -0.04,
              "d3": 0.996
            },
            "selectionPrice": 458.6449890136719,
            "invalidatedAt": "2026-11-10T14:30:00.000Z"
          },
          {
            "symbol": "AMZN",
            "quantScore": 0.612,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 266.29,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 258.56,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.185,
              "momentum20d": 3.293,
              "realizedVol10dAnnualized": 42.46,
              "volumeRatio": 0.144,
              "atrPct": 3.704,
              "gapPct": -0.154,
              "relativeStrength5dPct": 11.533,
              "relativeStrength20dPct": 7.939,
              "avgDollarVolume10d": 15165901666,
              "maxSelectedCorrelation": 0.688
            },
            "outcomes": {
              "h1": 0,
              "h4": -1.106,
              "d1": 2.545,
              "d3": 2.54
            },
            "selectionPrice": 262.4649963378906,
            "triggeredAt": "2026-11-09T14:30:00.000Z",
            "invalidatedAt": "2026-11-16T16:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-07T13:41:40.489Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "ABNB",
            "quantScore": 2.029,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 194.63,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 185.35,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 15.573,
              "momentum20d": 16.394,
              "realizedVol10dAnnualized": 70.55,
              "volumeRatio": 2.221,
              "atrPct": 3.506,
              "gapPct": 12.352,
              "relativeStrength5dPct": 18.276,
              "relativeStrength20dPct": 21.387,
              "avgDollarVolume10d": 985217872,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -2.105
            },
            "selectionPrice": 189.99000549316406,
            "triggeredAt": "2026-11-09T14:30:00.000Z",
            "invalidatedAt": "2026-11-10T17:30:00.000Z"
          },
          {
            "symbol": "LOW",
            "quantScore": 0.827,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 228.19,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 220.91,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.404,
              "momentum20d": 18.904,
              "realizedVol10dAnnualized": 46.76,
              "volumeRatio": 0.834,
              "atrPct": 3.008,
              "gapPct": -3.036,
              "relativeStrength5dPct": 10.108,
              "relativeStrength20dPct": 23.897,
              "avgDollarVolume10d": 813457087,
              "maxSelectedCorrelation": 0.312
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 0.417
            },
            "selectionPrice": 224.5500030517578,
            "triggeredAt": "2026-11-09T14:30:00.000Z",
            "invalidatedAt": "2026-11-17T14:30:00.000Z"
          },
          {
            "symbol": "RIVN",
            "quantScore": 0.733,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 13.93,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 13.29,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.924,
              "momentum20d": -5.024,
              "realizedVol10dAnnualized": 68.42,
              "volumeRatio": 0.412,
              "atrPct": 4.912,
              "gapPct": 0.903,
              "relativeStrength5dPct": 14.628,
              "relativeStrength20dPct": -0.032,
              "avgDollarVolume10d": 539167214,
              "maxSelectedCorrelation": 0.466
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 1.007
            },
            "selectionPrice": 13.609999656677246,
            "triggeredAt": "2026-11-09T14:30:00.000Z",
            "invalidatedAt": "2026-11-12T14:30:00.000Z"
          },
          {
            "symbol": "GE",
            "quantScore": 0.707,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 328.37,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 318.11,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.104,
              "momentum20d": 5.765,
              "realizedVol10dAnnualized": 45.79,
              "volumeRatio": 0.935,
              "atrPct": 3.943,
              "gapPct": 0.743,
              "relativeStrength5dPct": 9.807,
              "relativeStrength20dPct": 10.758,
              "avgDollarVolume10d": 1900835389,
              "maxSelectedCorrelation": 0.489
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 0.42
            },
            "selectionPrice": 323.239990234375,
            "triggeredAt": "2026-11-09T14:30:00.000Z",
            "invalidatedAt": "2026-11-19T19:30:00.000Z"
          },
          {
            "symbol": "ISRG",
            "quantScore": 0.569,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 461.64,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 443.96,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.812,
              "momentum20d": 9.001,
              "realizedVol10dAnnualized": 56.35,
              "volumeRatio": 0.579,
              "atrPct": 3.974,
              "gapPct": -2.459,
              "relativeStrength5dPct": 7.516,
              "relativeStrength20dPct": 13.993,
              "avgDollarVolume10d": 1322352556,
              "maxSelectedCorrelation": 0.769
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -1.697
            },
            "selectionPrice": 452.79998779296875,
            "triggeredAt": "2026-11-09T16:30:00.000Z",
            "invalidatedAt": "2026-11-11T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-08T14:32:17.729Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "ABNB",
            "quantScore": 2.027,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 194.63,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 185.35,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 15.573,
              "momentum20d": 16.394,
              "realizedVol10dAnnualized": 70.55,
              "volumeRatio": 2.221,
              "atrPct": 3.506,
              "gapPct": 12.352,
              "relativeStrength5dPct": 18.276,
              "relativeStrength20dPct": 21.387,
              "avgDollarVolume10d": 985217872,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0.823,
              "d3": -6.011
            },
            "selectionPrice": 189.99000549316406,
            "triggeredAt": "2026-11-09T14:30:00.000Z",
            "invalidatedAt": "2026-11-10T17:30:00.000Z"
          },
          {
            "symbol": "LOW",
            "quantScore": 0.829,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 228.19,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 220.91,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.404,
              "momentum20d": 18.904,
              "realizedVol10dAnnualized": 46.76,
              "volumeRatio": 0.834,
              "atrPct": 3.008,
              "gapPct": -3.036,
              "relativeStrength5dPct": 10.108,
              "relativeStrength20dPct": 23.897,
              "avgDollarVolume10d": 813457087,
              "maxSelectedCorrelation": 0.312
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0.805,
              "d3": 0.107
            },
            "selectionPrice": 224.5500030517578,
            "triggeredAt": "2026-11-09T14:30:00.000Z",
            "invalidatedAt": "2026-11-17T14:30:00.000Z"
          },
          {
            "symbol": "RIVN",
            "quantScore": 0.736,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 13.93,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 13.29,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.924,
              "momentum20d": -5.024,
              "realizedVol10dAnnualized": 68.42,
              "volumeRatio": 0.412,
              "atrPct": 4.912,
              "gapPct": 0.903,
              "relativeStrength5dPct": 14.628,
              "relativeStrength20dPct": -0.032,
              "avgDollarVolume10d": 539167214,
              "maxSelectedCorrelation": 0.466
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -0.174,
              "d3": -2.61
            },
            "selectionPrice": 13.609999656677246,
            "triggeredAt": "2026-11-09T14:30:00.000Z",
            "invalidatedAt": "2026-11-12T14:30:00.000Z"
          },
          {
            "symbol": "GE",
            "quantScore": 0.708,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 328.37,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 318.11,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.104,
              "momentum20d": 5.765,
              "realizedVol10dAnnualized": 45.79,
              "volumeRatio": 0.935,
              "atrPct": 3.943,
              "gapPct": 0.743,
              "relativeStrength5dPct": 9.807,
              "relativeStrength20dPct": 10.758,
              "avgDollarVolume10d": 1900835389,
              "maxSelectedCorrelation": 0.489
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0.473,
              "d3": 3.135
            },
            "selectionPrice": 323.239990234375,
            "triggeredAt": "2026-11-09T14:30:00.000Z",
            "invalidatedAt": "2026-11-19T19:30:00.000Z"
          },
          {
            "symbol": "ISRG",
            "quantScore": 0.571,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 461.64,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 443.96,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.812,
              "momentum20d": 9.001,
              "realizedVol10dAnnualized": 56.35,
              "volumeRatio": 0.579,
              "atrPct": 3.974,
              "gapPct": -2.459,
              "relativeStrength5dPct": 7.516,
              "relativeStrength20dPct": 13.993,
              "avgDollarVolume10d": 1322352556,
              "maxSelectedCorrelation": 0.769
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0.669,
              "d3": -2.597
            },
            "selectionPrice": 452.79998779296875,
            "triggeredAt": "2026-11-09T16:30:00.000Z",
            "invalidatedAt": "2026-11-11T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-09T20:42:08.555Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "AMD",
            "quantScore": 1.509,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 539.1,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 486.88,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.886,
              "momentum20d": -15.641,
              "realizedVol10dAnnualized": 146.91,
              "volumeRatio": 0.857,
              "atrPct": 8.005,
              "gapPct": 5.423,
              "relativeStrength5dPct": 9.591,
              "relativeStrength20dPct": -12.525,
              "avgDollarVolume10d": 19064077310,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -3.267,
              "d3": 9.893
            },
            "selectionPrice": 513.0601196289062,
            "triggeredAt": "2026-11-10T14:30:00.000Z",
            "invalidatedAt": "2026-11-17T15:30:00.000Z"
          },
          {
            "symbol": "UNG",
            "quantScore": 1.251,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 10.25,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 9.93,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 12.11,
              "momentum20d": -8.357,
              "realizedVol10dAnnualized": 45.06,
              "volumeRatio": 1.372,
              "atrPct": 3.522,
              "gapPct": 5.561,
              "relativeStrength5dPct": 11.815,
              "relativeStrength20dPct": -5.242,
              "avgDollarVolume10d": 218632775,
              "maxSelectedCorrelation": 0.586
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 3.373,
              "d3": 3.77
            },
            "selectionPrice": 10.09000015258789,
            "triggeredAt": "2026-11-10T14:30:00.000Z",
            "invalidatedAt": "2026-11-16T14:30:00.000Z"
          },
          {
            "symbol": "ABNB",
            "quantScore": 1.223,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 197,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 187.67,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 12.404,
              "momentum20d": 15.955,
              "realizedVol10dAnnualized": 70,
              "volumeRatio": 0.536,
              "atrPct": 3.62,
              "gapPct": 1.742,
              "relativeStrength5dPct": 12.11,
              "relativeStrength20dPct": 19.071,
              "avgDollarVolume10d": 1034308752,
              "maxSelectedCorrelation": 0.424
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -0.293,
              "d3": -3.372
            },
            "selectionPrice": 192.1999969482422,
            "invalidatedAt": "2026-11-10T14:30:00.000Z"
          },
          {
            "symbol": "LOW",
            "quantScore": 0.839,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 236.77,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 229.12,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.782,
              "momentum20d": 25.239,
              "realizedVol10dAnnualized": 47.36,
              "volumeRatio": 0.467,
              "atrPct": 3.037,
              "gapPct": 3.211,
              "relativeStrength5dPct": 6.488,
              "relativeStrength20dPct": 28.355,
              "avgDollarVolume10d": 814638764,
              "maxSelectedCorrelation": 0.289
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 1.253,
              "d3": -0.672
            },
            "selectionPrice": 232.94500732421875,
            "invalidatedAt": "2026-11-10T14:30:00.000Z",
            "triggeredAt": "2026-11-25T18:30:00.000Z"
          },
          {
            "symbol": "AMZN",
            "quantScore": 0.835,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 272.65,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 264.27,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.294,
              "momentum20d": 2.298,
              "realizedVol10dAnnualized": 45.07,
              "volumeRatio": 0.561,
              "atrPct": 3.932,
              "gapPct": 3.864,
              "relativeStrength5dPct": 9,
              "relativeStrength20dPct": 5.413,
              "avgDollarVolume10d": 16451823909,
              "maxSelectedCorrelation": 0.618
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -0.448,
              "d3": -1.709
            },
            "selectionPrice": 268.4016418457031,
            "triggeredAt": "2026-11-10T14:30:00.000Z",
            "invalidatedAt": "2026-11-13T16:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-10T18:17:01.936Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "LCID",
            "quantScore": 3.173,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 4.12,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 3.78,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 30.795,
              "momentum20d": 14.993,
              "realizedVol10dAnnualized": 122.56,
              "volumeRatio": 1.335,
              "atrPct": 8.463,
              "gapPct": -0.139,
              "relativeStrength5dPct": 31.837,
              "relativeStrength20dPct": 19.055,
              "avgDollarVolume10d": 54543837,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -3.992,
              "h4": -2.059,
              "d1": -5.663,
              "d3": -23.166
            },
            "selectionPrice": 3.950000047683716,
            "invalidatedAt": "2026-11-10T18:30:00.000Z"
          },
          {
            "symbol": "UNG",
            "quantScore": 1.162,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 10.5,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 10.18,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 13.252,
              "momentum20d": -5.312,
              "realizedVol10dAnnualized": 45.64,
              "volumeRatio": 1.058,
              "atrPct": 3.302,
              "gapPct": 1.29,
              "relativeStrength5dPct": 14.294,
              "relativeStrength20dPct": -1.25,
              "avgDollarVolume10d": 218307206,
              "maxSelectedCorrelation": 0.603
            },
            "outcomes": {
              "h1": 0.724,
              "h4": 1.882,
              "d1": -2.51,
              "d3": -2.317
            },
            "selectionPrice": 10.339900016784668,
            "triggeredAt": "2026-11-11T14:30:00.000Z",
            "invalidatedAt": "2026-11-11T17:30:00.000Z"
          },
          {
            "symbol": "ABNB",
            "quantScore": 0.947,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 190.98,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 181.81,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.641,
              "momentum20d": 14.003,
              "realizedVol10dAnnualized": 70.95,
              "volumeRatio": 0.224,
              "atrPct": 3.763,
              "gapPct": -1.203,
              "relativeStrength5dPct": 12.682,
              "relativeStrength20dPct": 18.066,
              "avgDollarVolume10d": 1010974331,
              "maxSelectedCorrelation": 0.53
            },
            "outcomes": {
              "h1": 0.029,
              "h4": -3.344,
              "d1": -2.137,
              "d3": 0.104
            },
            "selectionPrice": 186.47000122070312,
            "invalidatedAt": "2026-11-11T14:30:00.000Z",
            "triggeredAt": "2026-12-10T14:30:00.000Z"
          },
          {
            "symbol": "LOW",
            "quantScore": 0.83,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 235.63,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 228.07,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.656,
              "momentum20d": 24.939,
              "realizedVol10dAnnualized": 47.05,
              "volumeRatio": 0.256,
              "atrPct": 3.084,
              "gapPct": -1.551,
              "relativeStrength5dPct": 9.698,
              "relativeStrength20dPct": 29.002,
              "avgDollarVolume10d": 799160378,
              "maxSelectedCorrelation": 0.284
            },
            "outcomes": {
              "h1": -0.183,
              "h4": -1.483,
              "d1": -0.615,
              "d3": -1.733
            },
            "selectionPrice": 231.8800048828125,
            "invalidatedAt": "2026-11-11T14:30:00.000Z",
            "triggeredAt": "2026-11-25T17:30:00.000Z"
          },
          {
            "symbol": "AMZN",
            "quantScore": 0.556,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 272.8,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 264.6,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.184,
              "momentum20d": 3.533,
              "realizedVol10dAnnualized": 44,
              "volumeRatio": 0.317,
              "atrPct": 3.973,
              "gapPct": -0.225,
              "relativeStrength5dPct": 8.226,
              "relativeStrength20dPct": 7.596,
              "avgDollarVolume10d": 16495075142,
              "maxSelectedCorrelation": 0.698
            },
            "outcomes": {
              "h1": 0.435,
              "h4": -1.503,
              "d1": -1.481,
              "d3": -1.79
            },
            "selectionPrice": 268.6199951171875,
            "triggeredAt": "2026-11-11T14:30:00.000Z",
            "invalidatedAt": "2026-11-13T15:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-11T18:16:57.765Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "AMD",
            "quantScore": 2.054,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 592,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 534.01,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 15.186,
              "momentum20d": -7.023,
              "realizedVol10dAnnualized": 148.64,
              "volumeRatio": 0.517,
              "atrPct": 7.55,
              "gapPct": 5.406,
              "relativeStrength5dPct": 15.881,
              "relativeStrength20dPct": -4.898,
              "avgDollarVolume10d": 23514749645,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -1.059,
              "h4": -0.131,
              "d1": 4.035,
              "d3": -9.965
            },
            "selectionPrice": 562.9949951171875,
            "triggeredAt": "2026-11-12T15:30:00.000Z",
            "invalidatedAt": "2026-11-13T14:30:00.000Z"
          },
          {
            "symbol": "LCID",
            "quantScore": 1.737,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 3.83,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 3.52,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.05,
              "momentum20d": 9.538,
              "realizedVol10dAnnualized": 118.13,
              "volumeRatio": 0.402,
              "atrPct": 8.785,
              "gapPct": -1.326,
              "relativeStrength5dPct": 9.746,
              "relativeStrength20dPct": 11.663,
              "avgDollarVolume10d": 54226616,
              "maxSelectedCorrelation": 0.737
            },
            "outcomes": {
              "h1": -1.091,
              "h4": -10.914,
              "d1": -10.095,
              "d3": -26.057
            },
            "selectionPrice": 3.6760001182556152,
            "invalidatedAt": "2026-11-12T14:30:00.000Z"
          },
          {
            "symbol": "UNG",
            "quantScore": 1.052,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 10.4,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 10.06,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.362,
              "momentum20d": -10.337,
              "realizedVol10dAnnualized": 47.08,
              "volumeRatio": 0.86,
              "atrPct": 3.585,
              "gapPct": 2.015,
              "relativeStrength5dPct": 11.058,
              "relativeStrength20dPct": -8.212,
              "avgDollarVolume10d": 218456195,
              "maxSelectedCorrelation": 0.64
            },
            "outcomes": {
              "h1": 0.644,
              "h4": 1.98,
              "d1": 3.695,
              "d3": -2.474
            },
            "selectionPrice": 10.230600357055664,
            "invalidatedAt": "2026-11-11T19:30:00.000Z",
            "triggeredAt": "2026-11-12T14:30:00.000Z"
          },
          {
            "symbol": "SMCI",
            "quantScore": 0.864,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 32.08,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 30,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.865,
              "momentum20d": -20.553,
              "realizedVol10dAnnualized": 97.14,
              "volumeRatio": 0.501,
              "atrPct": 7.766,
              "gapPct": 6.585,
              "relativeStrength5dPct": 5.56,
              "relativeStrength20dPct": -18.428,
              "avgDollarVolume10d": 1468264455,
              "maxSelectedCorrelation": 0.755
            },
            "outcomes": {
              "h1": -1.002,
              "h4": -8.56,
              "d1": -9.52,
              "d3": -17.673
            },
            "selectionPrice": 31.05500030517578,
            "invalidatedAt": "2026-11-12T14:30:00.000Z"
          },
          {
            "symbol": "ABNB",
            "quantScore": 0.741,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 187.43,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 178.41,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 3.714,
              "momentum20d": 10.472,
              "realizedVol10dAnnualized": 71.18,
              "volumeRatio": 0.416,
              "atrPct": 4.035,
              "gapPct": -2.507,
              "relativeStrength5dPct": 4.409,
              "relativeStrength20dPct": 12.597,
              "avgDollarVolume10d": 1051735113,
              "maxSelectedCorrelation": 0.648
            },
            "outcomes": {
              "h1": -0.774,
              "h4": -0.131,
              "d1": -0.859,
              "d3": 1.929
            },
            "selectionPrice": 182.96499633789062,
            "triggeredAt": "2026-11-16T15:30:00.000Z",
            "invalidatedAt": "2026-11-19T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-12T16:29:45.289Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "AMD",
            "quantScore": 2.723,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 618.44,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 557.96,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 45.45,
              "momentum20d": 3.045,
              "realizedVol10dAnnualized": 148.41,
              "volumeRatio": 0.628,
              "atrPct": 7.584,
              "gapPct": 2.963,
              "relativeStrength5dPct": 41.499,
              "relativeStrength20dPct": 4.037,
              "avgDollarVolume10d": 26518909144,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0.686,
              "h4": 1.353,
              "d1": -8.977,
              "d3": -12.49
            },
            "selectionPrice": 588.6900024414062,
            "invalidatedAt": "2026-11-13T14:30:00.000Z"
          },
          {
            "symbol": "LCID",
            "quantScore": 1.424,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 3.58,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 3.29,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 15.305,
              "momentum20d": 4.441,
              "realizedVol10dAnnualized": 118.57,
              "volumeRatio": 0.352,
              "atrPct": 9.76,
              "gapPct": -3.951,
              "relativeStrength5dPct": 11.354,
              "relativeStrength20dPct": 5.433,
              "avgDollarVolume10d": 52244000,
              "maxSelectedCorrelation": 0.655
            },
            "outcomes": {
              "h1": -1.178,
              "h4": -3.976,
              "d1": -10.386,
              "d3": -20.177
            },
            "selectionPrice": 3.440000057220459,
            "invalidatedAt": "2026-11-12T18:30:00.000Z"
          },
          {
            "symbol": "ORCL",
            "quantScore": 0.779,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 132.2,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 124.61,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.501,
              "momentum20d": -1.643,
              "realizedVol10dAnnualized": 85.4,
              "volumeRatio": 0.277,
              "atrPct": 7.253,
              "gapPct": -3.934,
              "relativeStrength5dPct": 7.55,
              "relativeStrength20dPct": -0.65,
              "avgDollarVolume10d": 6430289194,
              "maxSelectedCorrelation": 0.783
            },
            "outcomes": {
              "h1": 0.012,
              "h4": -0.184,
              "d1": -2.594,
              "d3": -6.2
            },
            "selectionPrice": 128.39500427246094,
            "invalidatedAt": "2026-11-13T14:30:00.000Z"
          },
          {
            "symbol": "SMCI",
            "quantScore": 0.665,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 28.57,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 26.71,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 2.068,
              "momentum20d": -22.75,
              "realizedVol10dAnnualized": 96.94,
              "volumeRatio": 0.837,
              "atrPct": 9.327,
              "gapPct": -10.647,
              "relativeStrength5dPct": -1.883,
              "relativeStrength20dPct": -21.757,
              "avgDollarVolume10d": 1383611785,
              "maxSelectedCorrelation": 0.791
            },
            "outcomes": {
              "h1": 1.979,
              "h4": 1.658,
              "d1": -0.584,
              "d3": -4.691
            },
            "selectionPrice": 27.460100173950195,
            "invalidatedAt": "2026-11-12T16:30:00.000Z"
          },
          {
            "symbol": "ABNB",
            "quantScore": 0.401,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 188.63,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 179.41,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.164,
              "momentum20d": 10.152,
              "realizedVol10dAnnualized": 72.34,
              "volumeRatio": 0.165,
              "atrPct": 4.044,
              "gapPct": -0.842,
              "relativeStrength5dPct": 4.213,
              "relativeStrength20dPct": 11.145,
              "avgDollarVolume10d": 1095100267,
              "maxSelectedCorrelation": 0.618
            },
            "outcomes": {
              "h1": -0.358,
              "h4": -1,
              "d1": 1.714,
              "d3": 1.815
            },
            "selectionPrice": 184.02000427246094,
            "triggeredAt": "2026-11-16T15:30:00.000Z",
            "invalidatedAt": "2026-11-18T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-13T17:42:44.078Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "AMD",
            "quantScore": 2.09,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 550.15,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 496.71,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 16.566,
              "momentum20d": -6.901,
              "realizedVol10dAnnualized": 147.33,
              "volumeRatio": 0.598,
              "atrPct": 9.148,
              "gapPct": -3.183,
              "relativeStrength5dPct": 14.314,
              "relativeStrength20dPct": -4.317,
              "avgDollarVolume10d": 24294403940,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.463,
              "h4": -5.339,
              "d1": -5.339,
              "d3": -4.806
            },
            "selectionPrice": 524.3049926757812,
            "invalidatedAt": "2026-11-17T15:30:00.000Z",
            "triggeredAt": "2026-11-19T14:30:00.000Z"
          },
          {
            "symbol": "ORCL",
            "quantScore": 0.744,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 127.55,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 120.61,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.873,
              "momentum20d": -7.727,
              "realizedVol10dAnnualized": 80.74,
              "volumeRatio": 0.39,
              "atrPct": 7.621,
              "gapPct": 0.307,
              "relativeStrength5dPct": 4.621,
              "relativeStrength20dPct": -5.143,
              "avgDollarVolume10d": 6008564646,
              "maxSelectedCorrelation": 0.723
            },
            "outcomes": {
              "h1": -0.207,
              "h4": -4.753,
              "d1": -4.753,
              "d3": -5.07
            },
            "selectionPrice": 124.20999908447266,
            "invalidatedAt": "2026-11-16T14:30:00.000Z"
          },
          {
            "symbol": "LLY",
            "quantScore": 0.531,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1458.62,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1428,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.596,
              "momentum20d": 15.316,
              "realizedVol10dAnnualized": 30.61,
              "volumeRatio": 0.264,
              "atrPct": 3.507,
              "gapPct": 0.184,
              "relativeStrength5dPct": 4.344,
              "relativeStrength20dPct": 17.9,
              "avgDollarVolume10d": 4476971285,
              "maxSelectedCorrelation": 0.578
            },
            "outcomes": {
              "h1": -0.087,
              "h4": 0.992,
              "d1": 0.992,
              "d3": -0.508
            },
            "selectionPrice": 1444,
            "triggeredAt": "2026-11-16T14:30:00.000Z",
            "invalidatedAt": "2026-11-16T20:30:00.000Z"
          },
          {
            "symbol": "UNG",
            "quantScore": 0.529,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 10.32,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 9.99,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.61,
              "momentum20d": -8.431,
              "realizedVol10dAnnualized": 45.57,
              "volumeRatio": 0.394,
              "atrPct": 3.738,
              "gapPct": -2.581,
              "relativeStrength5dPct": 6.357,
              "relativeStrength20dPct": -5.847,
              "avgDollarVolume10d": 208489181,
              "maxSelectedCorrelation": 0.571
            },
            "outcomes": {
              "h1": 0.247,
              "h4": -2.667,
              "d1": -2.667,
              "d3": -2.882
            },
            "selectionPrice": 10.154999732971191,
            "invalidatedAt": "2026-11-16T14:30:00.000Z",
            "triggeredAt": "2026-11-18T15:30:00.000Z"
          },
          {
            "symbol": "LMT",
            "quantScore": 0.376,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 602.47,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 583.71,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.587,
              "momentum20d": 11.349,
              "realizedVol10dAnnualized": 45.64,
              "volumeRatio": 0.306,
              "atrPct": 3.402,
              "gapPct": 0.151,
              "relativeStrength5dPct": 2.334,
              "relativeStrength20dPct": 13.933,
              "avgDollarVolume10d": 785182694,
              "maxSelectedCorrelation": 0.515
            },
            "outcomes": {
              "h1": 0.194,
              "h4": -0.396,
              "d1": -0.396,
              "d3": -1.741
            },
            "selectionPrice": 593.0900268554688,
            "invalidatedAt": "2026-11-16T16:30:00.000Z",
            "triggeredAt": "2026-11-25T20:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-14T16:07:58.552Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "AMD",
            "quantScore": 2.084,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 560.71,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 507.41,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 18.934,
              "momentum20d": -5.01,
              "realizedVol10dAnnualized": 144.01,
              "volumeRatio": 1.001,
              "atrPct": 8.966,
              "gapPct": -3.162,
              "relativeStrength5dPct": 16.339,
              "relativeStrength20dPct": -2.753,
              "avgDollarVolume10d": 25861625736,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -2.459
            },
            "selectionPrice": 534.0599975585938,
            "invalidatedAt": "2026-11-16T14:30:00.000Z"
          },
          {
            "symbol": "ORCL",
            "quantScore": 0.725,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 128.84,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 121.86,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.967,
              "momentum20d": -6.782,
              "realizedVol10dAnnualized": 80.25,
              "volumeRatio": 0.704,
              "atrPct": 7.543,
              "gapPct": 0.307,
              "relativeStrength5dPct": 5.372,
              "relativeStrength20dPct": -4.525,
              "avgDollarVolume10d": 6197414233,
              "maxSelectedCorrelation": 0.715
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -4.383
            },
            "selectionPrice": 125.3499984741211,
            "invalidatedAt": "2026-11-16T14:30:00.000Z"
          },
          {
            "symbol": "LLY",
            "quantScore": 0.486,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1458.82,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1428.18,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.61,
              "momentum20d": 15.331,
              "realizedVol10dAnnualized": 30.62,
              "volumeRatio": 0.688,
              "atrPct": 3.535,
              "gapPct": 0.184,
              "relativeStrength5dPct": 4.015,
              "relativeStrength20dPct": 17.589,
              "avgDollarVolume10d": 4662533870,
              "maxSelectedCorrelation": 0.6
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -2.979
            },
            "selectionPrice": 1443.5,
            "triggeredAt": "2026-11-16T14:30:00.000Z",
            "invalidatedAt": "2026-11-16T20:30:00.000Z"
          },
          {
            "symbol": "SO",
            "quantScore": 0.465,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 94.34,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 92.84,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 1.354,
              "momentum20d": 4.945,
              "realizedVol10dAnnualized": 14.91,
              "volumeRatio": 2.814,
              "atrPct": 2.103,
              "gapPct": 0,
              "relativeStrength5dPct": -1.241,
              "relativeStrength20dPct": 7.202,
              "avgDollarVolume10d": 1002384425,
              "maxSelectedCorrelation": 0.414
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -0.888
            },
            "selectionPrice": 93.58999633789062,
            "triggeredAt": "2026-11-16T14:30:00.000Z",
            "invalidatedAt": "2026-11-19T14:30:00.000Z"
          },
          {
            "symbol": "LMT",
            "quantScore": 0.424,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 605.41,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 586.67,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.107,
              "momentum20d": 11.903,
              "realizedVol10dAnnualized": 45.39,
              "volumeRatio": 0.869,
              "atrPct": 3.386,
              "gapPct": 0.151,
              "relativeStrength5dPct": 2.512,
              "relativeStrength20dPct": 14.16,
              "avgDollarVolume10d": 824382894,
              "maxSelectedCorrelation": 0.525
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -0.091
            },
            "selectionPrice": 596.0399780273438,
            "invalidatedAt": "2026-11-16T15:30:00.000Z",
            "triggeredAt": "2026-11-27T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-15T14:27:59.635Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "AMD",
            "quantScore": 2.102,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 560.71,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 507.41,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 18.934,
              "momentum20d": -5.01,
              "realizedVol10dAnnualized": 144.01,
              "volumeRatio": 1.001,
              "atrPct": 8.966,
              "gapPct": -3.162,
              "relativeStrength5dPct": 16.339,
              "relativeStrength20dPct": -2.753,
              "avgDollarVolume10d": 25861625736,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 1.392
            },
            "selectionPrice": 534.0599975585938,
            "invalidatedAt": "2026-11-16T14:30:00.000Z"
          },
          {
            "symbol": "ORCL",
            "quantScore": 0.729,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 128.84,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 121.86,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.967,
              "momentum20d": -6.782,
              "realizedVol10dAnnualized": 80.25,
              "volumeRatio": 0.704,
              "atrPct": 7.543,
              "gapPct": 0.307,
              "relativeStrength5dPct": 5.372,
              "relativeStrength20dPct": -4.525,
              "avgDollarVolume10d": 6197414233,
              "maxSelectedCorrelation": 0.715
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -3.651
            },
            "selectionPrice": 125.3499984741211,
            "invalidatedAt": "2026-11-16T14:30:00.000Z"
          },
          {
            "symbol": "LLY",
            "quantScore": 0.488,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1458.82,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1428.18,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.61,
              "momentum20d": 15.331,
              "realizedVol10dAnnualized": 30.62,
              "volumeRatio": 0.688,
              "atrPct": 3.535,
              "gapPct": 0.184,
              "relativeStrength5dPct": 4.015,
              "relativeStrength20dPct": 17.589,
              "avgDollarVolume10d": 4662533870,
              "maxSelectedCorrelation": 0.6
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -4.303
            },
            "selectionPrice": 1443.5,
            "triggeredAt": "2026-11-16T14:30:00.000Z",
            "invalidatedAt": "2026-11-16T20:30:00.000Z"
          },
          {
            "symbol": "SO",
            "quantScore": 0.461,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 94.34,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 92.84,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 1.354,
              "momentum20d": 4.945,
              "realizedVol10dAnnualized": 14.91,
              "volumeRatio": 2.814,
              "atrPct": 2.103,
              "gapPct": 0,
              "relativeStrength5dPct": -1.241,
              "relativeStrength20dPct": 7.202,
              "avgDollarVolume10d": 1002384425,
              "maxSelectedCorrelation": 0.414
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -0.984
            },
            "selectionPrice": 93.58999633789062,
            "triggeredAt": "2026-11-16T14:30:00.000Z",
            "invalidatedAt": "2026-11-19T14:30:00.000Z"
          },
          {
            "symbol": "LMT",
            "quantScore": 0.424,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 605.41,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 586.67,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.107,
              "momentum20d": 11.903,
              "realizedVol10dAnnualized": 45.39,
              "volumeRatio": 0.869,
              "atrPct": 3.386,
              "gapPct": 0.151,
              "relativeStrength5dPct": 2.512,
              "relativeStrength20dPct": 14.16,
              "avgDollarVolume10d": 824382894,
              "maxSelectedCorrelation": 0.525
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -2.186
            },
            "selectionPrice": 596.0399780273438,
            "invalidatedAt": "2026-11-16T15:30:00.000Z",
            "triggeredAt": "2026-11-27T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-16T21:00:05.269Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "AVGO",
            "quantScore": 0.985,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 343.08,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 323.06,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.254,
              "momentum20d": 1.314,
              "realizedVol10dAnnualized": 86.71,
              "volumeRatio": 0.543,
              "atrPct": 6.137,
              "gapPct": -4.125,
              "relativeStrength5dPct": 5.992,
              "relativeStrength20dPct": 4.412,
              "avgDollarVolume10d": 10674787885,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 4.597,
              "d3": -5.076
            },
            "selectionPrice": 333.260009765625,
            "triggeredAt": "2026-11-18T14:30:00.000Z",
            "invalidatedAt": "2026-11-20T14:30:00.000Z"
          },
          {
            "symbol": "COST",
            "quantScore": 0.729,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1122.83,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1105.01,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.478,
              "momentum20d": 12.618,
              "realizedVol10dAnnualized": 21.84,
              "volumeRatio": 0.883,
              "atrPct": 1.911,
              "gapPct": 0.384,
              "relativeStrength5dPct": 6.216,
              "relativeStrength20dPct": 15.716,
              "avgDollarVolume10d": 2630666993,
              "maxSelectedCorrelation": 0.305
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -1.191,
              "d3": -0.247
            },
            "selectionPrice": 1112.9200439453125,
            "triggeredAt": "2026-11-17T14:30:00.000Z",
            "invalidatedAt": "2026-11-18T14:30:00.000Z"
          },
          {
            "symbol": "LLY",
            "quantScore": 0.638,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1447.55,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1416.95,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 1.438,
              "momentum20d": 13.939,
              "realizedVol10dAnnualized": 30.83,
              "volumeRatio": 0.804,
              "atrPct": 3.671,
              "gapPct": 0.71,
              "relativeStrength5dPct": 3.176,
              "relativeStrength20dPct": 17.037,
              "avgDollarVolume10d": 4400535848,
              "maxSelectedCorrelation": 0.704
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -2.281,
              "d3": -4.825
            },
            "selectionPrice": 1430.1199951171875,
            "invalidatedAt": "2026-11-17T14:30:00.000Z",
            "triggeredAt": "2026-12-08T14:30:00.000Z"
          },
          {
            "symbol": "COP",
            "quantScore": 0.573,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 142.09,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 138.95,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.499,
              "momentum20d": -4.088,
              "realizedVol10dAnnualized": 32.17,
              "volumeRatio": 0.993,
              "atrPct": 3.022,
              "gapPct": -1.525,
              "relativeStrength5dPct": 6.238,
              "relativeStrength20dPct": -0.991,
              "avgDollarVolume10d": 1121224220,
              "maxSelectedCorrelation": 0.234
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -3.437,
              "d3": -3.754
            },
            "selectionPrice": 140.34500122070312,
            "triggeredAt": "2026-11-17T14:30:00.000Z",
            "invalidatedAt": "2026-11-18T14:30:00.000Z"
          },
          {
            "symbol": "ADBE",
            "quantScore": 0.564,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 247.97,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 244.03,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 3.658,
              "momentum20d": 0.326,
              "realizedVol10dAnnualized": 22.53,
              "volumeRatio": 0.884,
              "atrPct": 3.118,
              "gapPct": 1.613,
              "relativeStrength5dPct": 5.396,
              "relativeStrength20dPct": 3.424,
              "avgDollarVolume10d": 891605573,
              "maxSelectedCorrelation": 0.682
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -2.834,
              "d3": -3.542
            },
            "selectionPrice": 245.72999572753906,
            "invalidatedAt": "2026-11-17T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-17T12:27:46.232Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "AVGO",
            "quantScore": 1.024,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 343.4,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 323.4,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.357,
              "momentum20d": 1.414,
              "realizedVol10dAnnualized": 86.58,
              "volumeRatio": 0.748,
              "atrPct": 6.131,
              "gapPct": -4.184,
              "relativeStrength5dPct": 6.05,
              "relativeStrength20dPct": 4.467,
              "avgDollarVolume10d": 10924951020,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0.423,
              "d1": 4.597,
              "d3": -5.076
            },
            "selectionPrice": 333.3999938964844,
            "triggeredAt": "2026-11-18T14:30:00.000Z",
            "invalidatedAt": "2026-11-20T14:30:00.000Z"
          },
          {
            "symbol": "COST",
            "quantScore": 0.842,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1122.65,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1104.83,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.461,
              "momentum20d": 12.6,
              "realizedVol10dAnnualized": 21.84,
              "volumeRatio": 1.509,
              "atrPct": 1.911,
              "gapPct": 0.449,
              "relativeStrength5dPct": 6.153,
              "relativeStrength20dPct": 15.653,
              "avgDollarVolume10d": 2770740073,
              "maxSelectedCorrelation": 0.304
            },
            "outcomes": {
              "h1": 0,
              "h4": -0.323,
              "d1": -1.191,
              "d3": -0.247
            },
            "selectionPrice": 1113.739990234375,
            "triggeredAt": "2026-11-17T14:30:00.000Z",
            "invalidatedAt": "2026-11-18T14:30:00.000Z"
          },
          {
            "symbol": "LLY",
            "quantScore": 0.683,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1446.98,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1416.36,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 1.397,
              "momentum20d": 13.893,
              "realizedVol10dAnnualized": 30.87,
              "volumeRatio": 1.196,
              "atrPct": 3.673,
              "gapPct": 0.71,
              "relativeStrength5dPct": 3.089,
              "relativeStrength20dPct": 16.946,
              "avgDollarVolume10d": 4549417899,
              "maxSelectedCorrelation": 0.705
            },
            "outcomes": {
              "h1": 0,
              "h4": -0.929,
              "d1": -2.281,
              "d3": -4.825
            },
            "selectionPrice": 1431.6700439453125,
            "invalidatedAt": "2026-11-17T14:30:00.000Z",
            "triggeredAt": "2026-12-08T14:30:00.000Z"
          },
          {
            "symbol": "COP",
            "quantScore": 0.594,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 142.09,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 138.95,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.499,
              "momentum20d": -4.088,
              "realizedVol10dAnnualized": 32.17,
              "volumeRatio": 1.331,
              "atrPct": 3.022,
              "gapPct": -1.525,
              "relativeStrength5dPct": 6.192,
              "relativeStrength20dPct": -1.036,
              "avgDollarVolume10d": 1154702057,
              "maxSelectedCorrelation": 0.233
            },
            "outcomes": {
              "h1": 0,
              "h4": -0.633,
              "d1": -3.437,
              "d3": -3.754
            },
            "selectionPrice": 140.52000427246094,
            "triggeredAt": "2026-11-17T14:30:00.000Z",
            "invalidatedAt": "2026-11-18T14:30:00.000Z"
          },
          {
            "symbol": "ADBE",
            "quantScore": 0.566,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 247.97,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 244.03,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 3.658,
              "momentum20d": 0.326,
              "realizedVol10dAnnualized": 22.53,
              "volumeRatio": 1.157,
              "atrPct": 3.118,
              "gapPct": 1.242,
              "relativeStrength5dPct": 5.35,
              "relativeStrength20dPct": 3.379,
              "avgDollarVolume10d": 913752240,
              "maxSelectedCorrelation": 0.681
            },
            "outcomes": {
              "h1": 0,
              "h4": 0.099,
              "d1": -2.834,
              "d3": -3.542
            },
            "selectionPrice": 246,
            "invalidatedAt": "2026-11-17T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-18T19:15:26.272Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "TGT",
            "quantScore": 1.433,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 172.34,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 167.06,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.302,
              "momentum20d": 10.195,
              "realizedVol10dAnnualized": 44.82,
              "volumeRatio": 2.051,
              "atrPct": 3.662,
              "gapPct": 0.915,
              "relativeStrength5dPct": 8.092,
              "relativeStrength20dPct": 15.14,
              "avgDollarVolume10d": 734382948,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.783,
              "h4": 1.235,
              "d1": -0.227,
              "d3": -0.891
            },
            "selectionPrice": 169.6649932861328,
            "invalidatedAt": "2026-11-18T20:30:00.000Z",
            "triggeredAt": "2026-11-24T14:30:00.000Z"
          },
          {
            "symbol": "AVGO",
            "quantScore": 1.099,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 365.24,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 343.98,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 2.72,
              "momentum20d": 6.053,
              "realizedVol10dAnnualized": 86.48,
              "volumeRatio": 0.458,
              "atrPct": 5.904,
              "gapPct": 2.08,
              "relativeStrength5dPct": 6.509,
              "relativeStrength20dPct": 10.999,
              "avgDollarVolume10d": 11645487025,
              "maxSelectedCorrelation": 0.526
            },
            "outcomes": {
              "h1": -0.116,
              "h4": 1.127,
              "d1": -2.106,
              "d3": -11.357
            },
            "selectionPrice": 354.5299987792969,
            "triggeredAt": "2026-11-19T14:30:00.000Z",
            "invalidatedAt": "2026-11-20T14:30:00.000Z"
          },
          {
            "symbol": "UNG",
            "quantScore": 0.873,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 10.76,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 10.36,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 3.327,
              "momentum20d": 0.571,
              "realizedVol10dAnnualized": 53.78,
              "volumeRatio": 0.791,
              "atrPct": 3.869,
              "gapPct": 1.892,
              "relativeStrength5dPct": 7.116,
              "relativeStrength20dPct": 5.517,
              "avgDollarVolume10d": 212936540,
              "maxSelectedCorrelation": 0.683
            },
            "outcomes": {
              "h1": 0.047,
              "h4": -1.178,
              "d1": -2.826,
              "d3": -8.95
            },
            "selectionPrice": 10.548700332641602,
            "invalidatedAt": "2026-11-19T18:30:00.000Z",
            "triggeredAt": "2026-12-10T14:30:00.000Z"
          },
          {
            "symbol": "ABNB",
            "quantScore": 0.608,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 186.66,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 178.18,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 0.712,
              "momentum20d": 3.097,
              "realizedVol10dAnnualized": 67.01,
              "volumeRatio": 0.258,
              "atrPct": 4.485,
              "gapPct": -0.956,
              "relativeStrength5dPct": 4.502,
              "relativeStrength20dPct": 8.042,
              "avgDollarVolume10d": 1098202118,
              "maxSelectedCorrelation": 0.202
            },
            "outcomes": {
              "h1": -0.804,
              "h4": -2.443,
              "d1": -4.288,
              "d3": -4.255
            },
            "selectionPrice": 182.4199981689453,
            "invalidatedAt": "2026-11-19T14:30:00.000Z",
            "triggeredAt": "2026-12-07T16:30:00.000Z"
          },
          {
            "symbol": "WMT",
            "quantScore": 0.572,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 128.29,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 126.25,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 1.273,
              "momentum20d": 7.993,
              "realizedVol10dAnnualized": 13.34,
              "volumeRatio": 0.866,
              "atrPct": 2.418,
              "gapPct": -0.851,
              "relativeStrength5dPct": 5.063,
              "relativeStrength20dPct": 12.939,
              "avgDollarVolume10d": 2757316695,
              "maxSelectedCorrelation": 0.26
            },
            "outcomes": {
              "h1": 0.284,
              "h4": -0.993,
              "d1": -0.551,
              "d3": 0.453
            },
            "selectionPrice": 127.29000091552734,
            "invalidatedAt": "2026-11-19T14:30:00.000Z",
            "triggeredAt": "2026-11-20T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-19T18:14:28.527Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "PANW",
            "quantScore": 2.128,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 366.29,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 350.21,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.03,
              "momentum20d": 3.168,
              "realizedVol10dAnnualized": 64.74,
              "volumeRatio": 1.421,
              "atrPct": 5.635,
              "gapPct": 4.675,
              "relativeStrength5dPct": 15.988,
              "relativeStrength20dPct": 10.089,
              "avgDollarVolume10d": 2666239048,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.864,
              "h4": -2.842,
              "d1": -4.322,
              "d3": -1.169
            },
            "selectionPrice": 358.25,
            "triggeredAt": "2026-11-20T14:30:00.000Z",
            "invalidatedAt": "2026-11-20T14:30:00.000Z"
          },
          {
            "symbol": "UNG",
            "quantScore": 0.839,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 10.67,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 10.26,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 0.063,
              "momentum20d": 4.981,
              "realizedVol10dAnnualized": 55.96,
              "volumeRatio": 0.778,
              "atrPct": 3.962,
              "gapPct": -0.471,
              "relativeStrength5dPct": 5.021,
              "relativeStrength20dPct": 11.903,
              "avgDollarVolume10d": 209736994,
              "maxSelectedCorrelation": 0.4
            },
            "outcomes": {
              "h1": 0.243,
              "h4": -1.148,
              "d1": 2.089,
              "d3": -6.074
            },
            "selectionPrice": 10.468999862670898,
            "invalidatedAt": "2026-11-20T14:30:00.000Z",
            "triggeredAt": "2026-12-10T14:30:00.000Z"
          },
          {
            "symbol": "DIS",
            "quantScore": 0.714,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 121.82,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 119.48,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 2.047,
              "momentum20d": 7.887,
              "realizedVol10dAnnualized": 27.94,
              "volumeRatio": 0.605,
              "atrPct": 2.73,
              "gapPct": -0.323,
              "relativeStrength5dPct": 7.005,
              "relativeStrength20dPct": 14.809,
              "avgDollarVolume10d": 1222610929,
              "maxSelectedCorrelation": 0.75
            },
            "outcomes": {
              "h1": -0.095,
              "h4": -0.894,
              "d1": -2.319,
              "d3": -1.11
            },
            "selectionPrice": 120.62999725341797,
            "triggeredAt": "2026-11-20T14:30:00.000Z",
            "invalidatedAt": "2026-11-20T15:30:00.000Z"
          },
          {
            "symbol": "WMT",
            "quantScore": 0.646,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 127.05,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 125.04,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -0.115,
              "momentum20d": 6.999,
              "realizedVol10dAnnualized": 13.18,
              "volumeRatio": 0.879,
              "atrPct": 2.493,
              "gapPct": -2.905,
              "relativeStrength5dPct": 4.843,
              "relativeStrength20dPct": 13.921,
              "avgDollarVolume10d": 2571499846,
              "maxSelectedCorrelation": 0.248
            },
            "outcomes": {
              "h1": -0.048,
              "h4": 2.989,
              "d1": 1.821,
              "d3": 0.962
            },
            "selectionPrice": 126.0250015258789,
            "triggeredAt": "2026-11-20T14:30:00.000Z",
            "invalidatedAt": "2026-12-08T14:30:00.000Z"
          },
          {
            "symbol": "SBUX",
            "quantScore": 0.494,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 107.24,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 104.98,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -1.072,
              "momentum20d": 7.095,
              "realizedVol10dAnnualized": 30.68,
              "volumeRatio": 0.535,
              "atrPct": 3.084,
              "gapPct": -0.518,
              "relativeStrength5dPct": 3.886,
              "relativeStrength20dPct": 14.017,
              "avgDollarVolume10d": 659482546,
              "maxSelectedCorrelation": 0.658
            },
            "outcomes": {
              "h1": -0.377,
              "h4": -0.282,
              "d1": -2.514,
              "d3": -0.593
            },
            "selectionPrice": 106.13999938964844,
            "invalidatedAt": "2026-11-19T20:30:00.000Z",
            "triggeredAt": "2026-11-25T16:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-20T16:24:22.024Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "PANW",
            "quantScore": 1.377,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 363.91,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 347.21,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.34,
              "momentum20d": 0.18,
              "realizedVol10dAnnualized": 67.8,
              "volumeRatio": 0.322,
              "atrPct": 5.707,
              "gapPct": -0.744,
              "relativeStrength5dPct": 16.745,
              "relativeStrength20dPct": 7.761,
              "avgDollarVolume10d": 2823777749,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.097,
              "h4": -1.661,
              "d1": 2.331,
              "d3": 1.664
            },
            "selectionPrice": 355.79998779296875,
            "invalidatedAt": "2026-11-20T16:30:00.000Z",
            "triggeredAt": "2026-11-23T14:30:00.000Z"
          },
          {
            "symbol": "TGT",
            "quantScore": 0.902,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 170.98,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 167.08,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.695,
              "momentum20d": 6.907,
              "realizedVol10dAnnualized": 33.38,
              "volumeRatio": 0.306,
              "atrPct": 3.661,
              "gapPct": 1.517,
              "relativeStrength5dPct": 11.1,
              "relativeStrength20dPct": 14.487,
              "avgDollarVolume10d": 813904325,
              "maxSelectedCorrelation": 0.799
            },
            "outcomes": {
              "h1": -0.646,
              "h4": -1.15,
              "d1": -1.239,
              "d3": 0.113
            },
            "selectionPrice": 168.97000122070312,
            "invalidatedAt": "2026-11-20T17:30:00.000Z",
            "triggeredAt": "2026-11-24T14:30:00.000Z"
          },
          {
            "symbol": "UNG",
            "quantScore": 0.672,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 10.42,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 10,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 0.605,
              "momentum20d": 3.25,
              "realizedVol10dAnnualized": 59.43,
              "volumeRatio": 0.307,
              "atrPct": 3.977,
              "gapPct": -0.487,
              "relativeStrength5dPct": 7.01,
              "relativeStrength20dPct": 10.83,
              "avgDollarVolume10d": 201999281,
              "maxSelectedCorrelation": 0.481
            },
            "outcomes": {
              "h1": -0.291,
              "h4": 2.824,
              "d1": -5.891,
              "d3": -4.284
            },
            "selectionPrice": 10.220000267028809,
            "triggeredAt": "2026-11-20T18:30:00.000Z",
            "invalidatedAt": "2026-11-23T14:30:00.000Z"
          },
          {
            "symbol": "WMT",
            "quantScore": 0.663,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 130.92,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 128.84,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 1.397,
              "momentum20d": 7.232,
              "realizedVol10dAnnualized": 17.51,
              "volumeRatio": 0.543,
              "atrPct": 2.423,
              "gapPct": 0.988,
              "relativeStrength5dPct": 7.803,
              "relativeStrength20dPct": 14.813,
              "avgDollarVolume10d": 2681114175,
              "maxSelectedCorrelation": 0.37
            },
            "outcomes": {
              "h1": -0.125,
              "h4": -1.35,
              "d1": -1.732,
              "d3": -1.011
            },
            "selectionPrice": 129.8914031982422,
            "invalidatedAt": "2026-11-20T18:30:00.000Z",
            "triggeredAt": "2026-11-24T14:30:00.000Z"
          },
          {
            "symbol": "COST",
            "quantScore": 0.602,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1130.09,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1112.15,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 1.348,
              "momentum20d": 10.107,
              "realizedVol10dAnnualized": 17.16,
              "volumeRatio": 0.45,
              "atrPct": 1.862,
              "gapPct": 0.751,
              "relativeStrength5dPct": 7.753,
              "relativeStrength20dPct": 17.687,
              "avgDollarVolume10d": 2445388391,
              "maxSelectedCorrelation": 0.726
            },
            "outcomes": {
              "h1": -0.333,
              "h4": -1.143,
              "d1": -2.696,
              "d3": -1.968
            },
            "selectionPrice": 1120.77001953125,
            "invalidatedAt": "2026-11-20T18:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-21T18:34:23.097Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "PANW",
            "quantScore": 1.112,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 352.04,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 334.6,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.542,
              "momentum20d": -3.268,
              "realizedVol10dAnnualized": 73.32,
              "volumeRatio": 1.15,
              "atrPct": 6.029,
              "gapPct": -0.744,
              "relativeStrength5dPct": 15.1,
              "relativeStrength20dPct": 6.438,
              "avgDollarVolume10d": 3036730696,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -2.273
            },
            "selectionPrice": 343.32000732421875,
            "triggeredAt": "2026-11-23T14:30:00.000Z"
          },
          {
            "symbol": "UNG",
            "quantScore": 0.995,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 10.78,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 10.34,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.039,
              "momentum20d": 6.775,
              "realizedVol10dAnnualized": 59.57,
              "volumeRatio": 1.358,
              "atrPct": 4.072,
              "gapPct": -0.487,
              "relativeStrength5dPct": 12.598,
              "relativeStrength20dPct": 16.481,
              "avgDollarVolume10d": 228609542,
              "maxSelectedCorrelation": 0.194
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 6.778
            },
            "selectionPrice": 10.5600004196167,
            "invalidatedAt": "2026-11-23T14:30:00.000Z",
            "triggeredAt": "2026-12-10T14:30:00.000Z"
          },
          {
            "symbol": "WMT",
            "quantScore": 0.627,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 128.97,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 126.93,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -0.109,
              "momentum20d": 5.639,
              "realizedVol10dAnnualized": 12.31,
              "volumeRatio": 1.861,
              "atrPct": 2.46,
              "gapPct": 0.968,
              "relativeStrength5dPct": 8.449,
              "relativeStrength20dPct": 15.345,
              "avgDollarVolume10d": 3028170826,
              "maxSelectedCorrelation": 0.481
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 3.356
            },
            "selectionPrice": 127.94999694824219,
            "invalidatedAt": "2026-11-23T14:30:00.000Z",
            "triggeredAt": "2026-11-23T17:30:00.000Z"
          },
          {
            "symbol": "MCD",
            "quantScore": 0.563,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 275.43,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 271.05,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 0.467,
              "momentum20d": 8.158,
              "realizedVol10dAnnualized": 17.78,
              "volumeRatio": 1.14,
              "atrPct": 2.663,
              "gapPct": 1.311,
              "relativeStrength5dPct": 9.025,
              "relativeStrength20dPct": 17.864,
              "avgDollarVolume10d": 1407287049,
              "maxSelectedCorrelation": 0.453
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 2.198
            },
            "selectionPrice": 273.239990234375,
            "triggeredAt": "2026-11-23T15:30:00.000Z",
            "invalidatedAt": "2026-11-23T14:30:00.000Z"
          },
          {
            "symbol": "COST",
            "quantScore": 0.562,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1110.97,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1093.33,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -0.367,
              "momentum20d": 8.244,
              "realizedVol10dAnnualized": 14.13,
              "volumeRatio": 1.656,
              "atrPct": 1.894,
              "gapPct": 0.751,
              "relativeStrength5dPct": 8.191,
              "relativeStrength20dPct": 17.95,
              "avgDollarVolume10d": 2735337974,
              "maxSelectedCorrelation": 0.508
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 0.292
            },
            "selectionPrice": 1102.1500244140625,
            "invalidatedAt": "2026-11-23T14:30:00.000Z",
            "triggeredAt": "2026-12-04T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-22T18:55:38.486Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "PANW",
            "quantScore": 1.119,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 352.04,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 334.6,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.542,
              "momentum20d": -3.268,
              "realizedVol10dAnnualized": 73.32,
              "volumeRatio": 1.15,
              "atrPct": 6.029,
              "gapPct": -0.744,
              "relativeStrength5dPct": 15.1,
              "relativeStrength20dPct": 6.438,
              "avgDollarVolume10d": 3036730696,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -0.584,
              "d3": -0.523
            },
            "selectionPrice": 343.32000732421875,
            "triggeredAt": "2026-11-23T14:30:00.000Z"
          },
          {
            "symbol": "UNG",
            "quantScore": 0.999,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 10.78,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 10.34,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.039,
              "momentum20d": 6.775,
              "realizedVol10dAnnualized": 59.57,
              "volumeRatio": 1.358,
              "atrPct": 4.072,
              "gapPct": -0.487,
              "relativeStrength5dPct": 12.598,
              "relativeStrength20dPct": 16.481,
              "avgDollarVolume10d": 228609542,
              "maxSelectedCorrelation": 0.194
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 2.225,
              "d3": 6.276
            },
            "selectionPrice": 10.5600004196167,
            "invalidatedAt": "2026-11-23T14:30:00.000Z",
            "triggeredAt": "2026-12-10T14:30:00.000Z"
          },
          {
            "symbol": "WMT",
            "quantScore": 0.625,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 128.97,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 126.93,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -0.109,
              "momentum20d": 5.639,
              "realizedVol10dAnnualized": 12.31,
              "volumeRatio": 1.861,
              "atrPct": 2.46,
              "gapPct": 0.968,
              "relativeStrength5dPct": 8.449,
              "relativeStrength20dPct": 15.345,
              "avgDollarVolume10d": 3028170826,
              "maxSelectedCorrelation": 0.481
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 1.573,
              "d3": 3.396
            },
            "selectionPrice": 127.94999694824219,
            "invalidatedAt": "2026-11-23T14:30:00.000Z",
            "triggeredAt": "2026-11-23T17:30:00.000Z"
          },
          {
            "symbol": "MCD",
            "quantScore": 0.57,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 275.43,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 271.05,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 0.467,
              "momentum20d": 8.158,
              "realizedVol10dAnnualized": 17.78,
              "volumeRatio": 1.14,
              "atrPct": 2.663,
              "gapPct": 1.311,
              "relativeStrength5dPct": 9.025,
              "relativeStrength20dPct": 17.864,
              "avgDollarVolume10d": 1407287049,
              "maxSelectedCorrelation": 0.453
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0.972,
              "d3": 3.297
            },
            "selectionPrice": 273.239990234375,
            "triggeredAt": "2026-11-23T15:30:00.000Z",
            "invalidatedAt": "2026-11-23T14:30:00.000Z"
          },
          {
            "symbol": "COST",
            "quantScore": 0.562,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1110.97,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1093.33,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -0.367,
              "momentum20d": 8.244,
              "realizedVol10dAnnualized": 14.13,
              "volumeRatio": 1.656,
              "atrPct": 1.894,
              "gapPct": 0.751,
              "relativeStrength5dPct": 8.191,
              "relativeStrength20dPct": 17.95,
              "avgDollarVolume10d": 2735337974,
              "maxSelectedCorrelation": 0.508
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 1.132,
              "d3": 0.1
            },
            "selectionPrice": 1102.1500244140625,
            "invalidatedAt": "2026-11-23T14:30:00.000Z",
            "triggeredAt": "2026-12-04T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-23T18:00:06.261Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "DELL",
            "quantScore": 1.721,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 355.58,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 321.2,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.565,
              "momentum20d": -25.863,
              "realizedVol10dAnnualized": 146.63,
              "volumeRatio": 1.262,
              "atrPct": 11.848,
              "gapPct": 35.656,
              "relativeStrength5dPct": 7.957,
              "relativeStrength20dPct": -20.9,
              "avgDollarVolume10d": 2948551207,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0.499,
              "h4": -13.066,
              "d1": -11.513,
              "d3": -7.495
            },
            "selectionPrice": 338.8450012207031,
            "invalidatedAt": "2026-11-24T14:30:00.000Z",
            "triggeredAt": "2026-12-02T14:30:00.000Z"
          },
          {
            "symbol": "PANW",
            "quantScore": 1.465,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 363.11,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 345.76,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 12.131,
              "momentum20d": -6.862,
              "realizedVol10dAnnualized": 70.68,
              "volumeRatio": 0.421,
              "atrPct": 6.058,
              "gapPct": 5.368,
              "relativeStrength5dPct": 14.523,
              "relativeStrength20dPct": -1.899,
              "avgDollarVolume10d": 3111657786,
              "maxSelectedCorrelation": 0.349
            },
            "outcomes": {
              "h1": 0.22,
              "h4": -1.632,
              "d1": -1.142,
              "d3": -0.252
            },
            "selectionPrice": 354.8450012207031,
            "invalidatedAt": "2026-11-25T14:30:00.000Z",
            "triggeredAt": "2026-11-27T17:30:00.000Z"
          },
          {
            "symbol": "UNG",
            "quantScore": 0.779,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 10.09,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 9.68,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 0.662,
              "momentum20d": 3.184,
              "realizedVol10dAnnualized": 58.82,
              "volumeRatio": 0.894,
              "atrPct": 4.849,
              "gapPct": -6.345,
              "relativeStrength5dPct": 3.054,
              "relativeStrength20dPct": 8.147,
              "avgDollarVolume10d": 204653379,
              "maxSelectedCorrelation": 0.519
            },
            "outcomes": {
              "h1": 0,
              "h4": 4.2,
              "d1": 3.644,
              "d3": 0.171
            },
            "selectionPrice": 9.885000228881836,
            "triggeredAt": "2026-11-24T14:30:00.000Z",
            "invalidatedAt": "2026-11-30T14:30:00.000Z"
          },
          {
            "symbol": "CRWD",
            "quantScore": 0.551,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 211.98,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 201.71,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -7.332,
              "momentum20d": -19.694,
              "realizedVol10dAnnualized": 71.6,
              "volumeRatio": 2.693,
              "atrPct": 8.085,
              "gapPct": -4.99,
              "relativeStrength5dPct": -4.94,
              "relativeStrength20dPct": -14.73,
              "avgDollarVolume10d": 2158637784,
              "maxSelectedCorrelation": 0.554
            },
            "outcomes": {
              "h1": 1.053,
              "h4": 1.689,
              "d1": 3.127,
              "d3": 3.093
            },
            "selectionPrice": 206.9600067138672,
            "triggeredAt": "2026-11-24T14:30:00.000Z",
            "invalidatedAt": "2026-11-25T14:30:00.000Z"
          },
          {
            "symbol": "LOW",
            "quantScore": 0.523,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 228.78,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 225.15,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 0.905,
              "momentum20d": 14.236,
              "realizedVol10dAnnualized": 22.62,
              "volumeRatio": 0.261,
              "atrPct": 3.367,
              "gapPct": 0.847,
              "relativeStrength5dPct": 3.297,
              "relativeStrength20dPct": 19.2,
              "avgDollarVolume10d": 806803594,
              "maxSelectedCorrelation": 0.423
            },
            "outcomes": {
              "h1": -0.031,
              "h4": 0.222,
              "d1": 1.684,
              "d3": 3.301
            },
            "selectionPrice": 227.13999938964844,
            "triggeredAt": "2026-11-24T14:30:00.000Z",
            "invalidatedAt": "2026-11-24T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-24T14:29:24.818Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "NVDA",
            "quantScore": 1.643,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 175.34,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 154.76,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.706,
              "momentum20d": -21.762,
              "realizedVol10dAnnualized": 179.91,
              "volumeRatio": 1.903,
              "atrPct": 9.463,
              "gapPct": 33.068,
              "relativeStrength5dPct": 8.093,
              "relativeStrength20dPct": -16.804,
              "avgDollarVolume10d": 77707744854,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.646,
              "h4": 0.505,
              "d1": -6.018,
              "d3": -3.598
            },
            "selectionPrice": 165.0500030517578,
            "invalidatedAt": "2026-11-24T14:30:00.000Z"
          },
          {
            "symbol": "PANW",
            "quantScore": 1.38,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 362.06,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 344.8,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.813,
              "momentum20d": -7.127,
              "realizedVol10dAnnualized": 70.44,
              "volumeRatio": 0.826,
              "atrPct": 6.075,
              "gapPct": 5.389,
              "relativeStrength5dPct": 14.2,
              "relativeStrength20dPct": -2.168,
              "avgDollarVolume10d": 3280226174,
              "maxSelectedCorrelation": 0.308
            },
            "outcomes": {
              "h1": 0.421,
              "h4": 0.499,
              "d1": -2.334,
              "d3": 1.403
            },
            "selectionPrice": 353.42999267578125,
            "invalidatedAt": "2026-11-25T14:30:00.000Z",
            "triggeredAt": "2026-11-27T16:30:00.000Z"
          },
          {
            "symbol": "UNG",
            "quantScore": 0.701,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 10.06,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 9.66,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 0.407,
              "momentum20d": 2.923,
              "realizedVol10dAnnualized": 59.47,
              "volumeRatio": 1.39,
              "atrPct": 4.861,
              "gapPct": -6.345,
              "relativeStrength5dPct": 2.794,
              "relativeStrength20dPct": 7.881,
              "avgDollarVolume10d": 213542450,
              "maxSelectedCorrelation": 0.639
            },
            "outcomes": {
              "h1": 1.117,
              "h4": -0.534,
              "d1": -0.583,
              "d3": -3.867
            },
            "selectionPrice": 9.859999656677246,
            "triggeredAt": "2026-11-24T14:30:00.000Z",
            "invalidatedAt": "2026-11-30T14:30:00.000Z"
          },
          {
            "symbol": "CRWD",
            "quantScore": 0.664,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 213.95,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 203.99,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -6.38,
              "momentum20d": -18.869,
              "realizedVol10dAnnualized": 68.76,
              "volumeRatio": 4.165,
              "atrPct": 8.002,
              "gapPct": -5.147,
              "relativeStrength5dPct": -3.993,
              "relativeStrength20dPct": -13.911,
              "avgDollarVolume10d": 2496748498,
              "maxSelectedCorrelation": 0.603
            },
            "outcomes": {
              "h1": 0.681,
              "h4": 1.414,
              "d1": -5.671,
              "d3": 1.381
            },
            "selectionPrice": 208.97000122070312,
            "triggeredAt": "2026-11-24T14:30:00.000Z",
            "invalidatedAt": "2026-11-25T14:30:00.000Z"
          },
          {
            "symbol": "CSCO",
            "quantScore": 0.526,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 98.68,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 94.92,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 2.412,
              "momentum20d": -9.108,
              "realizedVol10dAnnualized": 56.19,
              "volumeRatio": 1.229,
              "atrPct": 4.747,
              "gapPct": 6.686,
              "relativeStrength5dPct": 4.799,
              "relativeStrength20dPct": -4.15,
              "avgDollarVolume10d": 2240291839,
              "maxSelectedCorrelation": 0.743
            },
            "outcomes": {
              "h1": -0.731,
              "h4": 0.597,
              "d1": -2.267,
              "d3": 2.257
            },
            "selectionPrice": 96.80000305175781,
            "invalidatedAt": "2026-11-24T14:30:00.000Z",
            "triggeredAt": "2026-12-01T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-25T16:04:25.477Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "DELL",
            "quantScore": 0.716,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 285.71,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 259.33,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -12.963,
              "momentum20d": -45.709,
              "realizedVol10dAnnualized": 139.74,
              "volumeRatio": 0.975,
              "atrPct": 14.071,
              "gapPct": -9.384,
              "relativeStrength5dPct": -8.698,
              "relativeStrength20dPct": -36.535,
              "avgDollarVolume10d": 2989417694,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 2.603,
              "h4": 4.788,
              "d1": 10.132,
              "d3": 14.962
            },
            "selectionPrice": 272.70001220703125,
            "triggeredAt": "2026-11-25T16:30:00.000Z"
          },
          {
            "symbol": "TGT",
            "quantScore": 0.69,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 174.26,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 170.23,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 3.806,
              "momentum20d": 16.374,
              "realizedVol10dAnnualized": 33.7,
              "volumeRatio": 0.227,
              "atrPct": 3.5,
              "gapPct": -0.494,
              "relativeStrength5dPct": 8.072,
              "relativeStrength20dPct": 25.548,
              "avgDollarVolume10d": 891446600,
              "maxSelectedCorrelation": 0.043
            },
            "outcomes": {
              "h1": 0.151,
              "h4": -0.023,
              "d1": -0.081,
              "d3": 0.004
            },
            "selectionPrice": 172.2550048828125,
            "invalidatedAt": "2026-11-30T14:30:00.000Z",
            "triggeredAt": "2026-12-02T18:30:00.000Z"
          },
          {
            "symbol": "HD",
            "quantScore": 0.646,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 359.99,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 354.27,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.772,
              "momentum20d": 12.129,
              "realizedVol10dAnnualized": 20.94,
              "volumeRatio": 0.215,
              "atrPct": 2.533,
              "gapPct": 0.37,
              "relativeStrength5dPct": 10.038,
              "relativeStrength20dPct": 21.303,
              "avgDollarVolume10d": 1839274530,
              "maxSelectedCorrelation": 0.357
            },
            "outcomes": {
              "h1": 0.835,
              "h4": 0.557,
              "d1": 0.008,
              "d3": -0.118
            },
            "selectionPrice": 357.19500732421875,
            "triggeredAt": "2026-11-25T16:30:00.000Z",
            "invalidatedAt": "2026-12-01T14:30:00.000Z"
          },
          {
            "symbol": "DE",
            "quantScore": 0.539,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 641.7,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 625.1,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -1.76,
              "momentum20d": -0.966,
              "realizedVol10dAnnualized": 37.84,
              "volumeRatio": 0.637,
              "atrPct": 3.753,
              "gapPct": -4.197,
              "relativeStrength5dPct": 2.506,
              "relativeStrength20dPct": 8.208,
              "avgDollarVolume10d": 884680202,
              "maxSelectedCorrelation": 0.594
            },
            "outcomes": {
              "h1": 1.356,
              "h4": 1.096,
              "d1": 3.398,
              "d3": 3.155
            },
            "selectionPrice": 635.4818115234375,
            "triggeredAt": "2026-11-25T17:30:00.000Z",
            "invalidatedAt": "2026-11-25T16:30:00.000Z"
          },
          {
            "symbol": "MCD",
            "quantScore": 0.5,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 286.09,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 281.55,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 3.573,
              "momentum20d": 13.769,
              "realizedVol10dAnnualized": 12.84,
              "volumeRatio": 0.207,
              "atrPct": 2.218,
              "gapPct": 0.26,
              "relativeStrength5dPct": 7.839,
              "relativeStrength20dPct": 22.943,
              "avgDollarVolume10d": 1299807110,
              "maxSelectedCorrelation": 0.557
            },
            "outcomes": {
              "h1": 0.094,
              "h4": -0.791,
              "d1": -1.144,
              "d3": -2.14
            },
            "selectionPrice": 283.82000732421875,
            "triggeredAt": "2026-11-25T16:30:00.000Z",
            "invalidatedAt": "2026-11-27T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-26T18:39:37.314Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "HD",
            "quantScore": 0.925,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 364.15,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 358.37,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.996,
              "momentum20d": 13.425,
              "realizedVol10dAnnualized": 22.72,
              "volumeRatio": 1.263,
              "atrPct": 2.616,
              "gapPct": 0.37,
              "relativeStrength5dPct": 8.844,
              "relativeStrength20dPct": 20.306,
              "avgDollarVolume10d": 2077118615,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -0.126,
              "d3": -0.126
            },
            "selectionPrice": 361.260009765625,
            "invalidatedAt": "2026-11-27T14:30:00.000Z"
          },
          {
            "symbol": "DELL",
            "quantScore": 0.833,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 311.25,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 282.87,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -5.126,
              "momentum20d": -40.82,
              "realizedVol10dAnnualized": 137.89,
              "volumeRatio": 2.066,
              "atrPct": 12.971,
              "gapPct": -9.384,
              "relativeStrength5dPct": -3.277,
              "relativeStrength20dPct": -33.939,
              "avgDollarVolume10d": 3708075184,
              "maxSelectedCorrelation": 0.136
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 4.392,
              "d3": 4.392
            },
            "selectionPrice": 297.05999755859375,
            "triggeredAt": "2026-11-27T14:30:00.000Z"
          },
          {
            "symbol": "DIS",
            "quantScore": 0.642,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 127.03,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 124.17,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 2.648,
              "momentum20d": 13.944,
              "realizedVol10dAnnualized": 32.95,
              "volumeRatio": 1.233,
              "atrPct": 2.736,
              "gapPct": -0.433,
              "relativeStrength5dPct": 4.497,
              "relativeStrength20dPct": 20.825,
              "avgDollarVolume10d": 1622211900,
              "maxSelectedCorrelation": 0.476
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0.087,
              "d3": 0.087
            },
            "selectionPrice": 125.5999984741211,
            "triggeredAt": "2026-11-27T14:30:00.000Z",
            "invalidatedAt": "2026-12-16T14:30:00.000Z"
          },
          {
            "symbol": "TGT",
            "quantScore": 0.591,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 174.23,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 170.21,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 3.791,
              "momentum20d": 16.357,
              "realizedVol10dAnnualized": 33.72,
              "volumeRatio": 0.739,
              "atrPct": 3.5,
              "gapPct": -0.494,
              "relativeStrength5dPct": 5.64,
              "relativeStrength20dPct": 23.238,
              "avgDollarVolume10d": 951961557,
              "maxSelectedCorrelation": 0.549
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0.086,
              "d3": 0.086
            },
            "selectionPrice": 172.22000122070312,
            "invalidatedAt": "2026-11-30T14:30:00.000Z",
            "triggeredAt": "2026-12-02T18:30:00.000Z"
          },
          {
            "symbol": "MCD",
            "quantScore": 0.581,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 285.77,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 281.23,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 3.456,
              "momentum20d": 13.641,
              "realizedVol10dAnnualized": 12.68,
              "volumeRatio": 1.155,
              "atrPct": 2.292,
              "gapPct": 0.26,
              "relativeStrength5dPct": 5.305,
              "relativeStrength20dPct": 20.522,
              "avgDollarVolume10d": 1436069250,
              "maxSelectedCorrelation": 0.581
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -1.007,
              "d3": -1.007
            },
            "selectionPrice": 283.5,
            "invalidatedAt": "2026-11-27T14:30:00.000Z",
            "triggeredAt": "2026-12-04T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-27T19:35:35.634Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "QCOM",
            "quantScore": 1.139,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 184.08,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 174.46,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.654,
              "momentum20d": -2.022,
              "realizedVol10dAnnualized": 77.43,
              "volumeRatio": 0.583,
              "atrPct": 5.674,
              "gapPct": 2.855,
              "relativeStrength5dPct": 8.915,
              "relativeStrength20dPct": 3.674,
              "avgDollarVolume10d": 2435789359,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -3.222
            },
            "selectionPrice": 178.13609313964844,
            "invalidatedAt": "2026-11-30T19:30:00.000Z"
          },
          {
            "symbol": "NKE",
            "quantScore": 0.867,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 38.09,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 36.55,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.71,
              "momentum20d": 0.458,
              "realizedVol10dAnnualized": 59.35,
              "volumeRatio": 0.588,
              "atrPct": 4.528,
              "gapPct": 0.409,
              "relativeStrength5dPct": 6.97,
              "relativeStrength20dPct": 6.153,
              "avgDollarVolume10d": 1091265680,
              "maxSelectedCorrelation": 0.348
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 0.471
            },
            "selectionPrice": 37.25,
            "invalidatedAt": "2026-11-30T14:30:00.000Z"
          },
          {
            "symbol": "ABNB",
            "quantScore": 0.815,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 181.54,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 176.78,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 3.687,
              "momentum20d": 7.898,
              "realizedVol10dAnnualized": 38.39,
              "volumeRatio": 1.194,
              "atrPct": 3.761,
              "gapPct": 0.906,
              "relativeStrength5dPct": 1.947,
              "relativeStrength20dPct": 13.594,
              "avgDollarVolume10d": 821393973,
              "maxSelectedCorrelation": 0.62
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 0.65
            },
            "selectionPrice": 178.91000366210938,
            "invalidatedAt": "2026-11-30T14:30:00.000Z",
            "triggeredAt": "2026-12-01T16:30:00.000Z"
          },
          {
            "symbol": "IBM",
            "quantScore": 0.725,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 251.49,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 244.67,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.809,
              "momentum20d": -2.03,
              "realizedVol10dAnnualized": 39.63,
              "volumeRatio": 0.461,
              "atrPct": 2.807,
              "gapPct": 0.883,
              "relativeStrength5dPct": 9.07,
              "relativeStrength20dPct": 3.666,
              "avgDollarVolume10d": 1085411259,
              "maxSelectedCorrelation": 0.706
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -0.628
            },
            "selectionPrice": 247.57749938964844,
            "invalidatedAt": "2026-12-01T14:30:00.000Z",
            "triggeredAt": "2026-12-02T16:30:00.000Z"
          },
          {
            "symbol": "DIS",
            "quantScore": 0.607,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 128.64,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 125.84,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.813,
              "momentum20d": 16.691,
              "realizedVol10dAnnualized": 31.84,
              "volumeRatio": 0.526,
              "atrPct": 2.589,
              "gapPct": -0.119,
              "relativeStrength5dPct": 4.074,
              "relativeStrength20dPct": 22.387,
              "avgDollarVolume10d": 1657164647,
              "maxSelectedCorrelation": 0.77
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 1.424
            },
            "selectionPrice": 127.34980010986328,
            "triggeredAt": "2026-11-30T20:30:00.000Z",
            "invalidatedAt": "2026-12-16T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-28T18:20:19.942Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "QCOM",
            "quantScore": 1.132,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 184.08,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 174.46,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.654,
              "momentum20d": -2.022,
              "realizedVol10dAnnualized": 77.43,
              "volumeRatio": 0.584,
              "atrPct": 5.674,
              "gapPct": 2.81,
              "relativeStrength5dPct": 8.915,
              "relativeStrength20dPct": 3.674,
              "avgDollarVolume10d": 2436058856,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -3.313
            },
            "selectionPrice": 177.6199951171875,
            "invalidatedAt": "2026-11-30T19:30:00.000Z"
          },
          {
            "symbol": "ABNB",
            "quantScore": 0.963,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 181.54,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 176.78,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 3.687,
              "momentum20d": 7.898,
              "realizedVol10dAnnualized": 38.39,
              "volumeRatio": 1.378,
              "atrPct": 3.761,
              "gapPct": 0.906,
              "relativeStrength5dPct": 1.947,
              "relativeStrength20dPct": 13.594,
              "avgDollarVolume10d": 835681087,
              "maxSelectedCorrelation": 0.408
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 4.26
            },
            "selectionPrice": 178.91000366210938,
            "invalidatedAt": "2026-11-30T14:30:00.000Z",
            "triggeredAt": "2026-12-01T16:30:00.000Z"
          },
          {
            "symbol": "NKE",
            "quantScore": 0.865,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 38.09,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 36.55,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.71,
              "momentum20d": 0.458,
              "realizedVol10dAnnualized": 59.35,
              "volumeRatio": 0.592,
              "atrPct": 4.528,
              "gapPct": 0.409,
              "relativeStrength5dPct": 6.97,
              "relativeStrength20dPct": 6.153,
              "avgDollarVolume10d": 1091776065,
              "maxSelectedCorrelation": 0.62
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -2.022
            },
            "selectionPrice": 37.20000076293945,
            "invalidatedAt": "2026-11-30T14:30:00.000Z"
          },
          {
            "symbol": "IBM",
            "quantScore": 0.821,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 251.49,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 244.67,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.809,
              "momentum20d": -2.03,
              "realizedVol10dAnnualized": 39.63,
              "volumeRatio": 0.616,
              "atrPct": 2.807,
              "gapPct": 0.883,
              "relativeStrength5dPct": 9.07,
              "relativeStrength20dPct": 3.666,
              "avgDollarVolume10d": 1104223935,
              "maxSelectedCorrelation": 0.706
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -0.253
            },
            "selectionPrice": 247.57749938964844,
            "invalidatedAt": "2026-12-01T14:30:00.000Z",
            "triggeredAt": "2026-12-02T16:30:00.000Z"
          },
          {
            "symbol": "DIS",
            "quantScore": 0.605,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 128.64,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 125.84,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.813,
              "momentum20d": 16.691,
              "realizedVol10dAnnualized": 31.84,
              "volumeRatio": 0.533,
              "atrPct": 2.589,
              "gapPct": -0.119,
              "relativeStrength5dPct": 4.074,
              "relativeStrength20dPct": 22.387,
              "avgDollarVolume10d": 1658313803,
              "maxSelectedCorrelation": 0.77
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 3.321
            },
            "selectionPrice": 127.05940246582031,
            "triggeredAt": "2026-11-30T20:30:00.000Z",
            "invalidatedAt": "2026-12-16T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-29T14:12:00.958Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "QCOM",
            "quantScore": 1.135,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 184.08,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 174.46,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.654,
              "momentum20d": -2.022,
              "realizedVol10dAnnualized": 77.43,
              "volumeRatio": 0.584,
              "atrPct": 5.674,
              "gapPct": 2.81,
              "relativeStrength5dPct": 8.915,
              "relativeStrength20dPct": 3.674,
              "avgDollarVolume10d": 2436058856,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -5.665
            },
            "selectionPrice": 177.6199951171875,
            "invalidatedAt": "2026-11-30T19:30:00.000Z"
          },
          {
            "symbol": "ABNB",
            "quantScore": 0.961,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 181.54,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 176.78,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 3.687,
              "momentum20d": 7.898,
              "realizedVol10dAnnualized": 38.39,
              "volumeRatio": 1.378,
              "atrPct": 3.761,
              "gapPct": 0.906,
              "relativeStrength5dPct": 1.947,
              "relativeStrength20dPct": 13.594,
              "avgDollarVolume10d": 835681087,
              "maxSelectedCorrelation": 0.408
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 3.85
            },
            "selectionPrice": 178.91000366210938,
            "invalidatedAt": "2026-11-30T14:30:00.000Z",
            "triggeredAt": "2026-12-01T16:30:00.000Z"
          },
          {
            "symbol": "NKE",
            "quantScore": 0.866,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 38.09,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 36.55,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.71,
              "momentum20d": 0.458,
              "realizedVol10dAnnualized": 59.35,
              "volumeRatio": 0.592,
              "atrPct": 4.528,
              "gapPct": 0.409,
              "relativeStrength5dPct": 6.97,
              "relativeStrength20dPct": 6.153,
              "avgDollarVolume10d": 1091776065,
              "maxSelectedCorrelation": 0.62
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -1.538
            },
            "selectionPrice": 37.20000076293945,
            "invalidatedAt": "2026-11-30T14:30:00.000Z"
          },
          {
            "symbol": "IBM",
            "quantScore": 0.825,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 251.49,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 244.67,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.809,
              "momentum20d": -2.03,
              "realizedVol10dAnnualized": 39.63,
              "volumeRatio": 0.616,
              "atrPct": 2.807,
              "gapPct": 0.883,
              "relativeStrength5dPct": 9.07,
              "relativeStrength20dPct": 3.666,
              "avgDollarVolume10d": 1104223935,
              "maxSelectedCorrelation": 0.706
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 0.922
            },
            "selectionPrice": 247.57749938964844,
            "invalidatedAt": "2026-12-01T14:30:00.000Z",
            "triggeredAt": "2026-12-02T16:30:00.000Z"
          },
          {
            "symbol": "DIS",
            "quantScore": 0.606,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 128.64,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 125.84,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.813,
              "momentum20d": 16.691,
              "realizedVol10dAnnualized": 31.84,
              "volumeRatio": 0.533,
              "atrPct": 2.589,
              "gapPct": -0.119,
              "relativeStrength5dPct": 4.074,
              "relativeStrength20dPct": 22.387,
              "avgDollarVolume10d": 1658313803,
              "maxSelectedCorrelation": 0.77
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 2.713
            },
            "selectionPrice": 127.05940246582031,
            "triggeredAt": "2026-11-30T20:30:00.000Z",
            "invalidatedAt": "2026-12-16T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-11-30T13:30:48.039Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "QCOM",
            "quantScore": 1.135,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 184.08,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 174.46,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.654,
              "momentum20d": -2.022,
              "realizedVol10dAnnualized": 77.43,
              "volumeRatio": 0.584,
              "atrPct": 5.674,
              "gapPct": 2.81,
              "relativeStrength5dPct": 8.915,
              "relativeStrength20dPct": 3.674,
              "avgDollarVolume10d": 2436058856,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.099,
              "h4": -0.133,
              "d1": -4.43,
              "d3": -5.711
            },
            "selectionPrice": 177.6199951171875,
            "invalidatedAt": "2026-11-30T19:30:00.000Z"
          },
          {
            "symbol": "ABNB",
            "quantScore": 0.965,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 181.54,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 176.78,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 3.687,
              "momentum20d": 7.898,
              "realizedVol10dAnnualized": 38.39,
              "volumeRatio": 1.378,
              "atrPct": 3.761,
              "gapPct": 0.906,
              "relativeStrength5dPct": 1.947,
              "relativeStrength20dPct": 13.594,
              "avgDollarVolume10d": 835681087,
              "maxSelectedCorrelation": 0.408
            },
            "outcomes": {
              "h1": -0.04,
              "h4": 0.582,
              "d1": 1.247,
              "d3": 2.403
            },
            "selectionPrice": 178.91000366210938,
            "invalidatedAt": "2026-11-30T14:30:00.000Z",
            "triggeredAt": "2026-12-01T16:30:00.000Z"
          },
          {
            "symbol": "NKE",
            "quantScore": 0.867,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 38.09,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 36.55,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.71,
              "momentum20d": 0.458,
              "realizedVol10dAnnualized": 59.35,
              "volumeRatio": 0.592,
              "atrPct": 4.528,
              "gapPct": 0.409,
              "relativeStrength5dPct": 6.97,
              "relativeStrength20dPct": 6.153,
              "avgDollarVolume10d": 1091776065,
              "maxSelectedCorrelation": 0.62
            },
            "outcomes": {
              "h1": 0.429,
              "h4": 0.817,
              "d1": -1.344,
              "d3": -3.117
            },
            "selectionPrice": 37.20000076293945,
            "invalidatedAt": "2026-11-30T14:30:00.000Z"
          },
          {
            "symbol": "IBM",
            "quantScore": 0.825,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 251.49,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 244.67,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.809,
              "momentum20d": -2.03,
              "realizedVol10dAnnualized": 39.63,
              "volumeRatio": 0.616,
              "atrPct": 2.807,
              "gapPct": 0.883,
              "relativeStrength5dPct": 9.07,
              "relativeStrength20dPct": 3.666,
              "avgDollarVolume10d": 1104223935,
              "maxSelectedCorrelation": 0.706
            },
            "outcomes": {
              "h1": 0.164,
              "h4": -0.184,
              "d1": -0.347,
              "d3": 8.994
            },
            "selectionPrice": 247.57749938964844,
            "invalidatedAt": "2026-12-01T14:30:00.000Z",
            "triggeredAt": "2026-12-02T16:30:00.000Z"
          },
          {
            "symbol": "DIS",
            "quantScore": 0.607,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 128.64,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 125.84,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.813,
              "momentum20d": 16.691,
              "realizedVol10dAnnualized": 31.84,
              "volumeRatio": 0.533,
              "atrPct": 2.589,
              "gapPct": -0.119,
              "relativeStrength5dPct": 4.074,
              "relativeStrength20dPct": 22.387,
              "avgDollarVolume10d": 1658313803,
              "maxSelectedCorrelation": 0.77
            },
            "outcomes": {
              "h1": 0.296,
              "h4": 0.986,
              "d1": 1.81,
              "d3": 2.63
            },
            "selectionPrice": 127.05940246582031,
            "triggeredAt": "2026-11-30T20:30:00.000Z",
            "invalidatedAt": "2026-12-16T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-01T22:40:24.932Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "PANW",
            "quantScore": 1.547,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 408.15,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 386.99,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 12.489,
              "momentum20d": 8.664,
              "realizedVol10dAnnualized": 76.84,
              "volumeRatio": 0.955,
              "atrPct": 5.676,
              "gapPct": -2.352,
              "relativeStrength5dPct": 10.169,
              "relativeStrength20dPct": 10.87,
              "avgDollarVolume10d": 4159066596,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 17.932,
              "d3": 16.114
            },
            "selectionPrice": 397.57000732421875,
            "invalidatedAt": "2026-12-02T14:30:00.000Z",
            "triggeredAt": "2026-12-03T14:30:00.000Z"
          },
          {
            "symbol": "PLTR",
            "quantScore": 1.346,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 185.48,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 175.62,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 13.297,
              "momentum20d": -1.934,
              "realizedVol10dAnnualized": 78.81,
              "volumeRatio": 1.133,
              "atrPct": 5.262,
              "gapPct": 1.41,
              "relativeStrength5dPct": 10.977,
              "relativeStrength20dPct": 0.272,
              "avgDollarVolume10d": 4277139045,
              "maxSelectedCorrelation": 0.046
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0.446,
              "d3": -1.922
            },
            "selectionPrice": 180.5500030517578,
            "invalidatedAt": "2026-12-07T14:30:00.000Z",
            "triggeredAt": "2026-12-08T14:30:00.000Z"
          },
          {
            "symbol": "SNOW",
            "quantScore": 1.323,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 305.91,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 293.53,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.488,
              "momentum20d": -2.078,
              "realizedVol10dAnnualized": 59.6,
              "volumeRatio": 1.925,
              "atrPct": 5.462,
              "gapPct": 0.615,
              "relativeStrength5dPct": 8.167,
              "relativeStrength20dPct": 0.128,
              "avgDollarVolume10d": 1563508568,
              "maxSelectedCorrelation": 0.719
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -3.482,
              "d3": 0.562
            },
            "selectionPrice": 299.7200012207031,
            "invalidatedAt": "2026-12-02T14:30:00.000Z",
            "triggeredAt": "2026-12-03T14:30:00.000Z"
          },
          {
            "symbol": "AVGO",
            "quantScore": 1.091,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 351.34,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 332.38,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.029,
              "momentum20d": 4.839,
              "realizedVol10dAnnualized": 80.02,
              "volumeRatio": 0.796,
              "atrPct": 6.4,
              "gapPct": 2.682,
              "relativeStrength5dPct": 6.708,
              "relativeStrength20dPct": 7.045,
              "avgDollarVolume10d": 11055115793,
              "maxSelectedCorrelation": 0.732
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0.721,
              "d3": -7.953
            },
            "selectionPrice": 341.8599853515625,
            "invalidatedAt": "2026-12-04T14:30:00.000Z",
            "triggeredAt": "2026-12-11T17:30:00.000Z"
          },
          {
            "symbol": "DIS",
            "quantScore": 1.042,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 132.42,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 129.54,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.905,
              "momentum20d": 18.064,
              "realizedVol10dAnnualized": 31.72,
              "volumeRatio": 1.174,
              "atrPct": 2.569,
              "gapPct": -0.435,
              "relativeStrength5dPct": 6.585,
              "relativeStrength20dPct": 20.27,
              "avgDollarVolume10d": 1953943073,
              "maxSelectedCorrelation": 0.654
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -0.081,
              "d3": 1.125
            },
            "selectionPrice": 130.97999572753906,
            "invalidatedAt": "2026-12-02T14:30:00.000Z",
            "triggeredAt": "2026-12-07T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-02T17:51:02.567Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "MRVL",
            "quantScore": 2,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 161.38,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 147.38,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 17.337,
              "momentum20d": -9.935,
              "realizedVol10dAnnualized": 130.96,
              "volumeRatio": 0.921,
              "atrPct": 8.961,
              "gapPct": -5.894,
              "relativeStrength5dPct": 14.286,
              "relativeStrength20dPct": -8.42,
              "avgDollarVolume10d": 4920684841,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0.391,
              "h4": 6.358,
              "d1": 5.37,
              "d3": -4.317
            },
            "selectionPrice": 154.3000030517578,
            "triggeredAt": "2026-12-03T14:30:00.000Z",
            "invalidatedAt": "2026-12-07T14:30:00.000Z"
          },
          {
            "symbol": "PANW",
            "quantScore": 1.321,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 411.04,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 390.6,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 13.55,
              "momentum20d": 13.96,
              "realizedVol10dAnnualized": 73.61,
              "volumeRatio": 0.34,
              "atrPct": 5.636,
              "gapPct": -1.297,
              "relativeStrength5dPct": 10.499,
              "relativeStrength20dPct": 15.475,
              "avgDollarVolume10d": 3998232201,
              "maxSelectedCorrelation": 0.227
            },
            "outcomes": {
              "h1": -0.109,
              "h4": 15.684,
              "d1": 16.186,
              "d3": 13.9
            },
            "selectionPrice": 400.56500244140625,
            "triggeredAt": "2026-12-03T14:30:00.000Z"
          },
          {
            "symbol": "AVGO",
            "quantScore": 1.103,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 352.17,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 333.35,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 13.844,
              "momentum20d": 6.371,
              "realizedVol10dAnnualized": 79.26,
              "volumeRatio": 0.262,
              "atrPct": 6.035,
              "gapPct": -0.469,
              "relativeStrength5dPct": 10.793,
              "relativeStrength20dPct": 7.886,
              "avgDollarVolume10d": 10479093484,
              "maxSelectedCorrelation": 0.747
            },
            "outcomes": {
              "h1": -0.071,
              "h4": -1.288,
              "d1": -0.551,
              "d3": -9.789
            },
            "selectionPrice": 342.80499267578125,
            "invalidatedAt": "2026-12-04T14:30:00.000Z",
            "triggeredAt": "2026-12-11T18:30:00.000Z"
          },
          {
            "symbol": "CRWD",
            "quantScore": 0.752,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 239.23,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 226.09,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.338,
              "momentum20d": -3.785,
              "realizedVol10dAnnualized": 81.52,
              "volumeRatio": 0.327,
              "atrPct": 6.415,
              "gapPct": -2.125,
              "relativeStrength5dPct": 7.287,
              "relativeStrength20dPct": -2.27,
              "avgDollarVolume10d": 3553551403,
              "maxSelectedCorrelation": 0.738
            },
            "outcomes": {
              "h1": 0.087,
              "h4": 14.305,
              "d1": 16.026,
              "d3": 6.488
            },
            "selectionPrice": 232.63499450683594,
            "triggeredAt": "2026-12-02T20:30:00.000Z",
            "invalidatedAt": "2026-12-14T14:30:00.000Z"
          },
          {
            "symbol": "AMZN",
            "quantScore": 0.564,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 266.76,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 258.08,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.015,
              "momentum20d": 6.835,
              "realizedVol10dAnnualized": 47.69,
              "volumeRatio": 0.748,
              "atrPct": 3.923,
              "gapPct": 0.897,
              "relativeStrength5dPct": 0.965,
              "relativeStrength20dPct": 8.35,
              "avgDollarVolume10d": 12643532390,
              "maxSelectedCorrelation": 0.78
            },
            "outcomes": {
              "h1": 0.245,
              "h4": -1.364,
              "d1": -0.877,
              "d3": -1.666
            },
            "selectionPrice": 262.4599914550781,
            "invalidatedAt": "2026-12-03T14:30:00.000Z",
            "triggeredAt": "2026-12-21T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-03T19:13:07.558Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "PANW",
            "quantScore": 2.619,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 483.84,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 454.2,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 31.695,
              "momentum20d": 33.929,
              "realizedVol10dAnnualized": 91.21,
              "volumeRatio": 1.729,
              "atrPct": 5.651,
              "gapPct": 10.29,
              "relativeStrength5dPct": 28.661,
              "relativeStrength20dPct": 36.037,
              "avgDollarVolume10d": 4630022703,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.43,
              "h4": 0.953,
              "d1": 0.627,
              "d3": -0.877
            },
            "selectionPrice": 469.05499267578125,
            "invalidatedAt": "2026-12-07T15:30:00.000Z",
            "triggeredAt": "2026-12-18T14:30:00.000Z"
          },
          {
            "symbol": "DELL",
            "quantScore": 1.71,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 398.04,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 361.12,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 27.779,
              "momentum20d": -7.057,
              "realizedVol10dAnnualized": 140.37,
              "volumeRatio": 0.414,
              "atrPct": 8.914,
              "gapPct": 2.323,
              "relativeStrength5dPct": 24.744,
              "relativeStrength20dPct": -4.949,
              "avgDollarVolume10d": 4823505391,
              "maxSelectedCorrelation": 0.363
            },
            "outcomes": {
              "h1": -0.696,
              "h4": -6.496,
              "d1": -6.292,
              "d3": -11.833
            },
            "selectionPrice": 379.7149963378906,
            "invalidatedAt": "2026-12-04T14:30:00.000Z"
          },
          {
            "symbol": "IBM",
            "quantScore": 0.774,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 278.06,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 269.64,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 12.477,
              "momentum20d": 9.522,
              "realizedVol10dAnnualized": 44.35,
              "volumeRatio": 1.573,
              "atrPct": 3.026,
              "gapPct": 4.884,
              "relativeStrength5dPct": 9.443,
              "relativeStrength20dPct": 11.63,
              "avgDollarVolume10d": 1439955475,
              "maxSelectedCorrelation": 0.417
            },
            "outcomes": {
              "h1": -0.391,
              "h4": -0.834,
              "d1": -1.816,
              "d3": -1.055
            },
            "selectionPrice": 273.8299865722656,
            "triggeredAt": "2026-12-04T14:30:00.000Z",
            "invalidatedAt": "2026-12-04T20:30:00.000Z"
          },
          {
            "symbol": "AVGO",
            "quantScore": 0.77,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 350.33,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 332.1,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 13.413,
              "momentum20d": 2.735,
              "realizedVol10dAnnualized": 77.1,
              "volumeRatio": 0.338,
              "atrPct": 5.728,
              "gapPct": 0.767,
              "relativeStrength5dPct": 10.378,
              "relativeStrength20dPct": 4.843,
              "avgDollarVolume10d": 10185950514,
              "maxSelectedCorrelation": 0.769
            },
            "outcomes": {
              "h1": 0.62,
              "h4": -8.092,
              "d1": -8.086,
              "d3": -9.466
            },
            "selectionPrice": 341.2200012207031,
            "invalidatedAt": "2026-12-04T14:30:00.000Z",
            "triggeredAt": "2026-12-11T17:30:00.000Z"
          },
          {
            "symbol": "SNOW",
            "quantScore": 0.68,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 298.39,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 286.57,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.248,
              "momentum20d": -0.868,
              "realizedVol10dAnnualized": 58.29,
              "volumeRatio": 1.675,
              "atrPct": 5.867,
              "gapPct": 2.631,
              "relativeStrength5dPct": 6.214,
              "relativeStrength20dPct": 1.24,
              "avgDollarVolume10d": 1986634266,
              "maxSelectedCorrelation": 0.785
            },
            "outcomes": {
              "h1": -1.562,
              "h4": 0.609,
              "d1": 0.736,
              "d3": 2.429
            },
            "selectionPrice": 291.5,
            "invalidatedAt": "2026-12-03T19:30:00.000Z",
            "triggeredAt": "2026-12-04T15:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-04T18:39:26.171Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "PANW",
            "quantScore": 2.509,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 475.05,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 447.9,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 25.825,
              "momentum20d": 32.593,
              "realizedVol10dAnnualized": 84.89,
              "volumeRatio": 0.484,
              "atrPct": 5.771,
              "gapPct": -0.135,
              "relativeStrength5dPct": 25.76,
              "relativeStrength20dPct": 37.551,
              "avgDollarVolume10d": 4219963039,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.056,
              "h4": -1.495,
              "d1": -1.495,
              "d3": -3.052
            },
            "selectionPrice": 461.17999267578125,
            "triggeredAt": "2026-12-07T14:30:00.000Z",
            "invalidatedAt": "2026-12-07T15:30:00.000Z"
          },
          {
            "symbol": "DELL",
            "quantScore": 1.633,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 381,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 345.25,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 14.565,
              "momentum20d": -2.48,
              "realizedVol10dAnnualized": 142.06,
              "volumeRatio": 0.476,
              "atrPct": 9.009,
              "gapPct": -5.053,
              "relativeStrength5dPct": 14.5,
              "relativeStrength20dPct": 2.478,
              "avgDollarVolume10d": 4584645545,
              "maxSelectedCorrelation": 0.401
            },
            "outcomes": {
              "h1": 0.014,
              "h4": -5.914,
              "d1": -5.914,
              "d3": -6.613
            },
            "selectionPrice": 363.2850036621094,
            "invalidatedAt": "2026-12-07T14:30:00.000Z"
          },
          {
            "symbol": "IBM",
            "quantScore": 0.81,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 276.79,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 268.65,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.932,
              "momentum20d": 7.235,
              "realizedVol10dAnnualized": 43.06,
              "volumeRatio": 0.624,
              "atrPct": 3.23,
              "gapPct": 0.637,
              "relativeStrength5dPct": 9.868,
              "relativeStrength20dPct": 12.193,
              "avgDollarVolume10d": 1599660548,
              "maxSelectedCorrelation": 0.559
            },
            "outcomes": {
              "h1": -0.129,
              "h4": 0.775,
              "d1": 0.775,
              "d3": -1.244
            },
            "selectionPrice": 272.7749938964844,
            "triggeredAt": "2026-12-07T14:30:00.000Z",
            "invalidatedAt": "2026-12-07T15:30:00.000Z"
          },
          {
            "symbol": "SNOW",
            "quantScore": 0.628,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 299.18,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 286.9,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.062,
              "momentum20d": 0.84,
              "realizedVol10dAnnualized": 60.51,
              "volumeRatio": 0.465,
              "atrPct": 5.944,
              "gapPct": -0.931,
              "relativeStrength5dPct": 5.998,
              "relativeStrength20dPct": 5.798,
              "avgDollarVolume10d": 2114104790,
              "maxSelectedCorrelation": 0.571
            },
            "outcomes": {
              "h1": 0.94,
              "h4": 1.681,
              "d1": 1.681,
              "d3": -2.254
            },
            "selectionPrice": 292.6549987792969,
            "triggeredAt": "2026-12-07T14:30:00.000Z",
            "invalidatedAt": "2026-12-07T17:30:00.000Z"
          },
          {
            "symbol": "UNG",
            "quantScore": 0.608,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 10.26,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 9.84,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 2.172,
              "momentum20d": 8.454,
              "realizedVol10dAnnualized": 60.13,
              "volumeRatio": 0.749,
              "atrPct": 4.916,
              "gapPct": -1.649,
              "relativeStrength5dPct": 2.107,
              "relativeStrength20dPct": 13.412,
              "avgDollarVolume10d": 202995528,
              "maxSelectedCorrelation": 0.754
            },
            "outcomes": {
              "h1": 0.139,
              "h4": -1.012,
              "d1": -1.012,
              "d3": -1.663
            },
            "selectionPrice": 10.055000305175781,
            "invalidatedAt": "2026-12-07T14:30:00.000Z",
            "triggeredAt": "2026-12-08T15:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-05T18:18:54.724Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "PANW",
            "quantScore": 2.44,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 480.22,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 453,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 27.225,
              "momentum20d": 34.068,
              "realizedVol10dAnnualized": 84.16,
              "volumeRatio": 0.917,
              "atrPct": 5.708,
              "gapPct": -0.134,
              "relativeStrength5dPct": 27.258,
              "relativeStrength20dPct": 39.119,
              "avgDollarVolume10d": 4475680985,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 2.273
            },
            "selectionPrice": 466.6099853515625,
            "invalidatedAt": "2026-12-07T15:30:00.000Z",
            "triggeredAt": "2026-12-08T16:30:00.000Z"
          },
          {
            "symbol": "MU",
            "quantScore": 1.419,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 764.65,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 689.51,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 12.386,
              "momentum20d": -8.57,
              "realizedVol10dAnnualized": 149.15,
              "volumeRatio": 1.042,
              "atrPct": 9.292,
              "gapPct": -5.466,
              "relativeStrength5dPct": 12.419,
              "relativeStrength20dPct": -3.519,
              "avgDollarVolume10d": 29902060011,
              "maxSelectedCorrelation": 0.51
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -0.451
            },
            "selectionPrice": 727.0800170898438,
            "invalidatedAt": "2026-12-07T14:30:00.000Z",
            "triggeredAt": "2026-12-10T14:30:00.000Z"
          },
          {
            "symbol": "IBM",
            "quantScore": 0.731,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 274.77,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 266.45,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.082,
              "momentum20d": 6.405,
              "realizedVol10dAnnualized": 44.42,
              "volumeRatio": 1.16,
              "atrPct": 3.338,
              "gapPct": 0.637,
              "relativeStrength5dPct": 9.115,
              "relativeStrength20dPct": 11.456,
              "avgDollarVolume10d": 1685126264,
              "maxSelectedCorrelation": 0.535
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 4.316
            },
            "selectionPrice": 270.6099853515625,
            "triggeredAt": "2026-12-07T14:30:00.000Z",
            "invalidatedAt": "2026-12-15T14:30:00.000Z"
          },
          {
            "symbol": "SNOW",
            "quantScore": 0.528,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 299.34,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 287.04,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.117,
              "momentum20d": 0.891,
              "realizedVol10dAnnualized": 60.57,
              "volumeRatio": 0.714,
              "atrPct": 5.943,
              "gapPct": -0.931,
              "relativeStrength5dPct": 6.15,
              "relativeStrength20dPct": 5.942,
              "avgDollarVolume10d": 2190566171,
              "maxSelectedCorrelation": 0.629
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 1.114
            },
            "selectionPrice": 293.19000244140625,
            "triggeredAt": "2026-12-07T14:30:00.000Z",
            "invalidatedAt": "2026-12-07T17:30:00.000Z"
          },
          {
            "symbol": "UNG",
            "quantScore": 0.454,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 10.21,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 9.79,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 1.626,
              "momentum20d": 7.875,
              "realizedVol10dAnnualized": 60.69,
              "volumeRatio": 0.972,
              "atrPct": 4.943,
              "gapPct": -1.649,
              "relativeStrength5dPct": 1.659,
              "relativeStrength20dPct": 12.926,
              "avgDollarVolume10d": 206004200,
              "maxSelectedCorrelation": 0.756
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 2.276
            },
            "selectionPrice": 10,
            "invalidatedAt": "2026-12-07T14:30:00.000Z",
            "triggeredAt": "2026-12-08T15:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-06T16:48:13.554Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "PANW",
            "quantScore": 2.518,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 480.22,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 453,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 27.225,
              "momentum20d": 34.068,
              "realizedVol10dAnnualized": 84.16,
              "volumeRatio": 0.917,
              "atrPct": 5.708,
              "gapPct": -0.134,
              "relativeStrength5dPct": 27.258,
              "relativeStrength20dPct": 39.119,
              "avgDollarVolume10d": 4475680985,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -0.989,
              "d3": -0.495
            },
            "selectionPrice": 466.6099853515625,
            "invalidatedAt": "2026-12-07T15:30:00.000Z",
            "triggeredAt": "2026-12-08T16:30:00.000Z"
          },
          {
            "symbol": "MU",
            "quantScore": 1.449,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 764.65,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 689.51,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 12.386,
              "momentum20d": -8.57,
              "realizedVol10dAnnualized": 149.15,
              "volumeRatio": 1.042,
              "atrPct": 9.292,
              "gapPct": -5.466,
              "relativeStrength5dPct": 12.419,
              "relativeStrength20dPct": -3.519,
              "avgDollarVolume10d": 29902060011,
              "maxSelectedCorrelation": 0.51
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -0.166,
              "d3": 8.664
            },
            "selectionPrice": 727.0800170898438,
            "invalidatedAt": "2026-12-07T14:30:00.000Z",
            "triggeredAt": "2026-12-10T14:30:00.000Z"
          },
          {
            "symbol": "IBM",
            "quantScore": 0.759,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 274.77,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 266.45,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.082,
              "momentum20d": 6.405,
              "realizedVol10dAnnualized": 44.42,
              "volumeRatio": 1.16,
              "atrPct": 3.338,
              "gapPct": 0.637,
              "relativeStrength5dPct": 9.115,
              "relativeStrength20dPct": 11.456,
              "avgDollarVolume10d": 1685126264,
              "maxSelectedCorrelation": 0.535
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -1.365,
              "d3": 4.481
            },
            "selectionPrice": 270.6099853515625,
            "triggeredAt": "2026-12-07T14:30:00.000Z",
            "invalidatedAt": "2026-12-15T14:30:00.000Z"
          },
          {
            "symbol": "SNOW",
            "quantScore": 0.543,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 299.34,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 287.04,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.117,
              "momentum20d": 0.891,
              "realizedVol10dAnnualized": 60.57,
              "volumeRatio": 0.714,
              "atrPct": 5.943,
              "gapPct": -0.931,
              "relativeStrength5dPct": 6.15,
              "relativeStrength20dPct": 5.942,
              "avgDollarVolume10d": 2190566171,
              "maxSelectedCorrelation": 0.629
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -2.436,
              "d3": -0.894
            },
            "selectionPrice": 293.19000244140625,
            "triggeredAt": "2026-12-07T14:30:00.000Z",
            "invalidatedAt": "2026-12-07T17:30:00.000Z"
          },
          {
            "symbol": "UNG",
            "quantScore": 0.461,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 10.21,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 9.79,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 1.626,
              "momentum20d": 7.875,
              "realizedVol10dAnnualized": 60.69,
              "volumeRatio": 0.972,
              "atrPct": 4.943,
              "gapPct": -1.649,
              "relativeStrength5dPct": 1.659,
              "relativeStrength20dPct": 12.926,
              "avgDollarVolume10d": 206004200,
              "maxSelectedCorrelation": 0.756
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -1.265,
              "d3": 4.34
            },
            "selectionPrice": 10,
            "invalidatedAt": "2026-12-07T14:30:00.000Z",
            "triggeredAt": "2026-12-08T15:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-07T15:28:21.288Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "PANW",
            "quantScore": 2.21,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 472.13,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 447.55,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 13.833,
              "momentum20d": 46.134,
              "realizedVol10dAnnualized": 77.15,
              "volumeRatio": 0.227,
              "atrPct": 5.915,
              "gapPct": 1.639,
              "relativeStrength5dPct": 15.065,
              "relativeStrength20dPct": 47.377,
              "avgDollarVolume10d": 3949426581,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0.049,
              "h4": 0.439,
              "d1": 5.699,
              "d3": -0.224
            },
            "selectionPrice": 459.70001220703125,
            "invalidatedAt": "2026-12-07T15:30:00.000Z",
            "triggeredAt": "2026-12-08T14:30:00.000Z"
          },
          {
            "symbol": "SHOP",
            "quantScore": 1.73,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 158.02,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 151.07,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 12.922,
              "momentum20d": 7.51,
              "realizedVol10dAnnualized": 64.96,
              "volumeRatio": 0.566,
              "atrPct": 5.635,
              "gapPct": 5.174,
              "relativeStrength5dPct": 14.154,
              "relativeStrength20dPct": 8.752,
              "avgDollarVolume10d": 1091025823,
              "maxSelectedCorrelation": 0.47
            },
            "outcomes": {
              "h1": -1.628,
              "h4": -3.041,
              "d1": -2.677,
              "d3": -3.528
            },
            "selectionPrice": 154.53500366210938,
            "invalidatedAt": "2026-12-07T16:30:00.000Z",
            "triggeredAt": "2026-12-11T16:30:00.000Z"
          },
          {
            "symbol": "CSCO",
            "quantScore": 1.487,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 115.41,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 111.57,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 15.653,
              "momentum20d": 18.565,
              "realizedVol10dAnnualized": 48.79,
              "volumeRatio": 0.208,
              "atrPct": 3.711,
              "gapPct": -0.548,
              "relativeStrength5dPct": 16.885,
              "relativeStrength20dPct": 19.807,
              "avgDollarVolume10d": 2524023556,
              "maxSelectedCorrelation": 0.469
            },
            "outcomes": {
              "h1": -0.177,
              "h4": -1.819,
              "d1": 3.692,
              "d3": 5.125
            },
            "selectionPrice": 113.47000122070312,
            "invalidatedAt": "2026-12-07T18:30:00.000Z",
            "triggeredAt": "2026-12-08T14:30:00.000Z"
          },
          {
            "symbol": "DELL",
            "quantScore": 1.309,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 349.36,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 318.16,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 1.632,
              "momentum20d": 5.317,
              "realizedVol10dAnnualized": 134.92,
              "volumeRatio": 0.372,
              "atrPct": 10.011,
              "gapPct": -5.972,
              "relativeStrength5dPct": 2.864,
              "relativeStrength20dPct": 6.56,
              "avgDollarVolume10d": 3986169591,
              "maxSelectedCorrelation": 0.726
            },
            "outcomes": {
              "h1": 1.29,
              "h4": 0.485,
              "d1": 1.866,
              "d3": 4.499
            },
            "selectionPrice": 333.9049987792969,
            "triggeredAt": "2026-12-09T14:30:00.000Z",
            "invalidatedAt": "2026-12-11T14:30:00.000Z"
          },
          {
            "symbol": "CRWD",
            "quantScore": 1.304,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 260.74,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 243.71,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.22,
              "momentum20d": 16.126,
              "realizedVol10dAnnualized": 97.46,
              "volumeRatio": 0.215,
              "atrPct": 6.989,
              "gapPct": 0.311,
              "relativeStrength5dPct": 8.452,
              "relativeStrength20dPct": 17.369,
              "avgDollarVolume10d": 4051834560,
              "maxSelectedCorrelation": 0.798
            },
            "outcomes": {
              "h1": 0.006,
              "h4": -0.421,
              "d1": 6.675,
              "d3": -2.214
            },
            "selectionPrice": 252.16000366210938,
            "invalidatedAt": "2026-12-07T19:30:00.000Z",
            "triggeredAt": "2026-12-08T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-08T15:56:17.247Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "PANW",
            "quantScore": 2.694,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 489.47,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 463.33,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 19.828,
              "momentum20d": 51.797,
              "realizedVol10dAnnualized": 79.18,
              "volumeRatio": 0.289,
              "atrPct": 6.016,
              "gapPct": 0.938,
              "relativeStrength5dPct": 22.28,
              "relativeStrength20dPct": 53.75,
              "avgDollarVolume10d": 4081720569,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.072,
              "h4": -1.358,
              "d1": -3.786,
              "d3": -4.622
            },
            "selectionPrice": 476.1081848144531,
            "invalidatedAt": "2026-12-09T14:30:00.000Z",
            "triggeredAt": "2026-12-18T14:30:00.000Z"
          },
          {
            "symbol": "CSCO",
            "quantScore": 1.594,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 118.76,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 115.04,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 14.969,
              "momentum20d": 24.56,
              "realizedVol10dAnnualized": 45.97,
              "volumeRatio": 0.245,
              "atrPct": 3.785,
              "gapPct": 1.311,
              "relativeStrength5dPct": 17.42,
              "relativeStrength20dPct": 26.513,
              "avgDollarVolume10d": 2571346684,
              "maxSelectedCorrelation": 0.583
            },
            "outcomes": {
              "h1": 0.076,
              "h4": -0.948,
              "d1": 1.354,
              "d3": 1.295
            },
            "selectionPrice": 116.8949966430664,
            "triggeredAt": "2026-12-08T16:30:00.000Z",
            "invalidatedAt": "2026-12-11T14:30:00.000Z"
          },
          {
            "symbol": "IBM",
            "quantScore": 1.131,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 282.64,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 273.8,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 12.85,
              "momentum20d": 13.559,
              "realizedVol10dAnnualized": 45.86,
              "volumeRatio": 0.199,
              "atrPct": 3.447,
              "gapPct": 0.287,
              "relativeStrength5dPct": 15.302,
              "relativeStrength20dPct": 15.512,
              "avgDollarVolume10d": 1591425474,
              "maxSelectedCorrelation": 0.633
            },
            "outcomes": {
              "h1": 0.026,
              "h4": 0.803,
              "d1": 0.817,
              "d3": -3.494
            },
            "selectionPrice": 278.2250061035156,
            "triggeredAt": "2026-12-08T16:30:00.000Z",
            "invalidatedAt": "2026-12-10T16:30:00.000Z"
          },
          {
            "symbol": "PLTR",
            "quantScore": 0.878,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 187.28,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 181.24,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 2.055,
              "momentum20d": 14.89,
              "realizedVol10dAnnualized": 47.28,
              "volumeRatio": 0.324,
              "atrPct": 4.975,
              "gapPct": 1.132,
              "relativeStrength5dPct": 4.507,
              "relativeStrength20dPct": 16.843,
              "avgDollarVolume10d": 3371806714,
              "maxSelectedCorrelation": 0.411
            },
            "outcomes": {
              "h1": 0,
              "h4": 0.294,
              "d1": 1.583,
              "d3": -2.584
            },
            "selectionPrice": 184.22500610351562,
            "triggeredAt": "2026-12-09T14:30:00.000Z",
            "invalidatedAt": "2026-12-10T19:30:00.000Z"
          },
          {
            "symbol": "META",
            "quantScore": 0.87,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 666.69,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 651.35,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 1.705,
              "momentum20d": 8.009,
              "realizedVol10dAnnualized": 33.6,
              "volumeRatio": 0.555,
              "atrPct": 4.024,
              "gapPct": 1.38,
              "relativeStrength5dPct": 4.157,
              "relativeStrength20dPct": 9.962,
              "avgDollarVolume10d": 8942996088,
              "maxSelectedCorrelation": 0.579
            },
            "outcomes": {
              "h1": 0.662,
              "h4": -0.3,
              "d1": -2.438,
              "d3": 3.405
            },
            "selectionPrice": 658.8200073242188,
            "triggeredAt": "2026-12-08T17:30:00.000Z",
            "invalidatedAt": "2026-12-09T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-09T13:38:47.377Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "PANW",
            "quantScore": 2.583,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 483.97,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 458.25,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 18.497,
              "momentum20d": 50.112,
              "realizedVol10dAnnualized": 78.81,
              "volumeRatio": 0.966,
              "atrPct": 6.122,
              "gapPct": 0.995,
              "relativeStrength5dPct": 20.485,
              "relativeStrength20dPct": 51.598,
              "avgDollarVolume10d": 4371467243,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 1.161,
              "h4": 0.573,
              "d1": -1.31,
              "d3": -1.574
            },
            "selectionPrice": 471.1099853515625,
            "invalidatedAt": "2026-12-09T14:30:00.000Z",
            "triggeredAt": "2026-12-18T14:30:00.000Z"
          },
          {
            "symbol": "CSCO",
            "quantScore": 1.755,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 118.88,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 115.14,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 15.077,
              "momentum20d": 24.678,
              "realizedVol10dAnnualized": 46.17,
              "volumeRatio": 1.363,
              "atrPct": 3.947,
              "gapPct": 1.211,
              "relativeStrength5dPct": 17.064,
              "relativeStrength20dPct": 26.164,
              "avgDollarVolume10d": 2900044929,
              "maxSelectedCorrelation": 0.553
            },
            "outcomes": {
              "h1": 1.054,
              "h4": 1.371,
              "d1": 0.068,
              "d3": 4.782
            },
            "selectionPrice": 117.01000213623047,
            "triggeredAt": "2026-12-09T15:30:00.000Z",
            "invalidatedAt": "2026-12-11T14:30:00.000Z"
          },
          {
            "symbol": "IBM",
            "quantScore": 1.58,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 291.24,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 281.14,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 16.083,
              "momentum20d": 16.812,
              "realizedVol10dAnnualized": 50.96,
              "volumeRatio": 1.345,
              "atrPct": 3.54,
              "gapPct": 0.287,
              "relativeStrength5dPct": 18.07,
              "relativeStrength20dPct": 18.299,
              "avgDollarVolume10d": 1866436753,
              "maxSelectedCorrelation": 0.69
            },
            "outcomes": {
              "h1": 0.627,
              "h4": -1.188,
              "d1": -1.529,
              "d3": -3.478
            },
            "selectionPrice": 286.19000244140625,
            "invalidatedAt": "2026-12-09T19:30:00.000Z"
          },
          {
            "symbol": "HPE",
            "quantScore": 1.01,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 48.9,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 45.46,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 1.093,
              "momentum20d": 5.383,
              "realizedVol10dAnnualized": 105.27,
              "volumeRatio": 0.973,
              "atrPct": 7.89,
              "gapPct": 1.433,
              "relativeStrength5dPct": 3.08,
              "relativeStrength20dPct": 6.87,
              "avgDollarVolume10d": 1076606089,
              "maxSelectedCorrelation": 0.77
            },
            "outcomes": {
              "h1": -0.01,
              "h4": -1.779,
              "d1": -3.16,
              "d3": -10.13
            },
            "selectionPrice": 47.18000030517578,
            "invalidatedAt": "2026-12-10T16:30:00.000Z",
            "triggeredAt": "2026-12-21T14:30:00.000Z"
          },
          {
            "symbol": "UNG",
            "quantScore": 0.767,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 10.28,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 9.92,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 2.434,
              "momentum20d": 8.021,
              "realizedVol10dAnnualized": 51.56,
              "volumeRatio": 1.092,
              "atrPct": 4.816,
              "gapPct": 2.141,
              "relativeStrength5dPct": 4.422,
              "relativeStrength20dPct": 9.508,
              "avgDollarVolume10d": 191445810,
              "maxSelectedCorrelation": 0.583
            },
            "outcomes": {
              "h1": -0.333,
              "h4": 0.835,
              "d1": 7.673,
              "d3": 7.378
            },
            "selectionPrice": 10.100000381469727,
            "triggeredAt": "2026-12-09T14:30:00.000Z",
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-10T20:13:47.734Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "UNG",
            "quantScore": 1.995,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 11.52,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 11.02,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.311,
              "momentum20d": 8.157,
              "realizedVol10dAnnualized": 63.24,
              "volumeRatio": 1.754,
              "atrPct": 4.499,
              "gapPct": 5.212,
              "relativeStrength5dPct": 13.934,
              "relativeStrength20dPct": 14.146,
              "avgDollarVolume10d": 226579602,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.485,
              "h4": -0.485,
              "d1": -0.575,
              "d3": -3.492
            },
            "selectionPrice": 11.270000457763672,
            "invalidatedAt": "2026-12-14T14:30:00.000Z"
          },
          {
            "symbol": "CSCO",
            "quantScore": 1.243,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 118.32,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 114.53,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.753,
              "momentum20d": 18.619,
              "realizedVol10dAnnualized": 47.02,
              "volumeRatio": 0.521,
              "atrPct": 4.027,
              "gapPct": -0.887,
              "relativeStrength5dPct": 11.376,
              "relativeStrength20dPct": 24.608,
              "avgDollarVolume10d": 2916409618,
              "maxSelectedCorrelation": 0.006
            },
            "outcomes": {
              "h1": -0.487,
              "h4": -0.487,
              "d1": 1.258,
              "d3": 6.651
            },
            "selectionPrice": 116.41500091552734,
            "triggeredAt": "2026-12-11T15:30:00.000Z"
          },
          {
            "symbol": "PANW",
            "quantScore": 1.118,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 452.34,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 425.42,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -4.986,
              "momentum20d": 34.477,
              "realizedVol10dAnnualized": 88.52,
              "volumeRatio": 0.378,
              "atrPct": 6.236,
              "gapPct": -1.825,
              "relativeStrength5dPct": -0.363,
              "relativeStrength20dPct": 40.466,
              "avgDollarVolume10d": 4061008122,
              "maxSelectedCorrelation": 0.559
            },
            "outcomes": {
              "h1": 2.044,
              "h4": 2.044,
              "d1": 0.123,
              "d3": 1.931
            },
            "selectionPrice": 438.7601013183594,
            "triggeredAt": "2026-12-11T15:30:00.000Z",
            "invalidatedAt": "2026-12-14T14:30:00.000Z"
          },
          {
            "symbol": "SHOP",
            "quantScore": 0.962,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 149.31,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 144.18,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.134,
              "momentum20d": 0.092,
              "realizedVol10dAnnualized": 50.52,
              "volumeRatio": 0.751,
              "atrPct": 5.945,
              "gapPct": -2.142,
              "relativeStrength5dPct": 8.756,
              "relativeStrength20dPct": 6.081,
              "avgDollarVolume10d": 1206004137,
              "maxSelectedCorrelation": 0.462
            },
            "outcomes": {
              "h1": 5.83,
              "h4": 5.83,
              "d1": 10.408,
              "d3": 14.034
            },
            "selectionPrice": 146.74000549316406,
            "triggeredAt": "2026-12-11T14:30:00.000Z"
          },
          {
            "symbol": "IBM",
            "quantScore": 0.904,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 283.23,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 272.57,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 1.176,
              "momentum20d": 13.647,
              "realizedVol10dAnnualized": 55.32,
              "volumeRatio": 0.648,
              "atrPct": 3.947,
              "gapPct": 0.882,
              "relativeStrength5dPct": 5.799,
              "relativeStrength20dPct": 19.635,
              "avgDollarVolume10d": 1927239459,
              "maxSelectedCorrelation": 0.797
            },
            "outcomes": {
              "h1": -1.243,
              "h4": -1.243,
              "d1": -0.988,
              "d3": -0.753
            },
            "selectionPrice": 277.8999938964844,
            "invalidatedAt": "2026-12-11T14:30:00.000Z",
            "triggeredAt": "2026-12-18T15:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-12T18:56:07.505Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "SHOP",
            "quantScore": 2.768,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 164.86,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 157.7,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 13.842,
              "momentum20d": 8.053,
              "realizedVol10dAnnualized": 64.08,
              "volumeRatio": 9.544,
              "atrPct": 5.625,
              "gapPct": 0.369,
              "relativeStrength5dPct": 16.972,
              "relativeStrength20dPct": 15.229,
              "avgDollarVolume10d": 2694825887,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 1.459
            },
            "selectionPrice": 161.27999877929688,
            "triggeredAt": "2026-12-14T14:30:00.000Z",
            "invalidatedAt": "2026-12-17T14:30:00.000Z"
          },
          {
            "symbol": "UNG",
            "quantScore": 1.657,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 11.49,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 11.03,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 12.6,
              "momentum20d": 10.176,
              "realizedVol10dAnnualized": 58.38,
              "volumeRatio": 1.334,
              "atrPct": 4.421,
              "gapPct": -0.177,
              "relativeStrength5dPct": 15.73,
              "relativeStrength20dPct": 17.352,
              "avgDollarVolume10d": 254901858,
              "maxSelectedCorrelation": 0.336
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -0.641
            },
            "selectionPrice": 11.260000228881836,
            "invalidatedAt": "2026-12-14T14:30:00.000Z"
          },
          {
            "symbol": "AVGO",
            "quantScore": 1.569,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 358.94,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 342.66,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.6,
              "momentum20d": 1.616,
              "realizedVol10dAnnualized": 66.93,
              "volumeRatio": 1.756,
              "atrPct": 5.211,
              "gapPct": 2.281,
              "relativeStrength5dPct": 13.73,
              "relativeStrength20dPct": 8.792,
              "avgDollarVolume10d": 11419658655,
              "maxSelectedCorrelation": 0.325
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -1.877
            },
            "selectionPrice": 350.79998779296875,
            "triggeredAt": "2026-12-14T14:30:00.000Z"
          },
          {
            "symbol": "META",
            "quantScore": 1.442,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 696.63,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 678.05,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.851,
              "momentum20d": 9.315,
              "realizedVol10dAnnualized": 39.03,
              "volumeRatio": 1.511,
              "atrPct": 3.961,
              "gapPct": 2.881,
              "relativeStrength5dPct": 12.982,
              "relativeStrength20dPct": 16.49,
              "avgDollarVolume10d": 10500431730,
              "maxSelectedCorrelation": 0.728
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -2.458
            },
            "selectionPrice": 687.3400268554688,
            "invalidatedAt": "2026-12-14T15:30:00.000Z",
            "triggeredAt": "2026-12-17T14:30:00.000Z"
          },
          {
            "symbol": "CSCO",
            "quantScore": 1.307,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 119.53,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 115.63,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.418,
              "momentum20d": 16.693,
              "realizedVol10dAnnualized": 47.82,
              "volumeRatio": 0.968,
              "atrPct": 4.034,
              "gapPct": -0.801,
              "relativeStrength5dPct": 10.548,
              "relativeStrength20dPct": 23.869,
              "avgDollarVolume10d": 3308918775,
              "maxSelectedCorrelation": 0.236
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -3.417
            },
            "selectionPrice": 117.58000183105469,
            "triggeredAt": "2026-12-14T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-13T23:24:39.178Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "SHOP",
            "quantScore": 2.767,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 164.86,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 157.7,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 13.842,
              "momentum20d": 8.053,
              "realizedVol10dAnnualized": 64.08,
              "volumeRatio": 9.544,
              "atrPct": 5.625,
              "gapPct": 0.369,
              "relativeStrength5dPct": 16.972,
              "relativeStrength20dPct": 15.229,
              "avgDollarVolume10d": 2694825887,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 2.376,
              "d3": -1.861
            },
            "selectionPrice": 161.27999877929688,
            "triggeredAt": "2026-12-14T14:30:00.000Z",
            "invalidatedAt": "2026-12-17T14:30:00.000Z"
          },
          {
            "symbol": "UNG",
            "quantScore": 1.652,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 11.49,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 11.03,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 12.6,
              "momentum20d": 10.176,
              "realizedVol10dAnnualized": 58.38,
              "volumeRatio": 1.334,
              "atrPct": 4.421,
              "gapPct": -0.177,
              "relativeStrength5dPct": 15.73,
              "relativeStrength20dPct": 17.352,
              "avgDollarVolume10d": 254901858,
              "maxSelectedCorrelation": 0.336
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 1.329,
              "d3": -6.047
            },
            "selectionPrice": 11.260000228881836,
            "invalidatedAt": "2026-12-14T14:30:00.000Z"
          },
          {
            "symbol": "AVGO",
            "quantScore": 1.565,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 358.94,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 342.66,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.6,
              "momentum20d": 1.616,
              "realizedVol10dAnnualized": 66.93,
              "volumeRatio": 1.756,
              "atrPct": 5.211,
              "gapPct": 2.281,
              "relativeStrength5dPct": 13.73,
              "relativeStrength20dPct": 8.792,
              "avgDollarVolume10d": 11419658655,
              "maxSelectedCorrelation": 0.325
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -2.829,
              "d3": 5.26
            },
            "selectionPrice": 350.79998779296875,
            "triggeredAt": "2026-12-14T14:30:00.000Z"
          },
          {
            "symbol": "META",
            "quantScore": 1.437,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 696.63,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 678.05,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.851,
              "momentum20d": 9.315,
              "realizedVol10dAnnualized": 39.03,
              "volumeRatio": 1.511,
              "atrPct": 3.961,
              "gapPct": 2.881,
              "relativeStrength5dPct": 12.982,
              "relativeStrength20dPct": 16.49,
              "avgDollarVolume10d": 10500431730,
              "maxSelectedCorrelation": 0.728
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -1.959,
              "d3": 2.611
            },
            "selectionPrice": 687.3400268554688,
            "invalidatedAt": "2026-12-14T15:30:00.000Z",
            "triggeredAt": "2026-12-17T14:30:00.000Z"
          },
          {
            "symbol": "CSCO",
            "quantScore": 1.302,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 119.53,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 115.63,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.418,
              "momentum20d": 16.693,
              "realizedVol10dAnnualized": 47.82,
              "volumeRatio": 0.968,
              "atrPct": 4.034,
              "gapPct": -0.801,
              "relativeStrength5dPct": 10.548,
              "relativeStrength20dPct": 23.869,
              "avgDollarVolume10d": 3308918775,
              "maxSelectedCorrelation": 0.236
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -4.778,
              "d3": 0.048
            },
            "selectionPrice": 117.58000183105469,
            "triggeredAt": "2026-12-14T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-16T14:53:55.168Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "MU",
            "quantScore": 1.891,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 806.77,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 758.89,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.92,
              "momentum20d": 8.875,
              "realizedVol10dAnnualized": 88.27,
              "volumeRatio": 0.199,
              "atrPct": 7.165,
              "gapPct": 6.114,
              "relativeStrength5dPct": 10.866,
              "relativeStrength20dPct": 15.774,
              "avgDollarVolume10d": 28281899362,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0.218,
              "h4": 3.356,
              "d1": 6.507,
              "d3": 1.16
            },
            "selectionPrice": 784.1400146484375,
            "triggeredAt": "2026-12-16T20:30:00.000Z",
            "invalidatedAt": "2026-12-22T14:30:00.000Z"
          },
          {
            "symbol": "ORCL",
            "quantScore": 1.859,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 115.66,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 109.75,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 13.442,
              "momentum20d": -5.361,
              "realizedVol10dAnnualized": 75.69,
              "volumeRatio": 0.233,
              "atrPct": 5.322,
              "gapPct": 3.942,
              "relativeStrength5dPct": 18.389,
              "relativeStrength20dPct": 1.538,
              "avgDollarVolume10d": 4827353499,
              "maxSelectedCorrelation": 0.429
            },
            "outcomes": {
              "h1": 0.382,
              "h4": 4.189,
              "d1": 9.852,
              "d3": 13.639
            },
            "selectionPrice": 112.93000030517578,
            "invalidatedAt": "2026-12-16T15:30:00.000Z",
            "triggeredAt": "2026-12-17T14:30:00.000Z"
          },
          {
            "symbol": "AVGO",
            "quantScore": 1.847,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 365.46,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 350.12,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 13.092,
              "momentum20d": 7.316,
              "realizedVol10dAnnualized": 61.88,
              "volumeRatio": 0.097,
              "atrPct": 4.822,
              "gapPct": 3.711,
              "relativeStrength5dPct": 18.039,
              "relativeStrength20dPct": 14.215,
              "avgDollarVolume10d": 11428636899,
              "maxSelectedCorrelation": 0.592
            },
            "outcomes": {
              "h1": 1.049,
              "h4": 3.312,
              "d1": 8.058,
              "d3": 10.976
            },
            "selectionPrice": 358.57000732421875,
            "triggeredAt": "2026-12-16T20:30:00.000Z"
          },
          {
            "symbol": "PANW",
            "quantScore": 1.773,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 462.22,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 437.7,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": -1.296,
              "momentum20d": 42.352,
              "realizedVol10dAnnualized": 78.64,
              "volumeRatio": 0.135,
              "atrPct": 6.301,
              "gapPct": 2.356,
              "relativeStrength5dPct": 3.65,
              "relativeStrength20dPct": 49.251,
              "avgDollarVolume10d": 3824244794,
              "maxSelectedCorrelation": 0.267
            },
            "outcomes": {
              "h1": 0.336,
              "h4": 2.35,
              "d1": 2.417,
              "d3": 7.761
            },
            "selectionPrice": 450.0199890136719,
            "triggeredAt": "2026-12-17T14:30:00.000Z"
          },
          {
            "symbol": "SHOP",
            "quantScore": 1.523,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 169.97,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 163.01,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.054,
              "momentum20d": 12.638,
              "realizedVol10dAnnualized": 60.39,
              "volumeRatio": 0.06,
              "atrPct": 4.921,
              "gapPct": -0.309,
              "relativeStrength5dPct": 13.001,
              "relativeStrength20dPct": 19.537,
              "avgDollarVolume10d": 2904685246,
              "maxSelectedCorrelation": 0.394
            },
            "outcomes": {
              "h1": -0.766,
              "h4": -0.318,
              "d1": -1.62,
              "d3": 1.023
            },
            "selectionPrice": 166.35000610351562,
            "invalidatedAt": "2026-12-17T14:30:00.000Z",
            "triggeredAt": "2026-12-18T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-17T15:32:56.803Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "ARM",
            "quantScore": 2.414,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 195.63,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 182.41,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 24.257,
              "momentum20d": 3.07,
              "realizedVol10dAnnualized": 100.9,
              "volumeRatio": 0.561,
              "atrPct": 6.371,
              "gapPct": 6.596,
              "relativeStrength5dPct": 23.097,
              "relativeStrength20dPct": 5.907,
              "avgDollarVolume10d": 985357767,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.83,
              "h4": -1.253,
              "d1": 1.297,
              "d3": 0.799
            },
            "selectionPrice": 189.11000061035156,
            "triggeredAt": "2026-12-21T14:30:00.000Z",
            "invalidatedAt": "2026-12-22T14:30:00.000Z"
          },
          {
            "symbol": "MU",
            "quantScore": 1.922,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 854.22,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 802.65,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 16.719,
              "momentum20d": 16.285,
              "realizedVol10dAnnualized": 89.84,
              "volumeRatio": 0.318,
              "atrPct": 6.687,
              "gapPct": 1.81,
              "relativeStrength5dPct": 15.559,
              "relativeStrength20dPct": 19.122,
              "avgDollarVolume10d": 31027299250,
              "maxSelectedCorrelation": 0.794
            },
            "outcomes": {
              "h1": 0.032,
              "h4": 0.684,
              "d1": -5.56,
              "d3": -6.034
            },
            "selectionPrice": 828.72998046875,
            "triggeredAt": "2026-12-17T20:30:00.000Z",
            "invalidatedAt": "2026-12-18T14:30:00.000Z"
          },
          {
            "symbol": "ORCL",
            "quantScore": 1.684,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 120.89,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 114.53,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 21.652,
              "momentum20d": 2.357,
              "realizedVol10dAnnualized": 77.89,
              "volumeRatio": 0.225,
              "atrPct": 5.437,
              "gapPct": 3.941,
              "relativeStrength5dPct": 20.492,
              "relativeStrength20dPct": 5.194,
              "avgDollarVolume10d": 5415115001,
              "maxSelectedCorrelation": 0.763
            },
            "outcomes": {
              "h1": 0.926,
              "h4": 1.324,
              "d1": 0.737,
              "d3": 2.061
            },
            "selectionPrice": 117.83989715576172,
            "triggeredAt": "2026-12-17T18:30:00.000Z",
            "invalidatedAt": "2026-12-30T15:30:00.000Z"
          },
          {
            "symbol": "AVGO",
            "quantScore": 1.506,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 390.01,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 372.31,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 18.131,
              "momentum20d": 11.581,
              "realizedVol10dAnnualized": 67.02,
              "volumeRatio": 0.206,
              "atrPct": 4.774,
              "gapPct": 2.559,
              "relativeStrength5dPct": 16.971,
              "relativeStrength20dPct": 14.418,
              "avgDollarVolume10d": 13171792062,
              "maxSelectedCorrelation": 0.737
            },
            "outcomes": {
              "h1": 1.034,
              "h4": 0.987,
              "d1": 2.922,
              "d3": 2.587
            },
            "selectionPrice": 380.93499755859375,
            "triggeredAt": "2026-12-18T14:30:00.000Z"
          },
          {
            "symbol": "PANW",
            "quantScore": 1.49,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 464.05,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 451.13,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.206,
              "momentum20d": 47.949,
              "realizedVol10dAnnualized": 40.78,
              "volumeRatio": 0.202,
              "atrPct": 6.009,
              "gapPct": 1.34,
              "relativeStrength5dPct": 3.046,
              "relativeStrength20dPct": 50.786,
              "avgDollarVolume10d": 3333741855,
              "maxSelectedCorrelation": 0.35
            },
            "outcomes": {
              "h1": -0.032,
              "h4": 0.258,
              "d1": 6.538,
              "d3": 4.258
            },
            "selectionPrice": 457.4939880371094,
            "triggeredAt": "2026-12-17T19:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-18T15:32:31.289Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "PANW",
            "quantScore": 2.256,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 507.8,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 489.29,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 13.352,
              "momentum20d": 46.665,
              "realizedVol10dAnnualized": 53.57,
              "volumeRatio": 0.457,
              "atrPct": 5.407,
              "gapPct": 3.2,
              "relativeStrength5dPct": 11.167,
              "relativeStrength20dPct": 47.966,
              "avgDollarVolume10d": 3542874592,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.951,
              "h4": -0.993,
              "d1": -2.139,
              "d3": -0.679
            },
            "selectionPrice": 498.510009765625,
            "invalidatedAt": "2026-12-18T17:30:00.000Z",
            "triggeredAt": "2026-12-29T14:30:00.000Z"
          },
          {
            "symbol": "PLTR",
            "quantScore": 1.834,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 207.77,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 200.84,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 13.608,
              "momentum20d": 30.403,
              "realizedVol10dAnnualized": 48.94,
              "volumeRatio": 0.621,
              "atrPct": 4.177,
              "gapPct": 0.501,
              "relativeStrength5dPct": 11.423,
              "relativeStrength20dPct": 31.704,
              "avgDollarVolume10d": 3329008267,
              "maxSelectedCorrelation": 0.75
            },
            "outcomes": {
              "h1": -0.42,
              "h4": -0.354,
              "d1": 0.628,
              "d3": 1.561
            },
            "selectionPrice": 204.2552947998047,
            "triggeredAt": "2026-12-21T14:30:00.000Z"
          },
          {
            "symbol": "ARM",
            "quantScore": 1.805,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 194.39,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 182.48,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 20.061,
              "momentum20d": 3.105,
              "realizedVol10dAnnualized": 91.21,
              "volumeRatio": 0.24,
              "atrPct": 6.335,
              "gapPct": -2.897,
              "relativeStrength5dPct": 17.876,
              "relativeStrength20dPct": 4.406,
              "avgDollarVolume10d": 1030986004,
              "maxSelectedCorrelation": 0.649
            },
            "outcomes": {
              "h1": 0.157,
              "h4": 0.219,
              "d1": -0.492,
              "d3": 0.144
            },
            "selectionPrice": 188.10000610351562,
            "triggeredAt": "2026-12-18T16:30:00.000Z",
            "invalidatedAt": "2026-12-22T14:30:00.000Z"
          },
          {
            "symbol": "DELL",
            "quantScore": 1.742,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 360.66,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 339.07,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 16.312,
              "momentum20d": 11.739,
              "realizedVol10dAnnualized": 89.09,
              "volumeRatio": 0.222,
              "atrPct": 6.903,
              "gapPct": -1.535,
              "relativeStrength5dPct": 14.127,
              "relativeStrength20dPct": 13.04,
              "avgDollarVolume10d": 2493130888,
              "maxSelectedCorrelation": 0.745
            },
            "outcomes": {
              "h1": -0.339,
              "h4": -0.044,
              "d1": -1.601,
              "d3": -1.689
            },
            "selectionPrice": 349.44000244140625,
            "triggeredAt": "2026-12-21T14:30:00.000Z",
            "invalidatedAt": "2026-12-22T14:30:00.000Z"
          },
          {
            "symbol": "ORCL",
            "quantScore": 1.593,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 121.69,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 116.76,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 22.685,
              "momentum20d": 4.684,
              "realizedVol10dAnnualized": 59.75,
              "volumeRatio": 0.16,
              "atrPct": 5.324,
              "gapPct": -0.792,
              "relativeStrength5dPct": 20.5,
              "relativeStrength20dPct": 5.985,
              "avgDollarVolume10d": 5326094172,
              "maxSelectedCorrelation": 0.696
            },
            "outcomes": {
              "h1": -0.399,
              "h4": 0.732,
              "d1": 1.314,
              "d3": 1.173
            },
            "selectionPrice": 119.1500015258789,
            "triggeredAt": "2026-12-21T14:30:00.000Z",
            "invalidatedAt": "2026-12-22T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-19T14:38:56.377Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "ARM",
            "quantScore": 1.911,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 201.27,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 189.23,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 24.403,
              "momentum20d": 6.834,
              "realizedVol10dAnnualized": 88.94,
              "volumeRatio": 1.091,
              "atrPct": 6.217,
              "gapPct": -3.167,
              "relativeStrength5dPct": 21.269,
              "relativeStrength20dPct": 7.219,
              "avgDollarVolume10d": 1177570323,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -3.345
            },
            "selectionPrice": 195.25,
            "invalidatedAt": "2026-12-22T14:30:00.000Z"
          },
          {
            "symbol": "PANW",
            "quantScore": 1.83,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 495.45,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 479.45,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.829,
              "momentum20d": 43.401,
              "realizedVol10dAnnualized": 47.4,
              "volumeRatio": 2.29,
              "atrPct": 5.578,
              "gapPct": 2.94,
              "relativeStrength5dPct": 7.696,
              "relativeStrength20dPct": 43.786,
              "avgDollarVolume10d": 4067029428,
              "maxSelectedCorrelation": 0.526
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 2.035
            },
            "selectionPrice": 487.45001220703125,
            "triggeredAt": "2026-12-21T14:30:00.000Z",
            "invalidatedAt": "2026-12-21T14:30:00.000Z"
          },
          {
            "symbol": "DELL",
            "quantScore": 1.715,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 365.21,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 343.29,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 17.769,
              "momentum20d": 13.139,
              "realizedVol10dAnnualized": 89.3,
              "volumeRatio": 1.281,
              "atrPct": 6.83,
              "gapPct": -1.535,
              "relativeStrength5dPct": 14.636,
              "relativeStrength20dPct": 13.524,
              "avgDollarVolume10d": 2845268693,
              "maxSelectedCorrelation": 0.754
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -2.717
            },
            "selectionPrice": 354.25,
            "invalidatedAt": "2026-12-22T14:30:00.000Z",
            "triggeredAt": "2026-12-24T14:30:00.000Z"
          },
          {
            "symbol": "MU",
            "quantScore": 1.497,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 833.54,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 779.2,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.557,
              "momentum20d": 14.335,
              "realizedVol10dAnnualized": 97.27,
              "volumeRatio": 1.563,
              "atrPct": 7.603,
              "gapPct": -7.203,
              "relativeStrength5dPct": 3.424,
              "relativeStrength20dPct": 14.72,
              "avgDollarVolume10d": 36061777380,
              "maxSelectedCorrelation": 0.788
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -2.159
            },
            "selectionPrice": 806.3699951171875,
            "invalidatedAt": "2026-12-22T14:30:00.000Z"
          },
          {
            "symbol": "ORCL",
            "quantScore": 1.488,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 122.91,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 118.01,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 23.956,
              "momentum20d": 5.769,
              "realizedVol10dAnnualized": 58.75,
              "volumeRatio": 0.744,
              "atrPct": 5.27,
              "gapPct": -0.792,
              "relativeStrength5dPct": 20.822,
              "relativeStrength20dPct": 6.154,
              "avgDollarVolume10d": 5809650841,
              "maxSelectedCorrelation": 0.676
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -2.881
            },
            "selectionPrice": 120.45999908447266,
            "triggeredAt": "2026-12-21T14:30:00.000Z",
            "invalidatedAt": "2026-12-22T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-20T16:06:54.190Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "ARM",
            "quantScore": 1.917,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 201.27,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 189.23,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 24.403,
              "momentum20d": 6.834,
              "realizedVol10dAnnualized": 88.94,
              "volumeRatio": 1.091,
              "atrPct": 6.217,
              "gapPct": -3.167,
              "relativeStrength5dPct": 21.269,
              "relativeStrength20dPct": 7.219,
              "avgDollarVolume10d": 1177570323,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0.64,
              "d3": -4.438
            },
            "selectionPrice": 195.25,
            "invalidatedAt": "2026-12-22T14:30:00.000Z"
          },
          {
            "symbol": "PANW",
            "quantScore": 1.828,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 495.45,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 479.45,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 10.829,
              "momentum20d": 43.401,
              "realizedVol10dAnnualized": 47.4,
              "volumeRatio": 2.29,
              "atrPct": 5.578,
              "gapPct": 2.94,
              "relativeStrength5dPct": 7.696,
              "relativeStrength20dPct": 43.786,
              "avgDollarVolume10d": 4067029428,
              "maxSelectedCorrelation": 0.526
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 1.492,
              "d3": 3.245
            },
            "selectionPrice": 487.45001220703125,
            "triggeredAt": "2026-12-21T14:30:00.000Z",
            "invalidatedAt": "2026-12-21T14:30:00.000Z"
          },
          {
            "symbol": "DELL",
            "quantScore": 1.718,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 365.21,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 343.29,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 17.769,
              "momentum20d": 13.139,
              "realizedVol10dAnnualized": 89.3,
              "volumeRatio": 1.281,
              "atrPct": 6.83,
              "gapPct": -1.535,
              "relativeStrength5dPct": 14.636,
              "relativeStrength20dPct": 13.524,
              "avgDollarVolume10d": 2845268693,
              "maxSelectedCorrelation": 0.754
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -0.089,
              "d3": 0.942
            },
            "selectionPrice": 354.25,
            "invalidatedAt": "2026-12-22T14:30:00.000Z",
            "triggeredAt": "2026-12-24T14:30:00.000Z"
          },
          {
            "symbol": "MU",
            "quantScore": 1.498,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 833.54,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 779.2,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.557,
              "momentum20d": 14.335,
              "realizedVol10dAnnualized": 97.27,
              "volumeRatio": 1.563,
              "atrPct": 7.603,
              "gapPct": -7.203,
              "relativeStrength5dPct": 3.424,
              "relativeStrength20dPct": 14.72,
              "avgDollarVolume10d": 36061777380,
              "maxSelectedCorrelation": 0.788
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 1.092,
              "d3": -2.956
            },
            "selectionPrice": 806.3699951171875,
            "invalidatedAt": "2026-12-22T14:30:00.000Z"
          },
          {
            "symbol": "ORCL",
            "quantScore": 1.494,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 122.91,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 118.01,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 23.956,
              "momentum20d": 5.769,
              "realizedVol10dAnnualized": 58.75,
              "volumeRatio": 0.744,
              "atrPct": 5.27,
              "gapPct": -0.792,
              "relativeStrength5dPct": 20.822,
              "relativeStrength20dPct": 6.154,
              "avgDollarVolume10d": 5809650841,
              "maxSelectedCorrelation": 0.676
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": -0.139,
              "d3": -3.793
            },
            "selectionPrice": 120.45999908447266,
            "triggeredAt": "2026-12-21T14:30:00.000Z",
            "invalidatedAt": "2026-12-22T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-21T19:26:50.645Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "ARM",
            "quantScore": 1.949,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 200.59,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 189.42,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 28.377,
              "momentum20d": 10.067,
              "realizedVol10dAnnualized": 82.67,
              "volumeRatio": 0.36,
              "atrPct": 6.119,
              "gapPct": -0.102,
              "relativeStrength5dPct": 23.671,
              "relativeStrength20dPct": 8.057,
              "avgDollarVolume10d": 1130833497,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 1.331,
              "h4": -4.042,
              "d1": -4.116,
              "d3": -5.071
            },
            "selectionPrice": 195.00999450683594,
            "invalidatedAt": "2026-12-22T14:30:00.000Z"
          },
          {
            "symbol": "RIVN",
            "quantScore": 1.719,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 14.07,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 13.3,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 14.807,
              "momentum20d": 21.213,
              "realizedVol10dAnnualized": 80.9,
              "volumeRatio": 0.889,
              "atrPct": 5.155,
              "gapPct": 1.352,
              "relativeStrength5dPct": 10.1,
              "relativeStrength20dPct": 19.204,
              "avgDollarVolume10d": 513650040,
              "maxSelectedCorrelation": 0.162
            },
            "outcomes": {
              "h1": 0.111,
              "h4": -1.371,
              "d1": -4.261,
              "d3": -9.716
            },
            "selectionPrice": 13.6850004196167,
            "invalidatedAt": "2026-12-22T18:30:00.000Z"
          },
          {
            "symbol": "PLTR",
            "quantScore": 1.707,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 212.04,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 205.08,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 18.574,
              "momentum20d": 35.711,
              "realizedVol10dAnnualized": 48.18,
              "volumeRatio": 0.634,
              "atrPct": 3.843,
              "gapPct": 1.057,
              "relativeStrength5dPct": 13.868,
              "relativeStrength20dPct": 33.701,
              "avgDollarVolume10d": 4048588425,
              "maxSelectedCorrelation": 0.719
            },
            "outcomes": {
              "h1": -0.872,
              "h4": -1.281,
              "d1": -2.026,
              "d3": -1.073
            },
            "selectionPrice": 208.52000427246094,
            "invalidatedAt": "2026-12-22T14:30:00.000Z",
            "triggeredAt": "2026-12-30T14:30:00.000Z"
          },
          {
            "symbol": "PANW",
            "quantScore": 1.669,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 499.8,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 484.52,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 14.421,
              "momentum20d": 36.057,
              "realizedVol10dAnnualized": 44.78,
              "volumeRatio": 0.519,
              "atrPct": 5.583,
              "gapPct": 2.164,
              "relativeStrength5dPct": 9.715,
              "relativeStrength20dPct": 34.048,
              "avgDollarVolume10d": 3851246720,
              "maxSelectedCorrelation": 0.753
            },
            "outcomes": {
              "h1": -0.739,
              "h4": -0.833,
              "d1": -1.099,
              "d3": 0.603
            },
            "selectionPrice": 492.2200012207031,
            "invalidatedAt": "2026-12-22T14:30:00.000Z",
            "triggeredAt": "2026-12-23T15:30:00.000Z"
          },
          {
            "symbol": "DELL",
            "quantScore": 1.54,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 361.22,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 340.85,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 17.557,
              "momentum20d": 12.318,
              "realizedVol10dAnnualized": 83.75,
              "volumeRatio": 0.389,
              "atrPct": 6.678,
              "gapPct": 1.107,
              "relativeStrength5dPct": 12.851,
              "relativeStrength20dPct": 10.308,
              "avgDollarVolume10d": 2637804699,
              "maxSelectedCorrelation": 0.758
            },
            "outcomes": {
              "h1": 0.743,
              "h4": -3.121,
              "d1": -2.097,
              "d3": 1.321
            },
            "selectionPrice": 350.989990234375,
            "invalidatedAt": "2026-12-22T14:30:00.000Z",
            "triggeredAt": "2026-12-24T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-22T15:39:01.445Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "ARM",
            "quantScore": 2.075,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 192.44,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 180.84,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 19.305,
              "momentum20d": 22.628,
              "realizedVol10dAnnualized": 89.69,
              "volumeRatio": 0.209,
              "atrPct": 6.724,
              "gapPct": -5.464,
              "relativeStrength5dPct": 13.601,
              "relativeStrength20dPct": 17.115,
              "avgDollarVolume10d": 1070040488,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 1.035,
              "h4": 0.891,
              "d1": -0.627,
              "d3": -0.509
            },
            "selectionPrice": 186.72500610351562,
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          },
          {
            "symbol": "RIVN",
            "quantScore": 1.786,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 14.05,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 13.24,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 17.528,
              "momentum20d": 32.091,
              "realizedVol10dAnnualized": 85.38,
              "volumeRatio": 0.181,
              "atrPct": 5.214,
              "gapPct": -1.371,
              "relativeStrength5dPct": 11.825,
              "relativeStrength20dPct": 26.578,
              "avgDollarVolume10d": 504043397,
              "maxSelectedCorrelation": 0.055
            },
            "outcomes": {
              "h1": -0.856,
              "h4": -2.344,
              "d1": -2.419,
              "d3": -7.032
            },
            "selectionPrice": 13.635000228881836,
            "invalidatedAt": "2026-12-22T18:30:00.000Z"
          },
          {
            "symbol": "DELL",
            "quantScore": 1.691,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 349.99,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 329.65,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 13.919,
              "momentum20d": 22.229,
              "realizedVol10dAnnualized": 86.37,
              "volumeRatio": 0.263,
              "atrPct": 6.879,
              "gapPct": -3.635,
              "relativeStrength5dPct": 8.216,
              "relativeStrength20dPct": 16.716,
              "avgDollarVolume10d": 2453308183,
              "maxSelectedCorrelation": 0.768
            },
            "outcomes": {
              "h1": 1.24,
              "h4": 2.295,
              "d1": 3.47,
              "d3": 4.914
            },
            "selectionPrice": 339.8299865722656,
            "triggeredAt": "2026-12-23T14:30:00.000Z"
          },
          {
            "symbol": "HOOD",
            "quantScore": 1.462,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 76.69,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 72.37,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 16.581,
              "momentum20d": 19.881,
              "realizedVol10dAnnualized": 83.65,
              "volumeRatio": 0.146,
              "atrPct": 5.171,
              "gapPct": -1.219,
              "relativeStrength5dPct": 10.878,
              "relativeStrength20dPct": 14.368,
              "avgDollarVolume10d": 1310556270,
              "maxSelectedCorrelation": 0.747
            },
            "outcomes": {
              "h1": 0.57,
              "h4": 2.282,
              "d1": 2.363,
              "d3": 1.928
            },
            "selectionPrice": 74.52999877929688,
            "triggeredAt": "2026-12-24T14:30:00.000Z",
            "invalidatedAt": "2026-12-29T17:30:00.000Z"
          },
          {
            "symbol": "PANW",
            "quantScore": 1.391,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 498.56,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 483.99,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.745,
              "momentum20d": 43.095,
              "realizedVol10dAnnualized": 42.78,
              "volumeRatio": 0.197,
              "atrPct": 5.463,
              "gapPct": -0.638,
              "relativeStrength5dPct": 6.042,
              "relativeStrength20dPct": 37.582,
              "avgDollarVolume10d": 3586631058,
              "maxSelectedCorrelation": 0.533
            },
            "outcomes": {
              "h1": 0.692,
              "h4": 0.274,
              "d1": 1.094,
              "d3": 1.65
            },
            "selectionPrice": 491.30499267578125,
            "triggeredAt": "2026-12-23T15:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-23T15:12:08.366Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "SMCI",
            "quantScore": 2.278,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 27.47,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 25.94,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 26.624,
              "momentum20d": 23.349,
              "realizedVol10dAnnualized": 82.19,
              "volumeRatio": 0.141,
              "atrPct": 6.078,
              "gapPct": -2.231,
              "relativeStrength5dPct": 20.514,
              "relativeStrength20dPct": 17.43,
              "avgDollarVolume10d": 791529059,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.056,
              "h4": 2.236,
              "d1": 4.979,
              "d3": 1.578
            },
            "selectionPrice": 26.71500015258789,
            "triggeredAt": "2026-12-23T20:30:00.000Z",
            "invalidatedAt": "2026-12-30T16:30:00.000Z"
          },
          {
            "symbol": "RIVN",
            "quantScore": 1.462,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 13.54,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 12.71,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 13.049,
              "momentum20d": 27.057,
              "realizedVol10dAnnualized": 90.55,
              "volumeRatio": 0.118,
              "atrPct": 5.687,
              "gapPct": -5.267,
              "relativeStrength5dPct": 6.939,
              "relativeStrength20dPct": 21.138,
              "avgDollarVolume10d": 481944757,
              "maxSelectedCorrelation": 0.268
            },
            "outcomes": {
              "h1": -0.152,
              "h4": 0.123,
              "d1": 0.571,
              "d3": -4.872
            },
            "selectionPrice": 13.125,
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          },
          {
            "symbol": "PANW",
            "quantScore": 1.38,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 504.59,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 489.92,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 13.105,
              "momentum20d": 44.837,
              "realizedVol10dAnnualized": 42.56,
              "volumeRatio": 0.082,
              "atrPct": 5.338,
              "gapPct": 0.193,
              "relativeStrength5dPct": 6.995,
              "relativeStrength20dPct": 38.918,
              "avgDollarVolume10d": 3583965000,
              "maxSelectedCorrelation": 0.455
            },
            "outcomes": {
              "h1": -0.608,
              "h4": -0.769,
              "d1": 0.384,
              "d3": -0.061
            },
            "selectionPrice": 496.1099853515625,
            "triggeredAt": "2026-12-24T14:30:00.000Z"
          },
          {
            "symbol": "MRVL",
            "quantScore": 1.362,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 165.53,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 156.09,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.812,
              "momentum20d": 31.511,
              "realizedVol10dAnnualized": 84.7,
              "volumeRatio": 0.11,
              "atrPct": 6.771,
              "gapPct": -9.657,
              "relativeStrength5dPct": 1.702,
              "relativeStrength20dPct": 25.592,
              "avgDollarVolume10d": 3408777356,
              "maxSelectedCorrelation": 0.749
            },
            "outcomes": {
              "h1": 0.272,
              "h4": 1.457,
              "d1": 1.563,
              "d3": -0.275
            },
            "selectionPrice": 160.85499572753906,
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          },
          {
            "symbol": "AVGO",
            "quantScore": 1.167,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 403.59,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 389.89,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 13.371,
              "momentum20d": 30.331,
              "realizedVol10dAnnualized": 49.83,
              "volumeRatio": 0.089,
              "atrPct": 4.593,
              "gapPct": -3.764,
              "relativeStrength5dPct": 7.261,
              "relativeStrength20dPct": 24.412,
              "avgDollarVolume10d": 17370551370,
              "maxSelectedCorrelation": 0.629
            },
            "outcomes": {
              "h1": 0.267,
              "h4": 0.951,
              "d1": 1.161,
              "d3": 0.748
            },
            "selectionPrice": 396.5,
            "triggeredAt": "2026-12-28T20:30:00.000Z",
            "invalidatedAt": "2026-12-31T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-24T14:40:23.775Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "SHOP",
            "quantScore": 1.656,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 185.87,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 179.6,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 9.663,
              "momentum20d": 38.109,
              "realizedVol10dAnnualized": 49.52,
              "volumeRatio": 0.057,
              "atrPct": 4.923,
              "gapPct": 0.431,
              "relativeStrength5dPct": 6.971,
              "relativeStrength20dPct": 35.365,
              "avgDollarVolume10d": 4735617759,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.583,
              "h4": -4.741,
              "d1": -4.741,
              "d3": -4.741
            },
            "selectionPrice": 183.01499938964844,
            "invalidatedAt": "2026-12-24T18:00:00.000Z"
          },
          {
            "symbol": "RIVN",
            "quantScore": 1.573,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 13.53,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 12.84,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.548,
              "momentum20d": 16.167,
              "realizedVol10dAnnualized": 74.99,
              "volumeRatio": 0.034,
              "atrPct": 5.264,
              "gapPct": 0.382,
              "relativeStrength5dPct": 8.855,
              "relativeStrength20dPct": 13.423,
              "avgDollarVolume10d": 415636330,
              "maxSelectedCorrelation": 0.524
            },
            "outcomes": {
              "h1": -0.416,
              "h4": -5.413,
              "d1": -5.413,
              "d3": -5.413
            },
            "selectionPrice": 13.199000358581543,
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          },
          {
            "symbol": "SMCI",
            "quantScore": 1.459,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 28.34,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 26.98,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.726,
              "momentum20d": 22.281,
              "realizedVol10dAnnualized": 71.29,
              "volumeRatio": 0.056,
              "atrPct": 5.511,
              "gapPct": -0.474,
              "relativeStrength5dPct": 6.034,
              "relativeStrength20dPct": 19.537,
              "avgDollarVolume10d": 735057125,
              "maxSelectedCorrelation": 0.648
            },
            "outcomes": {
              "h1": -0.34,
              "h4": -3.24,
              "d1": -3.24,
              "d3": -3.24
            },
            "selectionPrice": 27.670000076293945,
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          },
          {
            "symbol": "PANW",
            "quantScore": 1.342,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 506.65,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 496.51,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.638,
              "momentum20d": 42.095,
              "realizedVol10dAnnualized": 29.18,
              "volumeRatio": 0.043,
              "atrPct": 4.366,
              "gapPct": 0.314,
              "relativeStrength5dPct": 4.945,
              "relativeStrength20dPct": 39.351,
              "avgDollarVolume10d": 3367665325,
              "maxSelectedCorrelation": 0.574
            },
            "outcomes": {
              "h1": -0.272,
              "h4": -0.443,
              "d1": -0.443,
              "d3": -0.443
            },
            "selectionPrice": 501.4150085449219,
            "triggeredAt": "2026-12-24T15:30:00.000Z",
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          },
          {
            "symbol": "HOOD",
            "quantScore": 1.246,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 77.75,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 74.25,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.929,
              "momentum20d": 15.765,
              "realizedVol10dAnnualized": 66.45,
              "volumeRatio": 0.192,
              "atrPct": 4.694,
              "gapPct": 4.488,
              "relativeStrength5dPct": 2.236,
              "relativeStrength20dPct": 13.021,
              "avgDollarVolume10d": 1205136621,
              "maxSelectedCorrelation": 0.721
            },
            "outcomes": {
              "h1": 0.124,
              "h4": -1.806,
              "d1": -1.806,
              "d3": -1.806
            },
            "selectionPrice": 76.11979675292969,
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-25T14:28:14.471Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "MSTR",
            "quantScore": 1.821,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 67.81,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 63.99,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 12.075,
              "momentum20d": -15.023,
              "realizedVol10dAnnualized": 83.58,
              "volumeRatio": 0.968,
              "atrPct": 6.84,
              "gapPct": 3.99,
              "relativeStrength5dPct": 9.142,
              "relativeStrength20dPct": -18.007,
              "avgDollarVolume10d": 2230023761,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 0
            },
            "selectionPrice": 64.69999694824219,
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          },
          {
            "symbol": "RIVN",
            "quantScore": 1.546,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 13.49,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 12.81,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.252,
              "momentum20d": 15.859,
              "realizedVol10dAnnualized": 75.1,
              "volumeRatio": 0.512,
              "atrPct": 5.315,
              "gapPct": 0.535,
              "relativeStrength5dPct": 8.319,
              "relativeStrength20dPct": 12.875,
              "avgDollarVolume10d": 436173126,
              "maxSelectedCorrelation": 0.342
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 0
            },
            "selectionPrice": 13.109999656677246,
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          },
          {
            "symbol": "HOOD",
            "quantScore": 1.513,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 78.4,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 74.88,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.813,
              "momentum20d": 16.74,
              "realizedVol10dAnnualized": 66.35,
              "volumeRatio": 0.897,
              "atrPct": 4.685,
              "gapPct": 4.488,
              "relativeStrength5dPct": 2.88,
              "relativeStrength20dPct": 13.756,
              "avgDollarVolume10d": 1309388258,
              "maxSelectedCorrelation": 0.682
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 0
            },
            "selectionPrice": 76.33999633789062,
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          },
          {
            "symbol": "SMCI",
            "quantScore": 1.506,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 28.36,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 27,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.805,
              "momentum20d": 22.37,
              "realizedVol10dAnnualized": 71.26,
              "volumeRatio": 0.491,
              "atrPct": 5.667,
              "gapPct": -0.365,
              "relativeStrength5dPct": 5.872,
              "relativeStrength20dPct": 19.385,
              "avgDollarVolume10d": 772007388,
              "maxSelectedCorrelation": 0.717
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 0
            },
            "selectionPrice": 27.459999084472656,
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          },
          {
            "symbol": "SHOP",
            "quantScore": 1.318,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 183.11,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 176.87,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.018,
              "momentum20d": 36.037,
              "realizedVol10dAnnualized": 49.99,
              "volumeRatio": 0.27,
              "atrPct": 5.06,
              "gapPct": 0.431,
              "relativeStrength5dPct": 5.085,
              "relativeStrength20dPct": 33.052,
              "avgDollarVolume10d": 4748814907,
              "maxSelectedCorrelation": 0.629
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 0
            },
            "selectionPrice": 179.08779907226562,
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-26T16:55:49.126Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "MSTR",
            "quantScore": 1.817,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 67.81,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 63.99,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 12.075,
              "momentum20d": -15.023,
              "realizedVol10dAnnualized": 83.58,
              "volumeRatio": 0.968,
              "atrPct": 6.84,
              "gapPct": 3.99,
              "relativeStrength5dPct": 9.142,
              "relativeStrength20dPct": -18.007,
              "avgDollarVolume10d": 2230023761,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -3.097
            },
            "selectionPrice": 64.69999694824219,
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          },
          {
            "symbol": "RIVN",
            "quantScore": 1.536,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 13.49,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 12.81,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.252,
              "momentum20d": 15.859,
              "realizedVol10dAnnualized": 75.1,
              "volumeRatio": 0.512,
              "atrPct": 5.315,
              "gapPct": 0.535,
              "relativeStrength5dPct": 8.319,
              "relativeStrength20dPct": 12.875,
              "avgDollarVolume10d": 436173126,
              "maxSelectedCorrelation": 0.342
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 2.321
            },
            "selectionPrice": 13.109999656677246,
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          },
          {
            "symbol": "HOOD",
            "quantScore": 1.507,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 78.4,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 74.88,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.813,
              "momentum20d": 16.74,
              "realizedVol10dAnnualized": 66.35,
              "volumeRatio": 0.897,
              "atrPct": 4.685,
              "gapPct": 4.488,
              "relativeStrength5dPct": 2.88,
              "relativeStrength20dPct": 13.756,
              "avgDollarVolume10d": 1309388258,
              "maxSelectedCorrelation": 0.682
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -4.097
            },
            "selectionPrice": 76.33999633789062,
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          },
          {
            "symbol": "SMCI",
            "quantScore": 1.496,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 28.36,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 27,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.805,
              "momentum20d": 22.37,
              "realizedVol10dAnnualized": 71.26,
              "volumeRatio": 0.491,
              "atrPct": 5.667,
              "gapPct": -0.365,
              "relativeStrength5dPct": 5.872,
              "relativeStrength20dPct": 19.385,
              "avgDollarVolume10d": 772007388,
              "maxSelectedCorrelation": 0.717
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -1.942
            },
            "selectionPrice": 27.459999084472656,
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          },
          {
            "symbol": "SHOP",
            "quantScore": 1.306,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 183.11,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 176.87,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.018,
              "momentum20d": 36.037,
              "realizedVol10dAnnualized": 49.99,
              "volumeRatio": 0.27,
              "atrPct": 5.06,
              "gapPct": 0.431,
              "relativeStrength5dPct": 5.085,
              "relativeStrength20dPct": 33.052,
              "avgDollarVolume10d": 4748814907,
              "maxSelectedCorrelation": 0.629
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 1.249
            },
            "selectionPrice": 179.08779907226562,
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-27T12:05:53.833Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "MSTR",
            "quantScore": 1.828,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 67.81,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 63.99,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 12.075,
              "momentum20d": -15.023,
              "realizedVol10dAnnualized": 83.58,
              "volumeRatio": 0.968,
              "atrPct": 6.84,
              "gapPct": 3.99,
              "relativeStrength5dPct": 9.142,
              "relativeStrength20dPct": -18.007,
              "avgDollarVolume10d": 2230023761,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -1.181
            },
            "selectionPrice": 64.69999694824219,
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          },
          {
            "symbol": "RIVN",
            "quantScore": 1.554,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 13.49,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 12.81,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 11.252,
              "momentum20d": 15.859,
              "realizedVol10dAnnualized": 75.1,
              "volumeRatio": 0.512,
              "atrPct": 5.315,
              "gapPct": 0.535,
              "relativeStrength5dPct": 8.319,
              "relativeStrength20dPct": 12.875,
              "avgDollarVolume10d": 436173126,
              "maxSelectedCorrelation": 0.342
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 1.921
            },
            "selectionPrice": 13.109999656677246,
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          },
          {
            "symbol": "HOOD",
            "quantScore": 1.518,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 78.4,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 74.88,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 5.813,
              "momentum20d": 16.74,
              "realizedVol10dAnnualized": 66.35,
              "volumeRatio": 0.897,
              "atrPct": 4.685,
              "gapPct": 4.488,
              "relativeStrength5dPct": 2.88,
              "relativeStrength20dPct": 13.756,
              "avgDollarVolume10d": 1309388258,
              "maxSelectedCorrelation": 0.682
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -4.903
            },
            "selectionPrice": 76.33999633789062,
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          },
          {
            "symbol": "SMCI",
            "quantScore": 1.513,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 28.36,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 27,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.805,
              "momentum20d": 22.37,
              "realizedVol10dAnnualized": 71.26,
              "volumeRatio": 0.491,
              "atrPct": 5.667,
              "gapPct": -0.365,
              "relativeStrength5dPct": 5.872,
              "relativeStrength20dPct": 19.385,
              "avgDollarVolume10d": 772007388,
              "maxSelectedCorrelation": 0.717
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": -2.238
            },
            "selectionPrice": 27.459999084472656,
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          },
          {
            "symbol": "SHOP",
            "quantScore": 1.326,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 183.11,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 176.87,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 8.018,
              "momentum20d": 36.037,
              "realizedVol10dAnnualized": 49.99,
              "volumeRatio": 0.27,
              "atrPct": 5.06,
              "gapPct": 0.431,
              "relativeStrength5dPct": 5.085,
              "relativeStrength20dPct": 33.052,
              "avgDollarVolume10d": 4748814907,
              "maxSelectedCorrelation": 0.629
            },
            "outcomes": {
              "h1": 0,
              "h4": 0,
              "d1": 0,
              "d3": 3.673
            },
            "selectionPrice": 179.08779907226562,
            "invalidatedAt": "2026-12-28T14:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-28T20:21:55.102Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "MSTR",
            "quantScore": 1.208,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 65.6,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 62.16,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.997,
              "momentum20d": -20.11,
              "realizedVol10dAnnualized": 77.9,
              "volumeRatio": 0.575,
              "atrPct": 7.044,
              "gapPct": -4.283,
              "relativeStrength5dPct": 6.422,
              "relativeStrength20dPct": -23.199,
              "avgDollarVolume10d": 2099166605,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -1.187,
              "h4": -1.187,
              "d1": -1.603,
              "d3": 0.605
            },
            "selectionPrice": 63.85499954223633,
            "triggeredAt": "2026-12-29T14:30:00.000Z",
            "invalidatedAt": "2026-12-29T15:30:00.000Z"
          },
          {
            "symbol": "SHOP",
            "quantScore": 1.11,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 175.35,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 171.2,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.565,
              "momentum20d": 29.891,
              "realizedVol10dAnnualized": 34.53,
              "volumeRatio": 0.281,
              "atrPct": 5.009,
              "gapPct": -0.767,
              "relativeStrength5dPct": 2.991,
              "relativeStrength20dPct": 26.802,
              "avgDollarVolume10d": 3135105704,
              "maxSelectedCorrelation": 0.108
            },
            "outcomes": {
              "h1": 1.274,
              "h4": 1.274,
              "d1": 1.274,
              "d3": -1.691
            },
            "selectionPrice": 173.24000549316406,
            "triggeredAt": "2026-12-29T14:30:00.000Z",
            "invalidatedAt": "2026-12-31T14:30:00.000Z"
          },
          {
            "symbol": "SMCI",
            "quantScore": 1.09,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 27.34,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 26.02,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 2.379,
              "momentum20d": 14.457,
              "realizedVol10dAnnualized": 71.42,
              "volumeRatio": 0.577,
              "atrPct": 5.731,
              "gapPct": -4.436,
              "relativeStrength5dPct": 0.805,
              "relativeStrength20dPct": 11.368,
              "avgDollarVolume10d": 691869479,
              "maxSelectedCorrelation": 0.199
            },
            "outcomes": {
              "h1": 0.056,
              "h4": 0.056,
              "d1": -1.44,
              "d3": -4.096
            },
            "selectionPrice": 26.665000915527344,
            "invalidatedAt": "2026-12-30T16:30:00.000Z"
          },
          {
            "symbol": "PANW",
            "quantScore": 0.997,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 505.17,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 494.91,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 2.583,
              "momentum20d": 40.405,
              "realizedVol10dAnnualized": 29.62,
              "volumeRatio": 0.318,
              "atrPct": 4.147,
              "gapPct": -0.179,
              "relativeStrength5dPct": 1.009,
              "relativeStrength20dPct": 37.316,
              "avgDollarVolume10d": 3189318430,
              "maxSelectedCorrelation": 0.591
            },
            "outcomes": {
              "h1": 1.293,
              "h4": 1.293,
              "d1": 1.528,
              "d3": 2.775
            },
            "selectionPrice": 500.0150146484375,
            "triggeredAt": "2026-12-29T14:30:00.000Z"
          },
          {
            "symbol": "HOOD",
            "quantScore": 0.762,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 75.89,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 72.47,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 1.422,
              "momentum20d": 12.77,
              "realizedVol10dAnnualized": 66.69,
              "volumeRatio": 0.562,
              "atrPct": 4.803,
              "gapPct": -3.223,
              "relativeStrength5dPct": -0.152,
              "relativeStrength20dPct": 9.681,
              "avgDollarVolume10d": 1204770485,
              "maxSelectedCorrelation": 0.72
            },
            "outcomes": {
              "h1": -0.515,
              "h4": -0.515,
              "d1": -2.417,
              "d3": -5.255
            },
            "selectionPrice": 74.18000030517578,
            "invalidatedAt": "2026-12-29T17:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-29T18:28:26.187Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "PANW",
            "quantScore": 1.453,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 511.79,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 503.67,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 2.934,
              "momentum20d": 38.437,
              "realizedVol10dAnnualized": 23.05,
              "volumeRatio": 0.636,
              "atrPct": 3.918,
              "gapPct": 0.567,
              "relativeStrength5dPct": 2.372,
              "relativeStrength20dPct": 37.438,
              "avgDollarVolume10d": 3152016036,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0.749,
              "h4": 5.829,
              "d1": 3.456
            },
            "selectionPrice": 507.989990234375,
            "triggeredAt": "2026-12-30T14:30:00.000Z"
          },
          {
            "symbol": "MSTR",
            "quantScore": 1.138,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 63.66,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 60.26,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.867,
              "momentum20d": -24.086,
              "realizedVol10dAnnualized": 79.11,
              "volumeRatio": 0.465,
              "atrPct": 7.116,
              "gapPct": -0.503,
              "relativeStrength5dPct": 6.305,
              "relativeStrength20dPct": -25.084,
              "avgDollarVolume10d": 2024414647,
              "maxSelectedCorrelation": 0.177
            },
            "outcomes": {
              "h1": 0.56,
              "h4": 2.616,
              "d1": 0.618
            },
            "selectionPrice": 61.93000030517578,
            "triggeredAt": "2026-12-30T14:30:00.000Z"
          },
          {
            "symbol": "CSCO",
            "quantScore": 1.024,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 136.31,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 133.6,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 2.627,
              "momentum20d": 39.072,
              "realizedVol10dAnnualized": 28.89,
              "volumeRatio": 0.237,
              "atrPct": 3.241,
              "gapPct": -0.234,
              "relativeStrength5dPct": 2.065,
              "relativeStrength20dPct": 38.073,
              "avgDollarVolume10d": 4507944531,
              "maxSelectedCorrelation": 0.724
            },
            "outcomes": {
              "h1": 0.491,
              "h4": 4.005,
              "d1": 1.872
            },
            "selectionPrice": 134.9499969482422,
            "triggeredAt": "2026-12-30T14:30:00.000Z",
            "invalidatedAt": "2026-12-31T17:30:00.000Z"
          },
          {
            "symbol": "DELL",
            "quantScore": 0.914,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 365.23,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 350.72,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 0.646,
              "momentum20d": 12.941,
              "realizedVol10dAnnualized": 58.48,
              "volumeRatio": 0.475,
              "atrPct": 5.558,
              "gapPct": 0.176,
              "relativeStrength5dPct": 0.084,
              "relativeStrength20dPct": 11.943,
              "avgDollarVolume10d": 1910920626,
              "maxSelectedCorrelation": 0.572
            },
            "outcomes": {
              "h1": 0.235,
              "h4": 2.255,
              "d1": -0.855
            },
            "selectionPrice": 358.0799865722656,
            "triggeredAt": "2026-12-30T14:30:00.000Z"
          },
          {
            "symbol": "AVGO",
            "quantScore": 0.858,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 406.14,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 394.15,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 0.089,
              "momentum20d": 28.112,
              "realizedVol10dAnnualized": 43.24,
              "volumeRatio": 0.343,
              "atrPct": 4.184,
              "gapPct": -1.057,
              "relativeStrength5dPct": -0.473,
              "relativeStrength20dPct": 27.114,
              "avgDollarVolume10d": 12768539688,
              "maxSelectedCorrelation": 0.743
            },
            "outcomes": {
              "h1": 0.161,
              "h4": 0.162,
              "d1": -1.805
            },
            "selectionPrice": 400,
            "invalidatedAt": "2026-12-30T17:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-30T12:17:26.060Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "PANW",
            "quantScore": 1.384,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 511.77,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 503.65,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 2.929,
              "momentum20d": 38.431,
              "realizedVol10dAnnualized": 23.05,
              "volumeRatio": 1.098,
              "atrPct": 3.92,
              "gapPct": 0.568,
              "relativeStrength5dPct": 2.275,
              "relativeStrength20dPct": 37.34,
              "avgDollarVolume10d": 3264737712,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": 0,
              "h4": -0.468,
              "d1": -2.433
            },
            "selectionPrice": 507.7099914550781,
            "triggeredAt": "2026-12-30T14:30:00.000Z"
          },
          {
            "symbol": "MSTR",
            "quantScore": 1.131,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 64.31,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 60.91,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.986,
              "momentum20d": -23.291,
              "realizedVol10dAnnualized": 78.23,
              "volumeRatio": 0.779,
              "atrPct": 7.096,
              "gapPct": -0.456,
              "relativeStrength5dPct": 7.331,
              "relativeStrength20dPct": -24.382,
              "avgDollarVolume10d": 2109686545,
              "maxSelectedCorrelation": 0.181
            },
            "outcomes": {
              "h1": 0,
              "h4": -0.942,
              "d1": 5.09
            },
            "selectionPrice": 62.61000061035156,
            "triggeredAt": "2026-12-30T14:30:00.000Z"
          },
          {
            "symbol": "CSCO",
            "quantScore": 1.081,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 136.3,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 133.6,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 2.624,
              "momentum20d": 39.066,
              "realizedVol10dAnnualized": 28.89,
              "volumeRatio": 0.759,
              "atrPct": 3.242,
              "gapPct": -0.257,
              "relativeStrength5dPct": 1.969,
              "relativeStrength20dPct": 37.975,
              "avgDollarVolume10d": 4702867046,
              "maxSelectedCorrelation": 0.724
            },
            "outcomes": {
              "h1": 0,
              "h4": -0.662,
              "d1": -3.189
            },
            "selectionPrice": 134.9499969482422,
            "triggeredAt": "2026-12-30T14:30:00.000Z",
            "invalidatedAt": "2026-12-31T17:30:00.000Z"
          },
          {
            "symbol": "DELL",
            "quantScore": 0.791,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 364.44,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 349.92,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 0.422,
              "momentum20d": 12.689,
              "realizedVol10dAnnualized": 58.66,
              "volumeRatio": 0.797,
              "atrPct": 5.578,
              "gapPct": 0.176,
              "relativeStrength5dPct": -0.233,
              "relativeStrength20dPct": 11.598,
              "avgDollarVolume10d": 1954535353,
              "maxSelectedCorrelation": 0.567
            },
            "outcomes": {
              "h1": 0,
              "h4": -1.588,
              "d1": -1.347
            },
            "selectionPrice": 357.17999267578125,
            "triggeredAt": "2026-12-30T14:30:00.000Z"
          },
          {
            "symbol": "SHOP",
            "quantScore": 0.771,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 179.19,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 175.37,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 2.09,
              "momentum20d": 25.039,
              "realizedVol10dAnnualized": 31.13,
              "volumeRatio": 0.379,
              "atrPct": 4.834,
              "gapPct": -0.354,
              "relativeStrength5dPct": 1.436,
              "relativeStrength20dPct": 23.947,
              "avgDollarVolume10d": 3027516907,
              "maxSelectedCorrelation": 0.295
            },
            "outcomes": {
              "h1": 0,
              "h4": -1.531,
              "d1": -5.304
            },
            "selectionPrice": 177.27999877929688,
            "triggeredAt": "2026-12-30T14:30:00.000Z",
            "invalidatedAt": "2026-12-30T18:30:00.000Z"
          }
        ]
      },
      {
        "selectedAt": "2026-12-31T15:45:01.974Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "MSTR",
            "quantScore": 1.765,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 67.7,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 64.54,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 7.67,
              "momentum20d": -22.567,
              "realizedVol10dAnnualized": 68.99,
              "volumeRatio": 0.58,
              "atrPct": 6.248,
              "gapPct": 6.123,
              "relativeStrength5dPct": 9.165,
              "relativeStrength20dPct": -20.458,
              "avgDollarVolume10d": 2012205989,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {
              "h1": -0.889,
              "h4": -0.117
            },
            "selectionPrice": 66.05560302734375,
            "invalidatedAt": "2026-12-31T16:30:00.000Z"
          },
          {
            "symbol": "PANW",
            "quantScore": 1.648,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 519.73,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 510.37,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 3.715,
              "momentum20d": 29.55,
              "realizedVol10dAnnualized": 26.25,
              "volumeRatio": 0.359,
              "atrPct": 3.877,
              "gapPct": 0.817,
              "relativeStrength5dPct": 5.21,
              "relativeStrength20dPct": 31.659,
              "avgDollarVolume10d": 3119913704,
              "maxSelectedCorrelation": 0.145
            },
            "outcomes": {
              "h1": -0.017,
              "h4": 0.62
            },
            "selectionPrice": 514.9000244140625,
            "invalidatedAt": "2026-12-31T16:30:00.000Z"
          },
          {
            "symbol": "SNOW",
            "quantScore": 1.27,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 313.89,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 308.91,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.298,
              "momentum20d": 3.897,
              "realizedVol10dAnnualized": 18.33,
              "volumeRatio": 0.466,
              "atrPct": 3.479,
              "gapPct": 0.622,
              "relativeStrength5dPct": 7.793,
              "relativeStrength20dPct": 6.006,
              "avgDollarVolume10d": 946382043,
              "maxSelectedCorrelation": 0.517
            },
            "outcomes": {
              "h1": 0.207,
              "h4": 1.305
            },
            "selectionPrice": 311.4800109863281,
            "triggeredAt": "2026-12-31T20:30:00.000Z",
            "invalidatedAt": "2026-12-31T16:30:00.000Z"
          },
          {
            "symbol": "ETH",
            "quantScore": 1.248,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 1637.16,
              "timeframeMinutes": 60,
              "requiredCloses": 2,
              "requireParticipation": false
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 1600.94,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 2.594,
              "momentum20d": 11.808,
              "realizedVol10dAnnualized": 32.29,
              "volumeRatio": 1.12,
              "atrPct": 2.133,
              "gapPct": 0,
              "relativeStrength5dPct": 4.089,
              "relativeStrength20dPct": 13.918,
              "avgDollarVolume10d": 188085021,
              "maxSelectedCorrelation": 0.419
            },
            "outcomes": {
              "h1": -0.329,
              "h4": -0.071,
              "d1": 1.764
            },
            "selectionPrice": 1617.49,
            "invalidatedAt": "2026-12-31T16:00:00.000Z"
          },
          {
            "symbol": "SLV",
            "quantScore": 1.143,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 38.95,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 37.94,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 1.545,
              "momentum20d": -1.474,
              "realizedVol10dAnnualized": 38.02,
              "volumeRatio": 0.939,
              "atrPct": 3.142,
              "gapPct": 6.37,
              "relativeStrength5dPct": 3.04,
              "relativeStrength20dPct": 0.636,
              "avgDollarVolume10d": 584073136,
              "maxSelectedCorrelation": 0.657
            },
            "outcomes": {
              "h1": 0.144,
              "h4": -0.419
            },
            "selectionPrice": 38.415000915527344
          }
        ]
      },
      {
        "selectedAt": "2027-01-01T17:44:55.123Z",
        "method": "v2: momentum + relative strength vs SPY + ATR + realized volatility + volume expansion + gap; minimum $50m 10d dollar-volume for equities; abs 10d correlation <= 0.80",
        "setups": [
          {
            "symbol": "PANW",
            "quantScore": 1.54,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 518.93,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 509.41,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 3.538,
              "momentum20d": 29.328,
              "realizedVol10dAnnualized": 26.71,
              "volumeRatio": 1.189,
              "atrPct": 3.982,
              "gapPct": 0.656,
              "relativeStrength5dPct": 5.04,
              "relativeStrength20dPct": 31.444,
              "avgDollarVolume10d": 3320941652,
              "maxSelectedCorrelation": 0
            },
            "outcomes": {},
            "selectionPrice": 514.1699829101562
          },
          {
            "symbol": "SNOW",
            "quantScore": 1.33,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 315.3,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 310.3,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 6.776,
              "momentum20d": 4.364,
              "realizedVol10dAnnualized": 18.72,
              "volumeRatio": 1.771,
              "atrPct": 3.472,
              "gapPct": 0.622,
              "relativeStrength5dPct": 8.278,
              "relativeStrength20dPct": 6.48,
              "avgDollarVolume10d": 1043144167,
              "maxSelectedCorrelation": 0.427
            },
            "outcomes": {},
            "selectionPrice": 312.79998779296875
          },
          {
            "symbol": "MSTR",
            "quantScore": 1.199,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 65.57,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 62.63,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 4.38,
              "momentum20d": -24.933,
              "realizedVol10dAnnualized": 66.26,
              "volumeRatio": 1.475,
              "atrPct": 6.445,
              "gapPct": 6.168,
              "relativeStrength5dPct": 5.882,
              "relativeStrength20dPct": -22.816,
              "avgDollarVolume10d": 2120909341,
              "maxSelectedCorrelation": 0.067
            },
            "outcomes": {},
            "selectionPrice": 64.0999984741211
          },
          {
            "symbol": "CVX",
            "quantScore": 0.854,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 217.6,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 214.14,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 3.535,
              "momentum20d": 1.058,
              "realizedVol10dAnnualized": 14.78,
              "volumeRatio": 2.692,
              "atrPct": 1.899,
              "gapPct": 0.91,
              "relativeStrength5dPct": 5.037,
              "relativeStrength20dPct": 3.174,
              "avgDollarVolume10d": 1692476888,
              "maxSelectedCorrelation": 0.217
            },
            "outcomes": {},
            "selectionPrice": 215.8699951171875
          },
          {
            "symbol": "SLV",
            "quantScore": 0.704,
            "entryPrice": null,
            "entryRule": {
              "operator": "ABOVE",
              "level": 38.48,
              "timeframeMinutes": 5,
              "requiredCloses": 1,
              "requireParticipation": true
            },
            "invalidationRule": {
              "operator": "BELOW",
              "level": 37.58,
              "timeframeMinutes": 5,
              "requiredCloses": 1
            },
            "metrics": {
              "momentum5d": 0.449,
              "momentum20d": -2.537,
              "realizedVol10dAnnualized": 34.07,
              "volumeRatio": 1.754,
              "atrPct": 3.178,
              "gapPct": 6.37,
              "relativeStrength5dPct": 1.951,
              "relativeStrength20dPct": -0.421,
              "avgDollarVolume10d": 621286583,
              "maxSelectedCorrelation": 0.556
            },
            "outcomes": {},
            "selectionPrice": 38.029998779296875
          }
        ]
      }
    ],
    "lastUpdatedAt": "2027-01-02T10:16:06.995Z"
  },
  "automationHealth": {
    "openai": {
      "status": "BLOCKED_QUOTA",
      "code": "credit_balance_exhausted",
      "role": "QUANT_MACRO",
      "firstBlockedAt": "2026-10-06T18:09:06Z",
      "lastFailedAt": "2026-12-31T15:45:28.515Z",
      "nextProbeAt": "2026-12-31T21:45:28.515Z",
      "failedProbes": 33,
      "observedFailedRuns": 33,
      "initializedFromObservedError": true,
      "sourceRun": "https://github.com/mveskimagi-cpu/ChatGPT_public/actions/runs/37565300085",
      "actionRequired": "Add API credits to the OpenAI project/organization used by OPENAI_API_KEY. No trading decision was made."
    },
    "apiBudget": {
      "schemaVersion": 1,
      "currency": "USD",
      "monthlyLimitUsd": 5,
      "dailyLimitUsd": 0.16,
      "pricingVerifiedAt": "2026-10-07",
      "months": {
        "2026-10": {
          "openingMicroUsd": 5040000,
          "openingSource": "User OpenAI October-to-date screenshot, 2026-10-07. Conservative account-level opening balance; not exact Quant-only attribution.",
          "spentMicroUsd": 0,
          "uncertainMicroUsd": 0,
          "requestCount": 0,
          "inputTokens": 0,
          "outputTokens": 0,
          "cachedTokens": 0,
          "cacheWriteTokens": 0,
          "days": {
            "2026-10-07": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-08": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-09": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-10": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-11": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-12": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-13": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-14": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-15": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-16": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-17": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-18": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-19": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-20": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-21": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-22": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-23": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-24": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-25": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-26": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-27": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-28": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-29": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-30": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-10-31": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            }
          },
          "pending": {},
          "recent": []
        },
        "2026-11": {
          "openingMicroUsd": 0,
          "spentMicroUsd": 0,
          "uncertainMicroUsd": 0,
          "requestCount": 16,
          "inputTokens": 0,
          "outputTokens": 0,
          "cachedTokens": 0,
          "cacheWriteTokens": 0,
          "days": {
            "2026-11-01": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-11-02": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-11-03": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-11-04": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-11-05": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-11-06": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-11-07": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-11-08": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-11-09": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-11-10": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-11-11": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-11-12": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-11-13": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-11-14": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-11-15": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-11-16": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-11-17": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-11-18": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-11-19": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-11-20": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-11-21": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-11-22": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-11-23": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-11-24": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-11-25": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-11-26": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-11-27": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-11-28": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-11-29": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-11-30": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            }
          },
          "pending": {},
          "recent": [
            {
              "id": "699dbe3a-5c05-45c2-ae76-c1ad89825d37",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2631,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1242,
              "day": "2026-11-03",
              "month": "2026-11",
              "at": "2026-11-03T18:02:49.916Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "2a8b59e2-c891-403e-ae6d-9c1a7c995e77",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2309,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1198,
              "day": "2026-11-04",
              "month": "2026-11",
              "at": "2026-11-04T18:23:10.363Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "3851f677-6c53-4bde-9930-3d1ad3ba79e5",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2316,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1199,
              "day": "2026-11-05",
              "month": "2026-11",
              "at": "2026-11-05T20:17:22.692Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "b540d597-1f07-450e-b7f9-98a367892947",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2246,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1189,
              "day": "2026-11-06",
              "month": "2026-11",
              "at": "2026-11-06T15:33:07.303Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "0717db75-1523-47ea-b01c-2cc6b71a2367",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2268,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1192,
              "day": "2026-11-09",
              "month": "2026-11",
              "at": "2026-11-09T20:42:21.170Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "93eb721d-9891-4c17-9c66-43911c60fe4b",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2269,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1192,
              "day": "2026-11-10",
              "month": "2026-11",
              "at": "2026-11-10T18:17:11.134Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "67d6866e-6066-490f-a748-6f7c36adab5a",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2264,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1192,
              "day": "2026-11-11",
              "month": "2026-11",
              "at": "2026-11-11T18:17:07.961Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "aaa05c12-037a-4457-bf22-6dddf566b4d6",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2239,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1188,
              "day": "2026-11-12",
              "month": "2026-11",
              "at": "2026-11-12T16:29:54.814Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "10e43557-691d-4d1b-a295-847cb48a6f21",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2278,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1194,
              "day": "2026-11-13",
              "month": "2026-11",
              "at": "2026-11-13T17:43:01.404Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "fb973bf3-7a2c-4512-be08-4874c959ea7e",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2294,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1196,
              "day": "2026-11-16",
              "month": "2026-11",
              "at": "2026-11-16T21:00:15.053Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "e60e8cca-0714-4d8a-8840-31c02e9b0c35",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2262,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1192,
              "day": "2026-11-17",
              "month": "2026-11",
              "at": "2026-11-17T21:13:43.881Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "b10238de-64cb-4174-86f6-afe7ea9f4795",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2245,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1189,
              "day": "2026-11-18",
              "month": "2026-11",
              "at": "2026-11-18T19:15:36.280Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "3a49094b-9c9e-4b3b-80ff-dc6194f6aa79",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2254,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1190,
              "day": "2026-11-19",
              "month": "2026-11",
              "at": "2026-11-19T18:14:38.823Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "7fe88eb7-4ad5-4221-bbbc-7c4bc7f225f0",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2309,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1198,
              "day": "2026-11-20",
              "month": "2026-11",
              "at": "2026-11-20T16:24:39.750Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "ab7721cf-be25-4b81-8ab0-fc992acecfc2",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2310,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1198,
              "day": "2026-11-23",
              "month": "2026-11",
              "at": "2026-11-23T18:00:26.224Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "aa88684d-8a9b-45b3-a69c-7247d1ef400c",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2318,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1199,
              "day": "2026-11-25",
              "month": "2026-11",
              "at": "2026-11-25T16:04:36.037Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            }
          ]
        },
        "2026-12": {
          "openingMicroUsd": 0,
          "spentMicroUsd": 0,
          "uncertainMicroUsd": 0,
          "requestCount": 17,
          "inputTokens": 0,
          "outputTokens": 0,
          "cachedTokens": 0,
          "cacheWriteTokens": 0,
          "days": {
            "2026-12-01": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-12-02": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-12-03": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-12-04": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-12-05": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-12-06": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-12-07": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-12-08": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-12-09": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-12-10": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-12-11": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-12-12": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-12-13": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-12-14": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-12-15": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-12-16": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-12-17": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-12-18": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-12-19": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-12-20": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-12-21": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-12-22": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-12-23": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-12-24": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-12-25": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-12-26": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-12-27": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2026-12-28": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-12-29": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-12-30": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            },
            "2026-12-31": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 1
            }
          },
          "pending": {},
          "recent": [
            {
              "id": "b9592ef7-9614-4e75-8bf1-8bb62c797457",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2236,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1188,
              "day": "2026-12-02",
              "month": "2026-12",
              "at": "2026-12-02T17:51:20.615Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "cf0cfd70-8b61-466e-aaf1-7cec006fb137",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2263,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1192,
              "day": "2026-12-03",
              "month": "2026-12",
              "at": "2026-12-03T19:13:25.847Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "ab5d7742-63bb-401c-85cd-82d2bd0e7f7d",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2290,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1195,
              "day": "2026-12-04",
              "month": "2026-12",
              "at": "2026-12-04T18:39:42.574Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "a42f4081-f802-454b-ac09-06983f228d77",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2594,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1237,
              "day": "2026-12-07",
              "month": "2026-12",
              "at": "2026-12-07T15:28:32.209Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "8d24a7d1-2f79-4ad4-949f-20c4c806e0ba",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2255,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1191,
              "day": "2026-12-08",
              "month": "2026-12",
              "at": "2026-12-08T15:56:31.419Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "0e5f4111-7ef8-4284-a992-0ee9e925b8fc",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2626,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1242,
              "day": "2026-12-10",
              "month": "2026-12",
              "at": "2026-12-10T20:13:58.479Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "d4b2ef84-703e-4db5-ac9a-cc69758222b0",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2264,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1192,
              "day": "2026-12-16",
              "month": "2026-12",
              "at": "2026-12-16T14:54:14.257Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "50870d7c-bec2-434c-be0d-e1428fd1c8ff",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2279,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1194,
              "day": "2026-12-17",
              "month": "2026-12",
              "at": "2026-12-17T15:33:08.127Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "15278d45-70d6-4777-9269-5074fa4f46e1",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2236,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1188,
              "day": "2026-12-18",
              "month": "2026-12",
              "at": "2026-12-18T15:32:46.946Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "81d6f6ee-607e-4cf4-bf72-b4d24f74ec71",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2234,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1188,
              "day": "2026-12-21",
              "month": "2026-12",
              "at": "2026-12-21T19:27:12.953Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "1228e07e-1854-4379-b176-020d31e0b58e",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2258,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1191,
              "day": "2026-12-22",
              "month": "2026-12",
              "at": "2026-12-22T15:39:14.348Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "14cdfc95-5d81-4ea8-9422-3033986b6cde",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2235,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1188,
              "day": "2026-12-23",
              "month": "2026-12",
              "at": "2026-12-23T15:12:32.743Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "ab9a386e-088a-406a-b08d-0c0eb301b8cb",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2538,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1229,
              "day": "2026-12-24",
              "month": "2026-12",
              "at": "2026-12-24T14:40:35.264Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "47561a28-a81f-49bd-befc-84f04c14e821",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2876,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1276,
              "day": "2026-12-28",
              "month": "2026-12",
              "at": "2026-12-28T20:22:06.059Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "b7839b53-c323-4012-8276-b7ec6c1487d1",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2528,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1228,
              "day": "2026-12-29",
              "month": "2026-12",
              "at": "2026-12-29T18:28:49.790Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "5199b09b-c2d3-4e38-919c-8942183f9f78",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 3021,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1296,
              "day": "2026-12-30",
              "month": "2026-12",
              "at": "2026-12-30T19:48:56.144Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            },
            {
              "id": "482e4dcd-4967-4f2b-838c-118781def807",
              "role": "QUANT_MACRO",
              "model": "gpt-6-luna",
              "inputTokens": 2556,
              "maxOutputTokens": 1600,
              "maxMicroUsd": 1232,
              "day": "2026-12-31",
              "month": "2026-12",
              "at": "2026-12-31T15:45:26.073Z",
              "chargeMicroUsd": 0,
              "status": "METERED",
              "responseId": null,
              "usage": null
            }
          ]
        },
        "2027-01": {
          "openingMicroUsd": 0,
          "spentMicroUsd": 0,
          "uncertainMicroUsd": 0,
          "requestCount": 0,
          "inputTokens": 0,
          "outputTokens": 0,
          "cachedTokens": 0,
          "cacheWriteTokens": 0,
          "days": {
            "2027-01-01": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            },
            "2027-01-02": {
              "spentMicroUsd": 0,
              "uncertainMicroUsd": 0,
              "requestCount": 0
            }
          },
          "pending": {},
          "recent": []
        }
      }
    },
    "monitor": {
      "lastRunAt": "2027-01-02T03:01:50.425Z",
      "status": "OK",
      "priceTimes": {
        "ON": "2026-12-31T21:00:00.000Z",
        "MSTR": "2026-12-31T21:00:00.000Z",
        "HPE": "2026-12-31T21:00:00.000Z",
        "SHOP": "2026-12-31T21:00:00.000Z"
      },
      "fxUsdPerEur": 1.0544073581695557,
      "fxAt": "2027-01-01T22:25:00.000Z",
      "decisionStatus": "IDLE",
      "reason": "NO_FRESH_TRIGGER_QUOTES"
    }
  }
};
