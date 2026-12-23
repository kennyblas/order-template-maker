# Order Template Maker

Drop the reorder list (File 1) and the distributor SBD file (File 2), and download the Order Template .xlsx.

Live site: https://kennyblas.github.io/order-template-maker/

## How it works

- **Sign in**: the same @usawholesalesupplies.com Google login as the Offer Sheet Maker (o2i Supabase project).
- **o2i**: Account Status and Storage Limit come live from o2i through the read-only Edge Function
  `order-template-lookup` (see `supabase/`), matched by Store Code.
- **Keepa**: only the Category column (root category by ASIN). Each user pastes their own Keepa API key; it is never stored in this repo.

## Rules (a row must pass all five)

1. Store Code exists in o2i
2. o2i Account Status is Active
3. o2i Storage Limit is "No Limit" or under 100% used
4. File 2 Days remaining is 270 or more (matched by UPC)
5. File 1 Ungating Status is Ungated

Rows that fail are listed on the page under **Left out**, with the reason.

## Output columns

Tracking_code (blank) · Asin · upc/gtin · Brand (File 1) · Product_name (File 1 TITLE) · Amz_link · Category (Keepa) ·
Bundle_size · Unit_price · Order_quantity (Recommended Qty. × Bundle Size) · Target_sell_price (90Days Average) · profit · Roi ·
Breakeven_price · Distributor · Date_ordered (Friday of the current Sunday-to-Saturday week, US Eastern time) ·
Order_id (File 2 ITEM NUMBER) · Invoice_number (blank) · Notes (blank) · Client

## Order format

**Download order format** makes `Kehe_DC27_<date>_sb.xlsx` with two tabs:

- **cheatsheet**: order items found on the KeHE cheatsheet (matched by UPC), with the cheatsheet's own columns plus ORDER QTY.
- **regular**: everything else, as ITEM NUMBER · UPC · ORDER QTY · SP ORDER ?.

The same UPC ordered for several clients is one row with the quantities added up.
The page warns (in step 3, next to the order lines, and when downloading) if the order date isn't in the cheatsheet's month, taken from its file name, e.g. 2026_DECEMBER_CHEATSHEET.xlsx.
Drop the month's cheatsheet in step 3 once; the page keeps it in the browser until a new one is dropped.

## Send to Sheets + Pipeline

Makes one Google Sheet (drive OMS Order Sheets) and one Pipeline row (Source: SB Reorder) per distributor.
Sending the same distributor and date again asks: update, add as a separate order, or cancel.
The server function `sb-reorder-send` is in the oms-portal repo. `SEND_ON` in `config.js` shows or hides the button; `?sbtest=1` shows a test button that sends fake data only.
