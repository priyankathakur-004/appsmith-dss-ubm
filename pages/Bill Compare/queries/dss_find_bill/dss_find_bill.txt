-- Bill Compare: is the typed number a DSS bill (dbo.Bill.IdBill, the same
-- number UBM keeps as the FDG ref)? One row, or none.
SELECT TOP 1
    b.IdBill,
    c.ClientName,
    CONVERT(varchar(10), b.InvoiceDate, 23) AS InvoiceDate,
    b.TotalDue
FROM dbo.Bill b
LEFT JOIN dbo.Client c ON c.IdClient = b.IdClient
WHERE b.IdBill = {{ Number(this.params.idBill) || 0 }};
