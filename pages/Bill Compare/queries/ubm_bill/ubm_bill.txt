-- Bill Compare: one UBM bill: one row per line item of its active
-- bill record, with the bill and meter fields repeated on each row. A meter
-- with no line items still gives one row. Each bill-level lookup runs once
-- in its own CTE (CTEs are materialised here) and is joined to every row,
-- so the totals and address lookups are not repeated per line.
WITH b AS (
    SELECT
        x.bill_meta_id AS bill_id,
        br.id AS bill_record_id,
        br.customer_id,
        br.payload->'fdg'->>'ref' AS fdg_ref,
        br.payload->'fdg'->>'batch_id' AS fdg_batch_id,
        br.payload->'fdg'->>'client' AS fdg_client,
        br.payload->'fdg'->>'file' AS fdg_file,
        br.payload->'fdg'->>'vendor_id' AS fdg_vendor_id,
        br.vendor_code,
        br.client_account,
        br.invoice_number,
        TO_CHAR(br.statement_date, 'YYYY-MM-DD') AS statement_date,
        TO_CHAR(br.due_date, 'YYYY-MM-DD') AS due_date
    FROM bill_management_v2.bill_metas_bill_records x
    JOIN bill_management_v2.bill_records br ON br.id = x.bill_record_id
    WHERE x.bill_meta_id = {{ Number(this.params.billId) || 0 }}
      AND x.status = 'active'
    LIMIT 1
),
cs AS (
    SELECT cs.name FROM bill_management_v2.customers_search cs
    WHERE cs.id = (SELECT customer_id FROM b) LIMIT 1
),
v AS (
    SELECT cpv.name, cpv.provider_id::text AS provider_id
    FROM bill_management_v2.customers_providers_vendors cpv
    WHERE cpv.code = (SELECT vendor_code FROM b) AND cpv.customer_id = (SELECT customer_id FROM b)
    LIMIT 1
),
t AS (
    SELECT t.total_charges, t.prior_balance, t.total_amount
    FROM bill_management_v2.bills_total_amount_charges_prior t
    WHERE t.bill_id = {{ Number(this.params.billId) || 0 }}
    LIMIT 1
),
rec AS (
    SELECT rec.remittance_address::text AS remittance_address, rec.bill_to_address::text AS bill_to_address
    FROM bill_management_v2."records" rec
    WHERE rec.bill_id = {{ Number(this.params.billId) || 0 }}
    LIMIT 1
),
li AS (
    SELECT li.bill_item_id, li.description, li.code, li.category, li.usage, li.uom, li.charge, li.commodity
    FROM bill_management_v2.analytics_billing_line_items li
    WHERE li.bill_id = {{ Number(this.params.billId) || 0 }}
)
SELECT
    b.bill_id,
    b.bill_record_id,
    b.customer_id,
    cs.name AS customer_name,
    b.fdg_ref,
    b.fdg_batch_id,
    b.fdg_client,
    b.fdg_file,
    b.vendor_code,
    v.name AS vendor_name,
    COALESCE(v.provider_id, b.fdg_vendor_id) AS provider_vendor_id,
    b.client_account,
    b.invoice_number,
    b.statement_date,
    b.due_date,
    t.total_charges,
    t.prior_balance,
    t.total_amount,
    rec.remittance_address,
    rec.bill_to_address,
    bi.id AS bill_item_id,
    bi.commodity,
    bi.account_code,
    bi.meter_serial,
    bi.bill_type,
    bi.rate_code,
    TO_CHAR(bi.start_date, 'YYYY-MM-DD') AS start_date,
    TO_CHAR(bi.end_date, 'YYYY-MM-DD') AS end_date,
    bi.days_of_service,
    bi.estimated::text AS estimated,
    bi.service_address,
    bi.service_zip,
    bi.service_location,
    li.description,
    li.code,
    li.category,
    li.usage,
    li.uom,
    li.charge,
    li.commodity AS line_commodity
FROM b
LEFT JOIN cs ON true
LEFT JOIN v ON true
LEFT JOIN t ON true
LEFT JOIN rec ON true
JOIN bill_management_v2.bill_items bi ON bi.bill_record_id = b.bill_record_id
LEFT JOIN li ON li.bill_item_id = bi.id
ORDER BY bi.id, li.code, li.description
LIMIT 3000;
