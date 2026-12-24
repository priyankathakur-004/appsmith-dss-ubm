-- Bill Compare: the UBM bill(s) whose FDG ref is this DSS bill ID. The FDG ref
-- sits in the bill record's payload, so the search is narrowed to bills dated
-- within a few days of the DSS invoice date when that date is known.
SELECT
    x.bill_meta_id AS bill_id,
    br.payload->'fdg'->>'ref' AS fdg_ref,
    (SELECT cs.name FROM bill_management_v2.customers_search cs WHERE cs.id = br.customer_id LIMIT 1) AS customer_name,
    TO_CHAR(br.statement_date, 'YYYY-MM-DD') AS statement_date
FROM bill_management_v2.bill_records br
JOIN bill_management_v2.bill_metas_bill_records x ON x.bill_record_id = br.id AND x.status = 'active'
WHERE br.payload->'fdg'->>'ref' = '{{ String(Number(this.params.ref) || 0) }}'
  {{ this.params.from ? "AND br.statement_date BETWEEN '" + this.params.from + "' AND '" + this.params.to + "'" : "" }}
LIMIT 20;
