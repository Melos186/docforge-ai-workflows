# DocForge AI Agent, MCP & n8n Automation Templates

Ready-to-import **n8n workflow JSON templates** and **1-click Model Context Protocol (MCP) configs** for Claude Desktop, Cursor, LangGraph, and CrewAI — powered by 6 **zero-proxy, zero-CAPTCHA, sub-second** [DocForge Apify Actors](https://apify.com/docforge1).

> **Fair Pay-Per-Event Pricing**: No monthly subscriptions, no start fees, and **$0 charged** on 404s, invalid inputs, or zero-result incremental runs.

---

## Included Tools (`docforge1` Suite)

| Tool | What It Does | Typical Latency | Pay-Per-Event Price | Apify Store |
| --- | --- | --- | --- | --- |
| **SEC EDGAR Financials & Form 4 MCP** | Normalized 10-K/10-Q XBRL financials, 8-K/Form D filings, parsed Form 4 XML insider trades & EFTS search (no API key needed) | ~500 ms | `$0.025` / query | [Open in Store](https://apify.com/docforge1/sec-edgar-filings-mcp) |
| **ClinicalTrials.gov & openFDA MCP** | Official ClinicalTrials.gov v2 trials + openFDA Drug Recalls, 510(k) Devices, Approvals & FAERS Adverse Events | ~450 ms | `$0.025` / query | [Open in Store](https://apify.com/docforge1/clinicaltrials-openfda-mcp) |
| **PDF & Document Table to Markdown** | Extracts clean LLM Markdown + structured JSON tables from PDF, DOCX, XLSX, CSV & HTML (no heavy OCR/GPU) | ~400 ms | `$0.004` / document | [Open in Store](https://apify.com/docforge1/document-table-markdown-extractor) |
| **SEO & GEO/AEO AI Readiness Auditor** | Audits `llms.txt`, `robots.txt` AI crawlers (GPTBot, ClaudeBot, PerplexityBot), JSON-LD Schema & Core SEO | ~400 ms | `$0.015` / page | [Open in Store](https://apify.com/docforge1/seo-geo-ai-readiness-auditor) |
| **Bulk Domain Intelligence & Tech Stack** | IANA RDAP/WHOIS age, DNS/MX/SPF/DMARC security grades (`A+`–`F`), SSL expiry, 125+ tech fingerprints & public contacts | ~1.2 s | `$0.003` / domain | [Open in Store](https://apify.com/docforge1/domain-intelligence-techstack-api) |
| **RSS, Atom & Sitemap Markdown Monitor** | Auto-discovers RSS/Atom/JSON Feed/Sitemaps, filters by `publishedAfter` delta (`24h`/`7d`), extracts full-article Markdown & podcast enclosures | ~350 ms | `$0.0015` / article | [Open in Store](https://apify.com/docforge1/rss-sitemap-markdown-monitor) |

---

## Quick Start 1: Connect to Claude Desktop or Cursor via MCP (30 Seconds)

All 6 tools work natively through Apify's official hosted MCP server (`https://mcp.apify.com`) with zero local Python/Docker setup.

### Cursor / Streamable HTTP Clients (`mcp-configs/cursor_mcp_config.json`)

```json
{
  "mcpServers": {
    "docforge-suite": {
      "url": "https://mcp.apify.com?tools=docforge1/sec-edgar-filings-mcp,docforge1/clinicaltrials-openfda-mcp,docforge1/document-table-markdown-extractor,docforge1/seo-geo-ai-readiness-auditor,docforge1/domain-intelligence-techstack-api,docforge1/rss-sitemap-markdown-monitor"
    }
  }
}
```

### Claude Desktop (`mcp-configs/claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "docforge-suite": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://mcp.apify.com?tools=docforge1/sec-edgar-filings-mcp,docforge1/clinicaltrials-openfda-mcp,docforge1/document-table-markdown-extractor,docforge1/seo-geo-ai-readiness-auditor,docforge1/domain-intelligence-techstack-api,docforge1/rss-sitemap-markdown-monitor"
      ]
    }
  }
}
```

### Example Prompts to Try in Claude / Cursor

- *"Pull NVIDIA's last 5 fiscal years of Revenue, Operating Income, Net Income, Operating Cash Flow, and Diluted EPS from SEC EDGAR, plus the latest 5 Form 4 insider transactions."*
- *"Find Phase 3 clinical trials for semaglutide in obesity and check recent FDA Class I drug recalls."*
- *"Audit `apify.com` and `stripe.com` for RDAP domain age, DMARC/SPF email security grade, SSL expiry, and frontend/analytics tech stack."*
- *"Check if our docs site blocks `GPTBot` or `PerplexityBot` and whether our `llms.txt` and JSON-LD schema are AI-search ready."*

---

## Quick Start 2: Free Importable n8n Workflow Templates

Download any JSON file from [`n8n-workflows/`](./n8n-workflows/), open n8n → **Workflows → Import from File**, replace `YOUR_APIFY_API_TOKEN` with your free Apify token (`$5/mo` free credits included), and click **Test workflow**.

1. **[`01_daily_rss_markdown_ai_digest.json`](./n8n-workflows/01_daily_rss_markdown_ai_digest.json)** — Daily RSS / Atom / Sitemap incremental monitor (`publishedAfter: "24h"`) that extracts full-article LLM Markdown + token estimates and posts a digest to Slack/Discord. Costs **$0** on quiet days with no new posts.
2. **[`02_b2b_domain_email_security_techstack_enricher.json`](./n8n-workflows/02_b2b_domain_email_security_techstack_enricher.json)** — Bulk prospect domain enrichment returning RDAP domain age, email provider (Google Workspace / M365), DMARC/SPF grade (`A+`–`F`), SSL expiry, 125+ tech stack detections, and public contacts — auto-flagging prospects with weak email security (`C`/`D`/`F`).
3. **[`03_seo_geo_ai_readiness_audit_alerts.json`](./n8n-workflows/03_seo_geo_ai_readiness_audit_alerts.json)** — Weekly SEO + GEO/AEO audit checking `llms.txt`, AI crawler access, and structured Schema, sending Slack alerts whenever any URL drops below 85/100.

---

## License

MIT — fork, customize, and deploy freely in commercial or personal automation pipelines.
