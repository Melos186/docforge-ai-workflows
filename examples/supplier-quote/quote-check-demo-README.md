# DocForge Quote Check Demo

This small offline demo compares two supplier quote tables or checks one table line by line.

## Try it

1. Open DocForge-Quote-Check.html in a modern desktop browser.
2. Choose Compare quotes for an old and a revised table, or Check one quote for one table.
3. Copy item rows from Excel or WPS and paste them into the two panels.
4. Use the same currency and the same pricing unit in both tables.
5. Add the original item count and quoted subtotal when you want a completeness check.
6. Open a flagged row to see the quantity × unit price calculation.
7. Select Save Excel for a fixed snapshot of the recognized rows.

The demo works with tab-separated cells copied from a spreadsheet. With headers, columns can be rearranged. It recognizes SKU, quantity, unit price, quoted line amount, description, line number, page, pricing unit and currency. SKU is treated as text, so a value such as 00704 keeps its leading zeros.

## Scope

- One currency per table, USD or CNY
- Positive whole-number quantities
- Amounts with at most two decimal places
- Up to 500 item rows per table
- Same-currency, same-unit comparisons only
- No PDF import, OCR, tax inference, discount inference, unit conversion or accounting approval

Unrecognized columns are named in the result and are excluded from the calculation and export. A changed pricing unit stops a comparison until the units are made consistent. Missing original counts or subtotals leave completeness unverified.

## Privacy

The file contains no network requests. Pasted cells are processed in the current browser tab. Do not paste confidential supplier files into a public issue or a shared computer. Use invented rows for a first demonstration.

The built-in sample is fictional. It shows a total that stays at $3,833.45 while three SKUs change. One line is $9.00 higher, one is $9.00 lower, and one keeps the same line amount after both quantity and unit price change.
