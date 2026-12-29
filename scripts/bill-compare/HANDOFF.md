# Bill Compare: handoff for Claude in appsmith-dss-ubm

You are picking up a page called **Bill Compare** in this Appsmith app (git export, repo `priyankathakur-004/appsmith-dss-ubm`, branch `ubm_ds_compare`). It is written but **not committed, not pushed and never run in Appsmith**. Commit and push only when the user asks. Always `git pull --rebase` before pushing, because the user also edits in the Appsmith editor.

## What it is for

The client asked for a lookup where you type a bill ID and see where the UBM bill and the DSS (FDG) bill don't line up, for example where the expected mapping wasn't kept. The DSS → UBM output service is mostly one-to-one, so mismatches point to mapping or capture errors. The client wanted it built in Appsmith first, to get the UI and flow right.

The mapping rulebook is the client's spreadsheet **"DSS Prompt Support (2).xlsx"** (in ~/Downloads). Its tabs:
- **Items:** UBM items (description, code, type U/C/UC, category, FDG description).
- **Line Item Descriptions:** DSS item description → DS code, with help text, validation, designation and service type.
- **UOM by commodity:** DSS commodity + unit pairs, with a "UBM?" column.
- **UBM UOM Supported:** the pairs UBM supports. These are consumption units only; ELECTRIC + KW is N/A.

## Files

- `pages/Bill Compare/`: the page.
  - **BillCompare** JSObject holds all the logic. The mapping is built into `mapping()`.
  - **CompareView** is a CUSTOM_WIDGET (React + htm from esm.sh).
  - `initPage()` runs on page load (JS function set to `ON_PAGE_LOAD`), so a `?bill_id=` link opens on that bill. (An earlier PageInit custom widget did this but started about 15 s late; it was removed.)
  - Six queries (see below).
- `application.json`: has the new page entry.
- `scripts/bill-compare/`: the generator. `python3 gen.py <repo path> <xlsx path>` rewrites the whole page from `BillCompare.tpl.js` (with `__MAPPING__` filled from the xlsx), `view.js`, `view.css` and the `*.sql` files. Edit those sources and re-run the script; don't hand-edit the generated files. Regenerate when the spreadsheet changes.

## How it works

1. **Lookup:** the user types a number. It is tried as a UBM bill ID (`ubm_find_by_id`) and as a DSS `dbo.Bill.IdBill` (`dss_find_bill`). If it is both, the user picks one.
   - UBM side: the FDG ref → DSS bill.
   - DSS side: `ubm_find_by_ref` searches the UBM payload for that ref, limited to ±7 days of the DSS invoice date.
2. **Load:** `ubm_bill` (UBM: one row per line item, with the bill and meter fields repeated on each row), `dss_bill` (header) and `dss_bill_lines` (meters + lines).
3. **Bill fields:** compared field by field: dates exact, money within 0.01, text normalised, accounts by normalised value or the last 6 characters.
4. **Meters:** paired by utility first, then account, meter and dates. DSS `!AUTO!:<UTILITY>` meter references count as empty.
5. **Lines:** grouped per meter by the UBM code they should carry, on both sides, and totals compared, so several DSS usage reads can match one UBM line.
   - A DSS item description becomes a sheet code; if that isn't a UBM code, the `CHG_` prefix is stripped, and reactive items go through `aliases()`.
   - Flags: Only in UBM / Only in DSS, Coded differently (same charge, different code), Charge / Usage / Unit differs, DSS item not in the sheet.
   - DS codes in `infoCodes()` (MULTIPLIER, READING: meter data UBM keeps no line for) get a note, not a flag.
   - If one whole bill is missing, its fields show "Nothing to compare" and nothing is counted as a difference.
6. The result goes into `appsmith.store.bcResult`, which the widget reads through `defaultModel`. Widget events: `onLookup`, `onChoose`, `onOpenUbm`. The UBM bill ID opens the UBM native app's Full Bill page in a new window: `https://navigator.appsmith.com/app/ubm-native-app/full-bill-6901c3d936696766c12a28a7?bill_id={bill_id}` (Full Bill reads only `bill_id`, the UBM bill ID; see ~/Sites/appsmith-ubm-native, pages/Full Bill).

## The databases

Both are configured as Appsmith datasources. Credentials live only in Appsmith; the git export strips them. You can't connect to either from this machine (IP allowlist), so **every query must be tested in the Appsmith editor**. Give the user discovery SQL in chat to run there; don't commit test queries.

### DSS_Database: the FDG/DSS replica, SQL Server (`mssql-plugin`), read-only
- T-SQL: `TOP n` / `OFFSET … FETCH`, never `LIMIT`.
- Appsmith returns datetime columns as epoch ms. Use `CONVERT(varchar(10), col, 23)` in the SELECT. `date` columns come back as text.
- Our customers are `dbo.Client` with `IdProvider = 7`.
- **UBM's FDG ref = `dbo.Bill.IdBill`.** Verified: UBM bill 1108625 → ref 6891284 → Bill row (IdClient 986, IdClientAccount 263847, 3 meters, 31 data items).
- `dbo.Bill` (header): IdBill, IdBillBatch, IdBatch, IdClient, IdClientAccount, IdVendor, IdBillStatus, InvoiceNumber, CustomerNumber, ControlCode, InvoiceDate, DueDate, PreviousBalance, Payments, Adjustments, BalanceForward, Deposit, CurrentCharges1-3, Tax, Misc, LateFee, TotalDue, CurrentFilename, MeterCount, DataItemCount, CreatedOn, p_delete_me.
- `dbo.BillLineItem` = one row per meter on a bill (≈ UBM bill_items): IdBillLineItem, IdBill, IdCASALineItem, ID_RateCode, ServiceAddress, SPID, MeterReference, Estimated, ActualUse/Supply/Demand, ServiceStart, ServiceEnd, DaysOfService, Ordinal, p_delete_me.
- `dbo.BillService` = the charge and usage lines (≈ UBM line items): IdBillService, IdBillLineItem, idCASALService, idUnit, Caption, **Acutal** (misspelled in the DB: the usage value), Billed, Cost, Ordinal, p_delete_me. A meter can have several "Usage" rows, one per meter read.
- What a line is: BillService.idCASALService → `dbo.CASALService` (IdServiceItem, IdUnit, Caption) → `dbo.ServiceItem`:
  - ServiceItemDescription is the sheet's text, e.g. "USE (U)-PR", "Fee-PR", "Adjustment (UC)-PR", "Tax-City-PR", "Charge-PR".
  - Lookups: ServiceItemType (Actual = U, Amount = C, Both = UC), ServiceItemDesignation, ServiceItemClass, ServiceItemValidationType.
- Units: `dbo.Unit` (Description, IsDemand, IsReactive, IsCurrency; "$" means a charge).
- Meter setup: `dbo.CASALineItem` (IdCAServiceAccount, IdService, ServiceAddressZipCode, MeterReference) → `dbo.CAServiceAccount` (ServiceAccountNumber, Id_BillClass) → `dbo.BillClass`.
- Utility: `dbo.Service.DefaultDescription` (SEWER, WATER, FIREPROTECTION, …).
- Also present, not used yet: Vendor (VendorCode), ClientAccount, BillBatch (OriginalFileName), VendorLineItemMap / MappedLineItem / DataElement (vendor line-item mapping), BillStatusLog, BillingAccountView.
- Version: SQL Server 2016 SP3 (13.0.7050), so `FOR JSON` works.
- Not yet known: whether ClientAccount holds the billing account number (the page reads it from JSON and guesses the key), and the rate-code table behind ID_RateCode.

### UBM_Database: UBM, PostgreSQL (`postgres-plugin`), read-only, version < 12
- Tables are in the `bill_management_v2.` schema.
- UBM bill ID = `bill_metas.id` = `bill_metas_bill_records.bill_meta_id`. Use `status = 'active'` to get the current `bill_records` row.
- FDG ref: `bill_records.payload->'fdg'->>'ref'`. The keys are snake_case (`batch_id`, `vendor_id`, `client`, `file`), not the camelCase UBM shows. There is no index, so search it only with a narrowing filter.
- Meters: `bill_items` (bill_record_id, commodity, account_code, meter_serial, bill_type, rate_code, start_date, end_date, days_of_service, estimated, service_address, service_zip, service_location).
- Lines: `analytics_billing_line_items` (bill_id, bill_item_id, description, code, category, usage, uom, charge, commodity). `bill_id` is the UBM bill ID (verified on 1108625).
  - `description` is the sheet's item name with its type suffix ("Fee (C)", "USE (U)", "Adjustment (UC)"), not the printed bill text. The page takes a UBM line's type from that suffix.
  - UBM stores 0, not null, for the value a type doesn't carry (usage on C lines, charge on U lines). The page drops those and treats null and 0 as equal.
  - UBM does not combine usage reads: one USE_USE line per read, as in DSS.
- Totals: `bills_total_amount_charges_prior` (total_charges, prior_balance, total_amount).
- Vendor: `customers_providers_vendors` (code + customer_id).
- Addresses: `"records"` (bill_to_address, remittance_address).
- CTEs are always materialised. Use scalar subqueries, not LATERAL, for optional per-row lookups.

## Appsmith rules this code already follows (keep to them)

- **Prepared statements are off.** `{{ }}` is literal text substitution: quote string bindings, double the single quotes in JS first, don't cast a substituted value, no regex inside bindings.
- **Taking a query's `.run`:** take it before the first `await` (see `_runner`), or chained runs fail with "run is not a function".
- **Queries in a JSObject:** don't both run a query and read its `.data` in the same JSObject; use the value `run()` returns.
- **Custom widget model:** `updateModel` state is wiped on any re-evaluation. Keep UI state in React, send it out with `triggerEvent`, and read event values as `self.x` in handlers.
- **No query names in comments:** don't write entity names (query.run / query.data) in JS comments, because Appsmith scans them for dependencies.
- **No self-recursion** inside a JSObject function: it causes a cyclic dependency.
- **Limits:** keep query timeouts ≤ 55 s (Appsmith cuts requests at about 60 s) and responses under 5 MB.
- **Downloads:** the custom widget iframe can't download files; route them through Appsmith `download()`.

## Next steps

1. Commit the page and `scripts/bill-compare/` together on `ubm_ds_compare`, then push, once the user asks.
2. ~~Live test~~: done 2026-12-24 on the deployed page (`navigator.appsmith.com/app/dss-ubm/bill-compare-…?branch=ubm_ds_compare`). Every query runs, both directions (UBM ID and DSS ID) find the other bill, and all 13 lines of 1108625 match. That test found these false alarms, now fixed: the FDG client compared against IdClient, CONTROLCODE (not on the UBM side), null DSS header values shown as "Not in DSS", Postgres record text in the addresses, and `!AUTO!` meters. A `!AUTO!` meter is matched against every DSS candidate: the meter setup reference (`CASALineItem.MeterReference`), the utility named in the placeholder, and the SPID. UBM was seen carrying the setup reference (1108625: 31964278) and the utility name (1109000: WATER, SEWER, FIREPROTECTION, STORMWATER). If DSS has no real meter number (no setup reference, no SPID) and UBM's meter isn't the placeholder's utility name, it shows "DSS placeholder" (not counted): seen on 1108625 (UBM 31964278) and 1108700 (UBM ACD0503), where UBM's meter number comes from somewhere the page doesn't read.
   - Also tested 2026-12-24: 1108700 (FPL electric) flags a real difference: DSS previous balance $28.15 and total $71.09, UBM $0.00 and $42.94.
   - Wider pass 2026-12-24 (1100000, 1105000, 1107500, 6887310 by DSS ID, bad input, unknown ID) found and fixed:
     - The SPID is often the account number, so it is only a match candidate for a placeholder meter, never a reason to flag one.
     - `ubm_bill` took 30–40 s on 1100000 (scalar lookups repeated per line). Bill-level lookups are now one CTE each. Not yet re-timed.
     - 1105000: UBM has the meters but no rows in `analytics_billing_line_items`. The page says so and doesn't count the Only-in-DSS groups.
     - 1105000: supply and distribution meters on one account were crossed; pairing now also scores the bill type. DSS marks the supply account `…_SUPPLY`; an account that differs only by such a suffix is a close match.
     - 1107500: DSS MGal vs UBM GAL (MGAL is N/A in UBM for water/sewer). Gallon and cubic-foot units are converted before comparing (MGAL tried as ×1000 and ×1,000,000).
   - Third pass 2026-12-24 (1102500 clean; 1106200; 1110000):
     - 1106200: UBM combined the DSS `…_SUPPLY ONLY` gas meter into the distribution meter (UBM totals = both DSS meters). A meter on one side only whose utility and account (suffix ignored) match exactly one paired meter now has its lines compared there; both meters carry a note and it still counts as one meter on one side only. The vendor name differs for real (UBM "DTE-Entrata Only-No Invoice", DSS "DTE Energy (740786)").
     - 1110000: UBM current charges = DSS total due less previous balance (a credit adjustment), not DSS CurrentCharges1–3. Either now counts as a match, with a note. UBM again had no lines (2 of 9 bills so far).
   - Fourth pass 2026-12-24: 1103500 clean; 1101000 (credit bill) flagged Load/Power Factor "PERCENT vs %": units are now compared in one spelling (`_unit`). 1108300 flags a real difference like 1108700: DSS previous balance $640.53 and total $478.06, UBM $0.00 and $153.72 (UBM drops the previous balance).
   - Still flagged: the service postcode is empty in DSS (`CASALineItem.ServiceAddressZipCode`) on all three meters while UBM has 32504. Possibly a real gap, possibly the wrong DSS column.
3. Fill the DSS side for rate plan and the addresses, and confirm the billing-account column in ClientAccount.
4. ~~Usage reads / description~~: settled on bill 1108625 (see UBM_Database above).

## Batch test mode

Open the page with `&batch=1` added to the URL. It shows a batch screen in place of the search: enter bill IDs or ranges (`1100000-1110000/100` = every 100th), up to 300, then press Run. The widget sends one bill at a time to `BillCompare.batchOne(id)`, which runs the same lookup and comparison as the normal page and appends a flat row to the `bcBatch` store. That keeps each JS call well under the 60 s limit. The table lists every difference and note per bill; "Download CSV" exports them through `BillCompare.batchCsv()`. Test a change against a whole range this way before pushing it, not one bill at a time.

### First batch run (101 bills, 1100000-1110000 every 100th)

No errors, 2.6 s a bill. Fixed from it: account suffixes written " - SUPPLY" / " - DISTRIBUTION"; placeholders written "AUTO!:X" without the first "!"; UBM amounts stored as long floats (now shown to the cent); vendor names that are one vendor written two ways (now "close", unless their remit numbers differ); meter pairing on bills where every DSS meter is a placeholder (1108600: now also by service address, bill type and amount totals); a DSS meter split in two whose leftover could not be merged because supply and distribution share the account (1101900: merge now keeps to the same bill type); usage DSS repeats on its usage row and its charge row (counted once, with a note); usage-only lines under two codes (now "coded differently"); notes on totals that differ only by the previous balance.

Left flagged as real: UBM missing the previous balance (17 of 101 bills), different remit numbers, DSS invoice number or service postcode empty (cli.ServiceAddressZipCode is the only DSS postcode column), late fees and processing fees only in UBM, demand lines DSS keeps in kWh.

To read a whole run as text from the browser: the page's Redux store holds it at `entities.app.store.bcBatch`, and the last bill's raw query data at `entities.actions[].data.body`.

### Second batch run (same 101 bills, then 100 new ones: 1100050-1109950 every 100th)

Same 101 bills after the first fixes: 37 clean became 52, no errors. New 100: 51 clean, no errors. Fixed from it: DSS keeps a meter's own ID (Texas ESI ID) as its service account, which UBM keeps as `service_location` (1108600); DSS service accounts set up as "ITEM 1" (1104050); units in another order ("KWH/KW" and "kW/kWh"); the same usage on two DSS rows of one type (Wastewater 13 and Sewer 13, 1106050); lines on one side with nothing on them; the batch list printing lines of a bill with no DSS side (1107750).

Use Chrome "Browser 1" (this Mac) for live tests; "Browser 2" kept dropping its tabs.

### Third run (2026-12-28): re-test of the 201 bills, then 200 more

Deployed 0b87815: the 201 bills ran with no errors, 52 + 54 clean (was 37 + 51); every fix from the second run confirmed on its bill. Wider run (1050000-1099500 every 500th, 1110100-1120000 every 100th): 200 bills, no errors, 104 clean, 5 with no DSS bill. Fixed from it: UBM files street lighting as LIGHTING where DSS has ELECTRIC (1092500); account suffixes with an underscore (" - SUPPLY_ELECTRIC"); a check digit on one side (6264167325-6); DSS using the billing account (1115400) or the service address (1053000, 1109400) as the service account; vendor names with words in another order or as an acronym (Blue Grass Energy / BGE); part of one side's line under another code on the other side, now one "coded differently" flag (1051500, 1088500, 1095000, 1095500); a usage-only line repeating another code's usage (1088000).

The app now needs a Navigator sign-in (it was public before).

Re-run of the same 200 on deployed 4b0c0b3: no errors, 107 clean (was 104); every fix confirmed on its bill. What is left flagged is real: previous balances missing in UBM, empty DSS invoice numbers and postcodes, different remit numbers, late fees and adjustments on one side, lines coded differently, a few different account numbers or vendors, service dates a day apart, demand DSS keeps in kWh.

### Fourth run (2026-12-28): 300 new bills

1000000-1049500 every 500th, 1120100-1130000 every 100th, 1100037-1109937 every 100th: no errors; 49, 53 and 51 clean of each 100; 4 with no DSS bill. Fixed from it: account suffixes after a plain space ("… SUPPLY", "… DISTRIBUTION ONLY": 1048500, 1122300); DSS service accounts "ITEM 1_SUPPLY" (1101037); demand DSS keeps in kWh with the same number (14 bills) is now a note, not "Unit differs"; one UBM line that is the sum of several DSS lines, or the reverse (1003500: $5.50 = 1.93 + 3.01 + 0.56), and a "Charge differs" whose gap equals several lines only on the other side, are now "coded differently".

Left flagged as real: different bill types and service dates (1102437), different remit numbers, a different vendor (1005000: Dominion vs Enbridge), different accounts (1124700, 1102537), address wording (1128500 "FIRE PUMP" vs "WAREHOUSE"), LBS 18.71 vs lb 1871 (1006500). 1000500 differs in every account and UBM has 4546 kWh where DSS has 0: its FDG ref may point at the wrong DSS bill.

Re-run of the same 300 on deployed 3b94936: no errors, 155 clean (was 153). Each fix confirmed on its bill: 1048500 and 1122300 accounts close, 1101037 "ITEM 1_SUPPLY" close, no "Unit differs" left on demand lines (13 bills now carry the kWh note), and 1003500, 1001000, 1006000 and 1000500 show one "coded differently" flag per combined line.

### Fifth run (2026-12-28): 300 more bills

1000250-1049750 and 1050250-1099750 every 500th, 1130100-1145000 every 150th: 61, 55 and 46 clean of each 100; 4 with no DSS bill; 2 timed out (1132050, 1134600) and ran fine when tried again, so that was the database, not the page. Fixed from it: cubic metres written CUBICM in UBM and M3 in DSS (1007250); a DSS service account that is a longer number holding the whole UBM account (1065250); a DSS service account that is the service address plus a word such as "HSE" (1139250); days of service one apart when start and end dates match, now a note on which side counts both ends (1033250, 1064750, 1070750, 1071750); meters whose lines were merged into another meter no longer count as "on one side only" (1022250).

Left flagged as real: DSS service postcode empty (53 bills), previous balance missing in UBM, empty DSS invoice numbers, different remit numbers, bill types (1041250, 1077750, 1131600), PG&E account 7369641907-3 vs 9369641691 (1058750), vendor and account (1134900: Dominion vs Enbridge), current charges off by $5 or $10 (1066750, 1140000), invoice date two weeks apart (1065750).

Re-run of the same 300 on deployed b95da77: no errors and no timeouts, 167 clean (was 162). Each fix confirmed on its bill: 1007250 cubic metres no longer flagged, 1065250 and 1139250 accounts close, days one apart close on 1033250, 1064750, 1070750 and 1071750, and 1022250 has no meters "on one side only".

### Sixth run (2026-12-29, on master): older and newer bills

Bill IDs run from about 600000 (older ones have no DSS bill) to about 1606000. 600000-996000, 1150000-1546000 and 1550000-1946000 every 4000th: no page errors; 62 and 57 clean of each 100; of the third 100 only 15 are bills (9 clean), the rest show "Not a UBM or DSS bill". Fixed from it: square feet written SQFEET in UBM and SqFt in DSS (1242000); water billed by the ton in DSS and in cubic metres in UBM, same number (1394000), now a note; a ton for any other utility stays flagged. Checked and right as flagged: 688000 (1270 lines) has four meters whose account numbers are typed differently (871830 vs 8718380); the pairing by service address is correct.

Re-run of the same sample on deployed 36a45e3 (master): 215 bills, no errors, 129 clean (was 128); 1242000 has no flags left and 1394000 shows "A ton of water is a cubic metre"; no bill in the sample has "Unit differs" any more.

### Seventh run (2026-12-29, on master): 296 more bills

602000-998000 and 1152000-1548000 every 4000th, 1548000-1606000 every 600th: no page errors; 51, 60 and 50 clean; 1 with no DSS bill. Fixed from it: vendor codes where one adds to the other (BLACKHILLS and BLACKHILLSENERGY, 622000; PEC and PECINC660069, 972000), now "close"; vendor names that differ only by spaces (Con Edison - 1702 and ConEdison, 946000); street words written in full or short (700 ANNAPOLIS RD and ROAD, 1563000); power factor as a percent on one side and a fraction on the other (84.9 and 0.849, 1192000); a demand line DSS also lists in kVA next to kW with the same usage (1557000). The test checks in the scratchpad were lost overnight; they are now one file of 39 checks (reg.cjs) plus the render test, which needed one line changed for Node 22 (navigator is read-only there).
