# PNV analyst consensus and custom model

The default view compares a sourced analyst target snapshot for ASX:PNV with
the latest available quote. The optional custom model is a separate calculation;
its illustrative operating assumptions are not analyst consensus.

- Single `index.html`, no build step; screenshot capture uses html2canvas.
- Consensus snapshot: Stock Analysis citing S&P Global, target update 28 August
  2026, seven analysts, mean A$1.25, median A$1.21, range A$0.95–A$1.70.
  Source: https://stockanalysis.com/quote/asx/PNV/forecast/
- Consensus is maintained manually. Its update date and 12-month target horizon
  must remain visible; refreshing the quote does not refresh analyst targets.
- Quotes use `https://pnv-quote.market-quote-relay.workers.dev/`, a restricted
  ASX/Markit Digital relay hosted on Cloudflare Workers (`quote-worker.js`).
  The timestamp is retrieval time, not trade time.
- Custom models include revenue drivers, margin ramp, exit multiple, exit net
  cash/debt, dilution and discounting. Saved hash links open this section and
  preserve the comparison price; the consensus benchmark remains independent.

**Analyst targets and illustrative model outputs are estimates, not guarantees
or personal investment advice.**
