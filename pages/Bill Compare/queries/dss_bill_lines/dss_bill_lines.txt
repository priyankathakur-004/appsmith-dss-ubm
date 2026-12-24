-- Bill Compare: the DSS bill's meters (dbo.BillLineItem) and their charge and
-- usage lines (dbo.BillService), with what each line is (dbo.ServiceItem) and
-- its unit. A meter with no lines still gives one row.
SELECT
    bli.IdBillLineItem,
    bli.Ordinal AS MeterOrdinal,
    bli.MeterReference,
    cli.MeterReference AS SetupMeterReference,
    bli.SPID,
    bli.ServiceAddress,
    cli.ServiceAddressZipCode,
    CAST(bli.Estimated AS int) AS Estimated,
    CONVERT(varchar(10), bli.ServiceStart, 23) AS ServiceStart,
    CONVERT(varchar(10), bli.ServiceEnd, 23) AS ServiceEnd,
    bli.DaysOfService,
    sv.DefaultDescription AS Commodity,
    cas.ServiceAccountNumber,
    bc.BillClass,
    bli.ID_RateCode,
    bs.IdBillService,
    bs.Ordinal AS LineOrdinal,
    bs.Caption,
    bs.Acutal AS ActualValue,
    bs.Billed,
    bs.Cost,
    si.IdServiceItem,
    si.ServiceItemDescription,
    sit.ServiceItemTypeDescription AS ItemType,
    sid.Designation,
    sic.Class AS ItemClass,
    u.Description AS Unit
FROM dbo.BillLineItem bli
LEFT JOIN dbo.BillService bs ON bs.IdBillLineItem = bli.IdBillLineItem AND ISNULL(bs.p_delete_me, 0) = 0
LEFT JOIN dbo.CASALineItem cli ON cli.IdCASALineItem = bli.IdCASALineItem
LEFT JOIN dbo.CAServiceAccount cas ON cas.IdCAServiceAccount = cli.IdCAServiceAccount
LEFT JOIN dbo.BillClass bc ON bc.Id_BillClass = cas.Id_BillClass
LEFT JOIN dbo.Service sv ON sv.IdService = cli.IdService
LEFT JOIN dbo.CASALService cs ON cs.IdCASALService = bs.idCASALService
LEFT JOIN dbo.ServiceItem si ON si.IdServiceItem = cs.IdServiceItem
LEFT JOIN dbo.ServiceItemType sit ON sit.idServiceItemType = si.idServiceItemType
LEFT JOIN dbo.ServiceItemDesignation sid ON sid.id_ServiceItemDesignation = si.id_ServiceItemDesignation
LEFT JOIN dbo.ServiceItemClass sic ON sic.id_ServiceItemClass = si.id_ServiceItemClass
LEFT JOIN dbo.Unit u ON u.IdUnit = COALESCE(bs.idUnit, cs.IdUnit)
WHERE bli.IdBill = {{ Number(this.params.idBill) || 0 }}
  AND ISNULL(bli.p_delete_me, 0) = 0
ORDER BY bli.Ordinal, bli.IdBillLineItem, bs.Ordinal, bs.IdBillService;
