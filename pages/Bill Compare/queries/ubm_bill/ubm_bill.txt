-- Bill Compare: one UBM bill: one row per line item of its active
-- bill record, with the bill and meter fields repeated on each row. A meter
-- with no line items still gives one row. Totals and names are scalar lookups
-- so they never multiply the rows.
SELECT
    x.bill_meta_id AS bill_id,
    br.id AS bill_record_id,
    br.customer_id,
    (SELECT cs.name FROM bill_management_v2.customers_search cs WHERE cs.id = br.customer_id LIMIT 1) AS customer_name,
    br.payload->'fdg'->>'ref' AS fdg_ref,
    br.payload->'fdg'->>'batch_id' AS fdg_batch_id,
    br.payload->'fdg'->>'client' AS fdg_client,
    br.payload->'fdg'->>'file' AS fdg_file,
    br.vendor_code,
    (SELECT cpv.name FROM bill_management_v2.customers_providers_vendors cpv
      WHERE cpv.code = br.vendor_code AND cpv.customer_id = br.customer_id LIMIT 1) AS vendor_name,
    COALESCE(
      (SELECT cpv.provider_id::text FROM bill_management_v2.customers_providers_vendors cpv
        WHERE cpv.code = br.vendor_code AND cpv.customer_id = br.customer_id LIMIT 1),
      br.payload->'fdg'->>'vendor_id') AS provider_vendor_id,
    br.client_account,
    br.invoice_number,
    TO_CHAR(br.statement_date, 'YYYY-MM-DD') AS statement_date,
    TO_CHAR(br.due_date, 'YYYY-MM-DD') AS due_date,
    (SELECT t.total_charges FROM bill_management_v2.bills_total_amount_charges_prior t WHERE t.bill_id = x.bill_meta_id LIMIT 1) AS total_charges,
    (SELECT t.prior_balance FROM bill_management_v2.bills_total_amount_charges_prior t WHERE t.bill_id = x.bill_meta_id LIMIT 1) AS prior_balance,
    (SELECT t.total_amount FROM bill_management_v2.bills_total_amount_charges_prior t WHERE t.bill_id = x.bill_meta_id LIMIT 1) AS total_amount,
    (SELECT rec.remittance_address::text FROM bill_management_v2."records" rec WHERE rec.bill_id = x.bill_meta_id LIMIT 1) AS remittance_address,
    (SELECT rec.bill_to_address::text FROM bill_management_v2."records" rec WHERE rec.bill_id = x.bill_meta_id LIMIT 1) AS bill_to_address,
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
FROM bill_management_v2.bill_metas_bill_records x
JOIN bill_management_v2.bill_records br ON br.id = x.bill_record_id
JOIN bill_management_v2.bill_items bi ON bi.bill_record_id = br.id
LEFT JOIN bill_management_v2.analytics_billing_line_items li
    ON li.bill_item_id = bi.id AND li.bill_id = x.bill_meta_id
WHERE x.bill_meta_id = {{ Number(this.params.billId) || 0 }}
  AND x.status = 'active'
ORDER BY bi.id, li.code, li.description
LIMIT 3000;
