-- Bill Compare: is the typed number a UBM bill ID? Gives its FDG ref (the
-- DSS bill ID) from the active bill record.
SELECT
    x.bill_meta_id AS bill_id,
    br.payload->'fdg'->>'ref' AS fdg_ref,
    (SELECT cs.name FROM bill_management_v2.customers_search cs WHERE cs.id = br.customer_id LIMIT 1) AS customer_name,
    TO_CHAR(br.statement_date, 'YYYY-MM-DD') AS statement_date
FROM bill_management_v2.bill_metas_bill_records x
JOIN bill_management_v2.bill_records br ON br.id = x.bill_record_id
WHERE x.bill_meta_id = {{ Number(this.params.billId) || 0 }}
  AND x.status = 'active'
LIMIT 5;
