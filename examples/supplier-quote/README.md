# Check a supplier quote in n8n

On page 2 of this sample quote, a footrest costs $18.50 and the buyer orders 12. The supplier prints $231.00 for that line. Multiplying the quantity by the price gives **$222.00**.

The printed subtotals add up perfectly. Checking only the last page would miss the $9 difference.

[See the two-page quote](./supplier-quote.pdf) · [Download the editable workbook](./quote-check.xlsx) · [Get the n8n JSON](../../n8n-workflows/04_check_supplier_quote_totals.json)

![Illustrative workbook with one highlighted line. The quoted total is $3,833.45 and the recalculated amount is $3,824.45.](./quote-check.png)

This is a fictional example with a deliberate error. The editable workbook above contains formulas and highlights. The n8n workflow creates two simpler Excel exports containing the values at the time of the check.

## Run the example

1. Download the [raw workflow JSON](https://raw.githubusercontent.com/Melos186/docforge-ai-workflows/main/n8n-workflows/04_check_supplier_quote_totals.json). In a blank n8n workflow, open the canvas menu and choose **Import JSON** or **Import from File**.
2. Click **Execute workflow**. The bundled tables came from a local extraction of the sample PDF. The workflow runs manually on this JSON. It makes no external requests and needs no tokens, AI model or paid account.
3. Open **Download all lines** and save the binary output. Expect 16 rows, one per line, with source file, page, line and the original SKU. The totals are $3,833.45 printed and $3,824.45 recalculated.
4. Open **Download review list** for the single discrepancy on page 2, line 13, SKU `00704`. Check it against the original before changing anything.

Every completed check produces the full workbook. If all lines match, the second branch produces no file. An empty batch or failed control stops the run. Correct the input and confirm you are looking at the latest execution before using the exports.

## Check a different quote

The input is a bundle of **extracted table data**, not a file upload. See [the complete input example](./extracted-tables.json). In **Quote tables and controls**, edit the `quotes` array. Create one entry per document. Each entry needs these fields.

| Field | What to enter |
| --- | --- |
| `source` | Unique filename, for example `quote-08.pdf`. Use English letters, Chinese characters, digits, spaces, periods, hyphens and underscores. Start with a letter, Chinese character or digit. Check that you did not add the same document under different names. |
| `expectedPages` and `expectedLines` | Counts from the original document, entered as integers. Do not derive these controls from the extractor. |
| `expectedTotal` | Printed subtotal of the quoted lines before freight, discounts and tax, e.g. `"3833.45"`. |
| `document` | One successful JSON record with page counts and a `tables` array. A one-element array containing that record works too. |

This version expects selectable text, exactly one ruled table per page and a repeated header in this order.

```text
Line | SKU | Description | Qty | Unit USD | Total USD
```

Number the product lines consecutively from 1 across pages. SKUs are text and may contain letters, digits, periods, underscores and hyphens. Use positive whole quantities and nonnegative USD amounts with a decimal point and up to two decimal places. A missing page, broken line sequence, changed heading, invalid amount or printed subtotal mismatch stops the whole batch. This avoids exporting a partial file that looks complete.

It does not handle scans, nested tables, mixed currencies, per-pack conversions, discounts embedded in line amounts or multi-row headers. A discrepancy is a reason to review the source. It does not establish that a supplier made a mistake.

### Optional extraction for public documents

The sample already includes everything needed for the check. To obtain a real extraction from [DocForge on Apify](https://apify.com/docforge1/document-table-markdown-extractor), use a public, non-sensitive PDF that you are authorized to process. The example below selects all pages. In the Actor input, choose JSON and paste the following.

```json
{
  "urls": ["https://raw.githubusercontent.com/Melos186/docforge-ai-workflows/main/examples/supplier-quote/supplier-quote.pdf"],
  "pageRange": "all",
  "extractTables": true,
  "includeMarkdown": false,
  "includePlainText": false,
  "includePages": false,
  "includeChunks": false,
  "followPdfLinks": false,
  "maxConcurrency": 1
}
```

The Actor charges per parsed document. A successful parse may return no usable tables. Check current pricing before running. Download the dataset as JSON, including `tables`, and use the full document record for `document`. The overview table on its own lacks the nested matrices. Identify the record by URL if processing multiple documents.

For confidential procurement records, keep the PDF private. Use a trusted local parser and your own private n8n environment. Never paste real files, download URLs or tokens into public issues.

## Reproduce the checks

With Node.js 20 or later, run `node examples/supplier-quote/verify.cjs` from a trusted checkout. It runs all three embedded JavaScript steps against the sample, incomplete inputs and a multi-file batch. It does not start an n8n server.

**What would you need to check on your supplier’s layout?** [Share the column names and a fictional example](https://github.com/Melos186/docforge-ai-workflows/issues/new?template=quote-layout.yml).

## Offline quote comparison demo

If you want to test the comparison idea without n8n or an API key, download the [offline quote-check demo](./quote-check-demo.html). It runs in the browser tab and accepts tab-separated rows copied from Excel or WPS. It compares two versions by SKU, flags added and removed items, checks quantity × unit price, and exports a fixed XLSX snapshot.

- [Open the demo file](./quote-check-demo.html)
- [Read the demo scope](./quote-check-demo-README.md)
- [View the Chinese example](./quote-check-demo-zh.png) · [English example](./quote-check-demo-en.png)

Use invented rows first. The demo does not import PDFs, perform OCR, infer tax or discounts, convert units, or decide whether a supplier is wrong. It supports one currency per table and up to 500 item rows.