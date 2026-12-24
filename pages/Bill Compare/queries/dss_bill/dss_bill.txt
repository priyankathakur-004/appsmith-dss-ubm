-- Bill Compare: the DSS bill header. The client, account, vendor and batch
-- rows come back whole as JSON so the page can read whichever columns they have.
SELECT TOP 1
    b.IdBill,
    b.IdBillBatch,
    b.IdBatch,
    b.IdClient,
    c.ClientName,
    b.IdClientAccount,
    b.IdVendor,
    v.VendorCode,
    b.IdBillStatus,
    b.InvoiceNumber,
    b.CustomerNumber,
    b.ControlCode,
    CONVERT(varchar(10), b.InvoiceDate, 23) AS InvoiceDate,
    CONVERT(varchar(10), b.DueDate, 23) AS DueDate,
    b.PreviousBalance,
    b.Payments,
    b.Adjustments,
    b.BalanceForward,
    b.Deposit,
    b.CurrentCharges1,
    b.CurrentCharges2,
    b.CurrentCharges3,
    b.Tax,
    b.Misc,
    b.LateFee,
    b.TotalDue,
    b.CurrentFilename,
    b.MeterCount,
    b.DataItemCount,
    CONVERT(varchar(19), b.CreatedOn, 120) AS CreatedOn,
    (SELECT TOP 1 x.* FROM dbo.Client x WHERE x.IdClient = b.IdClient FOR JSON PATH, WITHOUT_ARRAY_WRAPPER) AS ClientJson,
    (SELECT TOP 1 x.* FROM dbo.ClientAccount x WHERE x.IdClientAccount = b.IdClientAccount FOR JSON PATH, WITHOUT_ARRAY_WRAPPER) AS AccountJson,
    (SELECT TOP 1 x.* FROM dbo.Vendor x WHERE x.IdVendor = b.IdVendor FOR JSON PATH, WITHOUT_ARRAY_WRAPPER) AS VendorJson,
    (SELECT TOP 1 x.OriginalFileName, x.CurrentFileName FROM dbo.BillBatch x WHERE x.idBillBatch = b.IdBillBatch FOR JSON PATH, WITHOUT_ARRAY_WRAPPER) AS BatchJson
FROM dbo.Bill b
LEFT JOIN dbo.Client c ON c.IdClient = b.IdClient
LEFT JOIN dbo.Vendor v ON v.IdVendor = b.IdVendor
WHERE b.IdBill = {{ Number(this.params.idBill) || 0 }};
