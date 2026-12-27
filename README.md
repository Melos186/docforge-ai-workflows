# DocForge — check supplier quote math offline

[![DocForge AI Agent Tools Suite (Apify MCP) MCP server](https://mcprush.com/badge/docforge-ai-agent-tools-suite-apify-mcp/card.svg)](https://mcprush.com/to/docforge-ai-agent-tools-suite-apify-mcp?ref=badge)

An offline browser demo and an n8n workflow for catching wrong line totals in supplier quotes. Paste copied spreadsheet rows, compare two versions, and export an exception list without uploading the quote or adding an API key.

**Need this on your quote format?** [Request a paid pilot](https://github.com/Melos186/docforge-ai-workflows/issues/new?template=pilot-request.yml) starting at **USD 150** for a bounded 48-hour test, or [try the offline demo](./examples/supplier-quote/quote-check-demo.html) first.

## Start in 60 seconds

1. Open the **[offline quote comparison demo](./examples/supplier-quote/quote-check-demo.html)** in a browser.
2. Paste tab-separated rows copied from Excel or WPS, then try the included practice data.
3. If your layout differs, open **[Suggest a quote layout](https://github.com/Melos186/docforge-ai-workflows/issues/new?template=quote-layout.yml)** with invented labels and numbers only.

The demo runs locally in the browser. It makes no network calls and keeps supplier files and real prices on your machine.

For an n8n workflow, use the **[manual supplier-quote example](./examples/supplier-quote/README.md)**. It includes extracted sample rows, so you can inspect the workflow without a key.

## Try it with your layout

The first five testers can get help adapting a quote layout and checking a sample workbook. Open a **[quote-layout issue](https://github.com/Melos186/docforge-ai-workflows/issues/new?template=quote-layout.yml)** with invented or redacted columns, units, and currency rules. For a scoped paid test, use the **[paid pilot request](https://github.com/Melos186/docforge-ai-workflows/issues/new?template=pilot-request.yml)** form. You can also use **[GitHub Discussions](https://github.com/Melos186/docforge-ai-workflows/discussions)** for edge cases or a small pilot request. Please keep confidential supplier files and real prices out of public posts.

### Paid pilot

The first paid pilot starts at **USD 150** for a bounded 48-hour test. A typical pilot covers one quote or invoice layout, deterministic line-total and SKU checks, an exception list, and either an n8n JSON export or a static XLSX review workbook. The exact scope, sample data, acceptance checks, and delivery date are agreed in the **[paid pilot request](https://github.com/Melos186/docforge-ai-workflows/issues/new?template=pilot-request.yml)** before any private files are shared.

---

## One supplier quote, 16 lines and a $9 discrepancy

The printed totals add up. But line 13 lists **12 footrests at $18.50** and charges **$231**. The correct multiplication gives **$222**. The Excel review points back to page 2 and preserves SKU `00704`.

**[View the source PDF](./examples/supplier-quote/supplier-quote.pdf)** · **[Download the Excel check](./examples/supplier-quote/quote-check.xlsx)** · **[Try it in n8n](./examples/supplier-quote/README.md)** · **[Try the offline quote comparison demo](./examples/supplier-quote/quote-check-demo.html)**

![Two pages combined into one sheet, with one $9 difference highlighted on line 13](./examples/supplier-quote/quote-check.png)

The example is fictional. The [manual n8n workflow](./n8n-workflows/04_check_supplier_quote_totals.json) includes extracted rows so you can run it without a key. It checks page coverage, line numbers and the quoted subtotal, then exports all lines and a separate exception list. The downloadable workbook above adds formulas and highlighting.

**Does your quote use packs, discounts or different columns?** [Suggest a layout with invented data](https://github.com/Melos186/docforge-ai-workflows/issues/new?template=quote-layout.yml). Please keep supplier files and real prices private.

---

## Optional Apify tools

The tools below run on Apify and use pay-per-event pricing. Check each listing before you run it. The supplier example above runs without them.

| Tool | What It Does | Pay-Per-Event Price | Apify Store |
| --- | --- | --- | --- |
| **SEC EDGAR Financials & Form 4 MCP** | Normalized 10-K/10-Q XBRL financials, 8-K/Form D filings, parsed Form 4 XML insider trades & EFTS search (no API key needed) | `$0.025` / query | [Open in Store](https://apify.com/docforge1/sec-edgar-filings-mcp) |
| **ClinicalTrials.gov & openFDA MCP** | Official ClinicalTrials.gov v2 trials + openFDA Drug Recalls, 510(k) Devices, Approvals & FAERS Adverse Events | `$0.025` / query | [Open in Store](https://apify.com/docforge1/clinicaltrials-openfda-mcp) |
| **PDF & Document Table to Markdown** | Extracts clean LLM Markdown + structured JSON tables from PDF, DOCX, XLSX, CSV & HTML (no heavy OCR/GPU) | `$0.004` / document | [Open in Store](https://apify.com/docforge1/document-table-markdown-extractor) |
| **SEO & GEO/AEO AI Readiness Auditor** | Audits `llms.txt`, `robots.txt` AI crawlers (GPTBot, ClaudeBot, PerplexityBot), JSON-LD Schema & Core SEO | `$0.015` / page | [Open in Store](https://apify.com/docforge1/seo-geo-ai-readiness-auditor) |
| **Bulk Domain Intelligence & Tech Stack** | IANA RDAP/WHOIS age, DNS/MX/SPF/DMARC security grades (`A+`–`F`), SSL expiry, 125+ tech fingerprints & public contacts | `$0.003` / domain | [Open in Store](https://apify.com/docforge1/domain-intelligence-techstack-api) |
| **RSS, Atom & Sitemap Markdown Monitor** | Auto-discovers RSS/Atom/JSON Feed/Sitemaps, filters by `publishedAfter` delta (`24h`/`7d`), extracts full-article Markdown & podcast enclosures | `$0.0015` / article | [Open in Store](https://apify.com/docforge1/rss-sitemap-markdown-monitor) |

---

## Connect an MCP client

The following examples request tools by name using the [Apify MCP server](https://docs.apify.com/mcp). You may need to sign in to Apify. Availability depends on account and platform permissions. The supplier quote example above does not require MCP.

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

## More n8n examples

These three examples require separate services. In a new workflow import the JSON from [n8n-workflows](./n8n-workflows/). Before running, configure your Apify credential in n8n. The RSS and SEO examples also require a Slack incoming webhook for delivery. Disconnect the notification node if you only want to inspect the output. Keep credentials out of exported JSON.

1. **[`01_daily_rss_markdown_ai_digest.json`](./n8n-workflows/01_daily_rss_markdown_ai_digest.json)** — Daily RSS / Atom / Sitemap incremental monitor (`publishedAfter: "24h"`) that extracts full-article LLM Markdown + token estimates and posts a digest to Slack.
2. **[`02_b2b_domain_email_security_techstack_enricher.json`](./n8n-workflows/02_b2b_domain_email_security_techstack_enricher.json)** — Bulk prospect domain enrichment returning RDAP domain age, email provider (Google Workspace / M365), DMARC/SPF grade (`A+`–`F`), SSL expiry, 125+ tech stack detections, and public contacts — auto-flagging prospects with weak email security (`C`/`D`/`F`).
3. **[`03_seo_geo_ai_readiness_audit_alerts.json`](./n8n-workflows/03_seo_geo_ai_readiness_audit_alerts.json)** — Weekly SEO + GEO/AEO audit checking `llms.txt`, AI crawler access, and structured Schema, sending Slack alerts whenever any URL drops below 85/100.

---

## License

MIT — fork, customize, and deploy freely in commercial or personal automation pipelines.

