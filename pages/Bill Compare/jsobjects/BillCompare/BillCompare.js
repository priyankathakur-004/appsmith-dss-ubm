export default {
	// Bill Compare: one bill as UBM has it next to the same bill in DSS (FDG).
	// Type a UBM bill ID or a DSS bill ID (UBM keeps the DSS bill ID as the FDG
	// ref). The page loads both bills, pairs their meters by utility, groups the
	// lines on each side by the UBM code they should carry (the DSS line's item
	// is turned into a code with the DSS Prompt Support sheet), and flags what
	// does not match.

	// From the DSS Prompt Support sheet.
	// items: UBM items [description, code, type U / C / UC, category, FDG description]
	// ds: DSS item description (lower case) -> [DS code, designation, service type]
	// uom: commodity + unit pairs UBM supports, upper case without spaces
	mapping() {
		return {"items": [["Rate (Pear) (U)", "INFO_RATE", "U", "(DO NOT SHOW)", "PR - Rate (Pear)"], ["Commodity Charge (C)", "COM_CHARGE", "C", "Commodity Charges", "PR - Commodity Charge"], ["Discount (Supply) (C)", "COM_CHARGE", "C", "Commodity Charges", "PR - Discount (Supply)"], ["Base charge (C)", "CUSTOMERCHARGE", "C", "Customer Charges", "PR - Base charge"], ["Customer Charge (C)", "CUSTOMERCHARGE", "C", "Customer Charges", "PR - Customer Charge"], ["Account Level Fee (C)", "OTH_FEE", "C", "Other Charges", "PR - _ACCOUNTLevel Fee"], ["Account Level Charge (C)", "CHG_CHARGE", "C", "Other Charges", "PR - ACCOUNT Level Charge"], ["Adjustment (C)", "OTH_ADJUSTMENT", "C", "Other Charges", "PR - Adjustment"], ["Deposit (C)", "OTH_DEPOSIT", "C", "Other Charges", "PR - Deposit"], ["Deposit Interest (C)", "OTH_DEPOSITINT", "C", "Other Charges", "PR - Deposit Interest"], ["Deposit (C)", "OTH_FEE", "C", "Other Charges", "PR - Deposit"], ["Discount (Delivery) (C)", "OTH_CHARGE", "C", "Other Charges", "PR - Discount (Delivery)"], ["Energy Efficiency (C)", "OTH_PASSTHROUGH", "C", "Other Charges", "PR - Energy Efficiency"], ["Environmental (C)", "OTH_CHARGE", "C", "Other Charges", "PR - Environmental"], ["Facility Charge (C)", "CHG_FACILITYCHARGE", "C", "Other Charges", "PR - Facility Charge"], ["Fee (C)", "OTH_FEE", "C", "Other Charges", "PR - Fee"], ["Fire Charge (Non Water) (C)", "OTH_PASSTHROUGH", "C", "Other Charges", "PR - Fire Charge (Non Water)"], ["Franchise Fee (C)", "OTH_FEE", "C", "Other Charges", "PR - Franchise Fee"], ["Hydrants (C)", "OTH_FEE", "C", "Other Charges", "PR - Hydrants"], ["Meter Charge (C)", "OTH_METERRENTAL", "C", "Other Charges", "PR - Meter Charge"], ["Misc Adjustment Charge (C)", "CHG_CHARGE", "C", "Other Charges", "PR - Misc Adjustment Charge"], ["Non-Counted Charge (C)", "CHG_CHARGE", "C", "Other Charges", "PR - Non-Counted Charge"], ["Nuclear Decommissioning (C)", "OTH_FEE", "C", "Other Charges", "PR - Nuclear Decommissioning"], ["Other Charge (C)", "OTH_CHARGE", "C", "Other Charges", "PR - Other Charge"], ["Passthrough Charge (C)", "OTH_PASSTHROUGH", "C", "Other Charges", "PR - Passthrough Charge"], ["Penalty (C)", "OTH_PENALTY", "C", "Other Charges", "PR - Penalty"], ["Recovery Charge (C)", "OTH_CHARGE", "C", "Other Charges", "PR - Recovery Charge"], ["Rider Fee (C)", "OTH_RIDERFEE", "C", "Other Charges", "PR - Rider Fee"], ["Service Availability (C)", "OTH_CHARGE", "C", "Other Charges", "PR - Service Availability"], ["Storage Fee (C)", "OTH_FEE", "C", "Other Charges", "PR - Storage Fee"], ["Surcharge (C)", "OTH_PASSTHROUGH", "C", "Other Charges", "PR - Surcharge"], ["Late Fee (C)", "LATEFEE", "C", "Other Charges", "LateFee"], ["Corrections (C)", "OTH_CORR_CHARGE", "C", "Other Charges", "PR - Corrections"], ["Account Level Tax (C)", "TAX_TAX", "C", "Taxes", "PR - _ACCOUNT Level Tax"], ["Commodity Tax (C)", "TAX_TAX", "C", "Taxes", "PR - CommodityTax"], ["Tax (C)", "TAX_TAX", "C", "Taxes", "PR - Tax"], ["Tax - City (C)", "TAX_CITY", "C", "Taxes", "PR - Tax - City"], ["Tax - County (C)", "TAX_COUNTY", "C", "Taxes", "PR - Tax - County"], ["Tax - Federal (C)", "TAX_FEDERAL", "C", "Taxes", "PR - Tax - Federal"], ["Tax - GRT (Gross Rec USA) (C)", "TAX_GRT", "C", "Taxes", "PR - Tax - GRT (Gross Rec USA)"], ["Tax - HST (CANADA) (C)", "TAX_HST", "C", "Taxes", "PR - Tax - HST (CANADA)"], ["Tax - Local (C)", "TAX_LOCAL", "C", "Taxes", "PR - Tax - Local"], ["Tax - Municipal (C)", "TAX_MUNICIPAL", "C", "Taxes", "PR - Tax - Municipal"], ["Tax - State (C)", "TAX_STATE", "C", "Taxes", "PR - Tax - State"], ["Tax - Utility (C)", "TAX_UTILITY", "C", "Taxes", "PR - Tax - Utility"], ["TAX - PST (C)", "TAX_PST", "C", "Taxes", "PR - Tax - PST"], ["TAX - GST (C)", "TAX_GST", "C", "Taxes", "PR - Tax - GST"], ["Adjustment (UC)", "INFO_USE", "UC", "Usage Charges", "PR - Adjustment (UC)"], ["Commodity Adjustment (UC)", "INFO_GEN_USE", "UC", "Usage Charges", "PR - Commodity Adjustment (UC)"], ["Demand (UC)", "DEM_USE", "UC", "Usage Charges", "PR - Demand (UC)"], ["Demand - Billed (UC)", "BILLEDDEM_USE", "UC", "Usage Charges", "PR - Demand - Billed (UC)"], ["Demand - Billed Mid Peak (UC)", "BILLEDDEM_MIDPEAK", "UC", "Usage Charges", "PR - Demand - Billed Mid Peak (UC)"], ["Demand - Billed Off Peak (UC)", "BILLEDDEM_OFFPEAK", "UC", "Usage Charges", "PR - Demand - Billed Off Peak (UC)"], ["Demand - Billed On Peak (UC)", "BILLEDDEM_ONPEAK", "UC", "Usage Charges", "PR - Demand - Billed On Peak (UC)"], ["Demand - Billed Shoulder (UC)", "BILLEDDEM_SHDPEAK", "UC", "Usage Charges", "PR - Demand - Billed Shoulder (UC)"], ["Demand - Billed Super (UC)", "BILLEDDEM_SUPER", "UC", "Usage Charges", "PR - Demand - Billed Super (UC)"], ["Demand - Cost Rec Factor (UC)", "CRFDEM_USE", "UC", "Usage Charges", "PR - Demand - Cost Rec Factor (UC)"], ["Demand - Info (UC)", "INFO_DEMAND", "UC", "Usage Charges", "PR - Demand - Info (UC)"], ["Demand - Mid Peak/Low (UC)", "DEM_MIDPEAK", "UC", "Usage Charges", "PR - Demand - Mid Peak/Low (UC)"], ["Demand - Off Peak/Base (UC)", "DEM_OFFPEAK", "UC", "Usage Charges", "PR - Demand - Off Peak/Base (UC)"], ["Demand - On Peak/High (UC)", "DEM_ONPEAK", "UC", "Usage Charges", "PR - Demand - On Peak/High (UC)"], ["Demand - Super Peak/High (UC)", "DEM_SUPPEAK", "UC", "Usage Charges", "PR - Demand - Super Peak/High (UC)"], ["Demand - Super Off Peak (UC)", "DEM_SUPOFFPEAK", "UC", "Usage Charges", "PR - Demand - Super Off Pk (UC)"], ["Demand Charge (C)", "DEM_CHG", "C", "Usage Charges", "PR - Demand Charge"], ["Fuel Adjustment Charge (Cost) (C)", "CHG_FUELADJUSTCHARGE", "C", "Usage Charges", "PR - Fuel Adjustment Charge (Cost)"], ["General Usage Charge (C)", "CHG_CHARGE", "C", "Usage Charges", "PR - Charge"], ["Gen Billed Demand (UC)", "BILLEDGENDEM_USE", "UC", "Usage Charges", "PR - Gen Billed Demand (UC)"], ["Gen Demand (UC)", "GENDEM_USE", "UC", "Usage Charges", "PR - Gen Demand (UC)"], ["Gen Demand - INFO (UC)", "INFO_GENDEM_USE", "UC", "Usage Charges", "PR - Gen Demand - INFO (UC)"], ["Gen DEMAND - Mid Peak (UC)", "GENDEM_MIDPEAK", "UC", "Usage Charges", "PR - Gen DEMAND - Mid Peak (UC)"], ["Gen DEMAND - Off Peak (UC)", "GENDEM_OFFPEAK", "UC", "Usage Charges", "PR - Gen DEMAND - Off Peak (UC)"], ["Gen DEMAND - On Peak (UC)", "GENDEM_ONPEAK", "UC", "Usage Charges", "PR - Gen DEMAND - On Peak (UC)"], ["Generation (UC)", "GEN_USE", "UC", "Usage Charges", "PR - Generation (UC)"], ["Generation Adjustment (UC)", "INFO_GEN_USE", "UC", "Usage Charges", "PR - Generation Adjustment (UC)"], ["Generation - Mid/Interim (UC)", "GEN_MIDPEAK", "UC", "Usage Charges", "PR - Generation - Mid/Interim (UC)"], ["Generation - Off Peak (UC)", "GEN_OFFPEAK", "UC", "Usage Charges", "PR - Generation - Off Peak (UC)"], ["Generation - On Peak (UC)", "GEN_ONPEAK", "UC", "Usage Charges", "PR - Generation - On Peak (UC)"], ["Generation - Super Off Peak (UC)", "GEN_SUPOFFPEAK", "UC", "Usage Charges", "PR - Generation - Super Off Peak (UC)"], ["Generation - Super Peak (UC)", "GEN_SUPPEAK", "UC", "Usage Charges", "PR - Generation - Super Peak (UC)"], ["Generation - Shoulder (UC)", "GEN_SHDPEAK", "UC", "Usage Charges", "PR - Generation - Shoulder (UC)"], ["Generation Billed Use (UC)", "BILLEDGEN_USE", "UC", "Usage Charges", "PR - Generation Billed Use (UC)"], ["Co-Gen (UC)", "USE_COGEN", "UC", "Usage Charges", "PR - Co-Gen (UC)"], ["Power Factor (UC)", "POWERFACTOR", "UC", "Usage Charges", "PR - Power Factor (UC)"], ["React Use Mid/Low (UC)", "REACTUSE_MIDPEAK", "UC", "Usage Charges", "PR - React Use Mid/Low (UC)"], ["React Use Off/Base (UC)", "REACTUSE_OFFPK", "UC", "Usage Charges", "PR - React Use Off/Base (UC)"], ["React Use On/High (UC)", "REACTUSE_ONPK", "UC", "Usage Charges", "PR - React Use On/High (UC)"], ["Reactive Billed Dem (UC)", "BILLEDREACTDEM_USE", "UC", "Usage Charges", "PR - Reactive Billed Dem (UC)"], ["Reactive Dem - Off Peak/Base (UC)", "REACTDEM_OFFPK", "UC", "Usage Charges", "PR - Reactive Dem - Off Peak/Base (UC)"], ["Reactive Dem - On Peak/High (UC)", "REACTDEM_ONPK", "UC", "Usage Charges", "PR - Reactive Dem - On Peak/High (UC)"], ["Reactive Demand - kVar (UC)", "REACT_DEM", "UC", "Usage Charges", "PR - Reactive Demand - kVar (UC)"], ["Reactive Use - KVARH (UC)", "REACTUSE_USE", "UC", "Usage Charges", "PR - Reactive Use - KVARH (UC)"], ["USE (UC)", "USE_USE", "UC", "Usage Charges", "PR - USE (UC)"], ["Use - Billed (UC)", "BILLEDUSE_USE", "UC", "Usage Charges", "PR - Use - Billed (UC)"], ["Use - Billed Mid Peak (UC)", "BILLEDUSE_MIDPK", "UC", "Usage Charges", "PR - Use - Billed Mid Peak (UC)"], ["Use - Billed Off Peak (UC)", "BILLEDUSE_OFFPK", "UC", "Usage Charges", "PR - Use - Billed Off Peak (UC)"], ["Use - Billed On Peak (UC)", "BILLEDUSE_ONPK", "UC", "Usage Charges", "PR - Use - Billed On Peak (UC)"], ["Use - Billed Shoulder (UC)", "BILLEDUSE_SHDPK", "UC", "Usage Charges", "PR - Use - Billed Shoulder (UC)"], ["USE - Distribution (UC)", "USE_USE", "UC", "Usage Charges", "PR - USE - Distribution (UC)"], ["Use - Mid Peak/Low (UC)", "USE_MIDPEAK", "UC", "Usage Charges", "PR - Use - Mid Peak/Low (UC)"], ["Use - Off Peak/Base (UC)", "USE_OFFPEAK", "UC", "Usage Charges", "PR - Use - Off Peak/Base (UC)"], ["Use - On Peak/High (UC)", "USE_ONPEAK", "UC", "Usage Charges", "PR - Use - On Peak/High (UC)"], ["Use - Shoulder (UC)", "USE_SHDPEAK", "UC", "Usage Charges", "PR - Use - Shoulder (UC)"], ["Use - SuperPeak (UC)", "USE_SUPPEAK", "UC", "Usage Charges", "PR - Use - SuperPeak (UC)"], ["Use - SuperOffPeak (UC)", "USE_SUPOFFPEAK", "UC", "Usage Charges", "PR - Use - Super OffPeak (UC)"], ["Wellhead Old Do Not Use (UC)", "WELLHEADUSE", "UC", "Usage Charges", "PR - Wellhead_old (UC)"], ["Wellhead (UC)", "GEN_WELLHEAD_USE", "UC", "Usage Charges", "PR - Wellhead (UC)"], ["PRIOR READING (UC)", "PRIORREADING", "UC", "Usage Charges", "PR - Prior Reading"], ["CURRENT READING (UC)", "CURRENTREADING", "UC", "Usage Charges", "PR - Current Reading"], ["Demand (U)", "DEM_USE", "U", "Usage Information", "PR - Demand (U)"], ["Demand - Billed (U)", "BILLEDDEM_USE", "U", "Usage Information", "PR - Demand - Billed (U)"], ["Demand - Billed Mid Peak (U)", "BILLEDDEM_MIDPEAK", "U", "Usage Information", "PR - Demand - Billed Mid Peak (U)"], ["Demand - Billed Off Peak (U)", "BILLEDDEM_OFFPEAK", "U", "Usage Information", "PR - Demand - Billed Off Peak (U)"], ["Demand - Billed On Peak (U)", "BILLEDDEM_ONPEAK", "U", "Usage Information", "PR - Demand - Billed On Peak (U)"], ["Demand - Cost Rec Factor (U)", "CRFDEM_USE", "U", "Usage Information", "PR - Demand - Cost Rec Factor (U)"], ["Demand - Info (U)", "INFO_DEMAND", "U", "Usage Information", "PR - Demand - Info (U)"], ["Demand - Mid Peak (U)", "DEM_MIDPEAK", "U", "Usage Information", "PR - Demand - Mid Peak (U)"], ["Demand - Off Peak (U)", "DEM_OFFPEAK", "U", "Usage Information", "PR - Demand - Off Peak (U)"], ["Demand - On Peak (U)", "DEM_ONPEAK", "U", "Usage Information", "PR - Demand - On Peak (U)"], ["Demand - Shoulder (U)", "DEM_SHDPEAK", "U", "Usage Information", "PR - Demand - Shoulder (U)"], ["Demand - Super Off Peak (U)", "DEM_SUPOFFPEAK", "U", "Usage Information", "PR - Demand - Super Off Pk (U)"], ["Gen Billed Demand (U)", "BILLEDGENDEM_USE", "U", "Usage Information", "PR - Gen Billed Demand (U)"], ["Gen Demand (U)", "GENDEM_USE", "U", "Usage Information", "PR - Gen Demand (U)"], ["Gen Demand - INFO (U)", "INFO_GENDEM_USE", "U", "Usage Information", "PR - Gen Demand - INFO (U)"], ["Gen DEMAND - Mid Peak (U)", "GENDEM_MIDPEAK", "U", "Usage Information", "PR - Gen DEMAND - Mid Peak (U)"], ["Gen DEMAND - Off Peak (U)", "GENDEM_OFFPEAK", "U", "Usage Information", "PR - Gen DEMAND - Off Peak (U)"], ["Gen DEMAND - On Peak (U)", "GENDEM_ONPEAK", "U", "Usage Information", "PR - Gen DEMAND - On Peak (U)"], ["Generation (U)", "GEN_USE", "U", "Usage Information", "PR - Generation (U)"], ["Generation - Mid/Interim (U)", "GEN_MIDPEAK", "U", "Usage Information", "PR - Generation - Mid/Interim (U)"], ["Generation - Off Peak (U)", "GEN_OFFPEAK", "U", "Usage Information", "PR - Generation - Off Peak (U)"], ["Generation - On Peak (U)", "GEN_ONPEAK", "U", "Usage Information", "PR - Generation - On Peak (U)"], ["Generation - Super Off Peak (U)", "GEN_SUPOFFPEAK", "U", "Usage Information", "PR - Generation - Super Off Peak (U)"], ["Generation - Super Peak (U)", "GEN_SUPPEAK", "U", "Usage Information", "PR - Generation - Super Peak (U)"], ["Generation Billed Use (U)", "BILLEDGEN_USE", "U", "Usage Information", "PR - Generation Billed Use (U)"], ["Co-Gen (U)", "USE_COGEN", "U", "Usage Information", "PR - Co-Gen (U)"], ["Load Factor (U)", "LOADFACTOR", "U", "Usage Information", "PR - Load Factor (U)"], ["Power Factor (U)", "POWERFACTOR", "U", "Usage Information", "PR - Power Factor (U)"], ["React Use Mid/Low Peak (U)", "REACTUSE_MIDPK", "U", "Usage Information", "PR - React Use Mid/Low Peak (U)"], ["React Use Off/Base Peak (U)", "REACTUSE_OFFPK", "U", "Usage Information", "PR - React Use Off/Base Peak (U)"], ["React Use On/High Peak (U)", "REACTUSE_ONPK", "U", "Usage Information", "PR - React Use On/High Peak (U)"], ["Reactive Billed Dem (U)", "BILLEDREACTDEM_USE", "U", "Usage Information", "PR - Reactive Billed Dem (U)"], ["Reactive Dem - Off Peak (U)", "REACTDEM_OFFPK", "U", "Usage Information", "PR - Reactive Dem - Off Peak (U)"], ["Reactive Dem - On Peak (U)", "REACTDEM_ONPK", "U", "Usage Information", "PR - Reactive Dem - On Peak (U)"], ["Reactive Demand (U)", "REACT_DEM", "U", "Usage Information", "PR - Reactive Demand (U)"], ["Reactive Use - KVARH (U)", "REACTUSE_USE", "U", "Usage Information", "PR - Reactive Use - KVARH (U)"], ["USE (U)", "USE_USE", "U", "Usage Information", "PR - USE (U)"], ["Use - Billed (U)", "BILLEDUSE_USE", "U", "Usage Information", "PR - Use - Billed (U)"], ["Use - Billed Mid Peak (U)", "BILLEDUSE_MIDPK", "U", "Usage Information", "PR - Use - Billed Mid Peak (U)"], ["Use - Billed Off Peak (U)", "BILLEDUSE_OFFPK", "U", "Usage Information", "PR - Use - Billed Off Peak (U)"], ["Use - Billed On Peak (U)", "BILLEDUSE_ONPK", "U", "Usage Information", "PR - Use - Billed On Peak (U)"], ["Use - Informational (U)", "INFO_USE", "U", "Usage Information", "PR - Use - Informational (U)"], ["Use - Mid Peak (U)", "USE_MIDPEAK", "U", "Usage Information", "PR - Use - Mid Peak (U)"], ["Use - Off Peak (U)", "USE_OFFPEAK", "U", "Usage Information", "PR - Use - Off Peak (U)"], ["Use - On Peak (U)", "USE_ONPEAK", "U", "Usage Information", "PR - Use - On Peak (U)"], ["Use - Shoulder (U)", "USE_SHDPEAK", "U", "Usage Information", "PR - Use - Shoulder (U)"], ["Use - SuperPeak (U)", "USE_SUPPEAK", "U", "Usage Information", "PR - Use - SuperPeak (U)"], ["Use - SuperOffPeak (U)", "USE_SUPOFFPEAK", "U", "Usage Information", "PR - Use - Super OffPeak (U)"], ["Welhead Old Do Not Use (U)", "WELLHEADUSE", "U", "Usage Information", "PR - Welhead_old (U)"], ["Wellhead (U)", "GEN_WELLHEAD_USE", "U", "Usage Information", "PR - Wellhead (U)"], ["Pressure (U)", "PRESSURE", "U", "Usage Information", "Pressure"]], "ds": {"demand-billed mid peak (u)-pr": ["BILLEDDEM_MIDPEAK", "Demand", "Delivery"], "demand-billed off peak (u)-pr": ["BILLEDDEM_OFFPEAK", "Demand", "Delivery"], "demand-billed on peak (u)-pr": ["BILLEDDEM_ONPEAK", "Demand", "Delivery"], "demand-billed (u)-pr": ["BILLEDDEM_USE", "Demand", "Delivery"], "generation billed use (u)-pr": ["BILLEDGEN_USE", "Use", "Supply"], "use-billed mid peak (u)-pr": ["BILLEDUSE_MIDPK", "Use", "Delivery"], "use-billed off peak (u)-pr": ["BILLEDUSE_OFFPK", "Use", "Delivery"], "use-billed on peak (u)-pr": ["BILLEDUSE_ONPK", "Use", "Delivery"], "use-billed (u)-pr": ["BILLEDUSE_USE", "Use", "Delivery"], "demand-billed mid peak (uc)-pr": ["CHG_BILLEDDEM_MIDPEAK", "Demand", "Delivery"], "demand-billed off peak (uc)-pr": ["CHG_BILLEDDEM_OFFPEAK", "Demand", "Delivery"], "demand-billed on peak (uc)-pr": ["CHG_BILLEDDEM_ONPEAK", "Demand", "Delivery"], "demand-billed shoulder (uc)-pr": ["CHG_BILLEDDEM_SHDPEAK", "Demand", "Delivery"], "demand-billed super (uc)-pr": ["CHG_BILLEDDEM_SUPER", "Demand", "Delivery"], "demand-billed (uc)-pr": ["CHG_BILLEDDEM_USE", "Demand", "Delivery"], "generation billed use (uc)-pr": ["CHG_BILLEDGEN_USE", "Use", "Supply"], "reactive billed dem (uc)-pr": ["CHG_BILLEDREACTDEM_USE", "Reactive", "Delivery"], "use-billed mid peak (uc)-pr": ["CHG_BILLEDUSE_MIDPK", "Use", "Delivery"], "use-billed off peak (uc)-pr": ["CHG_BILLEDUSE_OFFPK", "Use", "Delivery"], "use-billed on peak (uc)-pr": ["CHG_BILLEDUSE_ONPK", "Use", "Delivery"], "use-billed shoulder (uc)-pr": ["CHG_BILLEDUSE_SHDPK", "Use", "Delivery"], "use-billed (uc)-pr": ["CHG_BILLEDUSE_USE", "Use", "Delivery"], "charge-pr": ["CHG_CHARGE", "Other", "Delivery"], "discount (delivery)-pr": ["CHG_CHARGE", "Discount", "Delivery"], "environmental-pr": ["CHG_CHARGE", "Other", "Delivery"], "misc adjustment charge-pr": ["CHG_CHARGE", "Other", "Delivery"], "non-counted charge-pr": ["CHG_CHARGE", "Other", "Delivery"], "recovery charge-pr": ["CHG_CHARGE", "Other", "Delivery"], "demand-cost rec factor (uc)-pr": ["CHG_CRFDEM_USE", "Demand", "Delivery"], "demand-mid peak/low (uc)-pr": ["CHG_DEM_MIDPEAK", "Demand", "Delivery"], "demand-off peak/base (uc)-pr": ["CHG_DEM_OFFPEAK", "Demand", "Delivery"], "demand-on peak/high (uc)-pr": ["CHG_DEM_ONPEAK", "Demand", "Delivery"], "demand-super off pk (uc)-pr": ["CHG_DEM_SUPOFFPEAK", "Demand", "Delivery"], "demand-super peak/high (uc)-pr": ["CHG_DEM_SUPPEAK", "Demand", "Delivery"], "demand (uc)-pr": ["CHG_DEM_USE", "Demand", "Delivery"], "facility charge-pr": ["CHG_FACILITYCHARGE", "Other", "Delivery"], "fuel adjustment charge (c)-pr": ["CHG_FUELADJUSTCHARGE", "Other", "Delivery"], "generation-mid/interim (uc)-pr": ["CHG_GEN_MIDPEAK", "Use", "Supply"], "generation-off peak (uc)-pr": ["CHG_GEN_OFFPEAK", "Use", "Supply"], "generation-on peak (uc)-pr": ["CHG_GEN_ONPEAK", "Use", "Supply"], "generation-shoulder (uc)-pr": ["CHG_GEN_SHDPEAK", "Use", "Supply"], "generation-super off peak (uc)-pr": ["CHG_GEN_SUPOFFPEAK", "Use", "Supply"], "generation (uc)-pr": ["CHG_GEN_USE", "Use", "Supply"], "wellhead (uc)-pr": ["CHG_GEN_WELLHEAD_USE", "Use", "Supply"], "gen demand-mid peak (uc)-pr": ["CHG_GENDEM_MIDPEAK", "Demand", "Supply"], "gen demand-off peak (uc)-pr": ["CHG_GENDEM_OFFPEAK", "Demand", "Supply"], "gen demand-on peak (uc)-pr": ["CHG_GENDEM_ONPEAK", "Demand", "Supply"], "gen demand (uc)-pr": ["CHG_GENDEM_USE", "Demand", "Supply"], "demand-info (uc)-pr": ["CHG_INFO_DEMAND", "Demand", "Delivery"], "commodity adjustment (uc)-pr": ["CHG_INFO_GEN_USE", "Use", "Supply"], "gen demand - info (uc)-pr": ["CHG_INFO_GENDEM_USE", "Demand", "Supply"], "adjustment (uc)-pr": ["CHG_INFO_USE", "Other", "Delivery"], "power factor (uc)-pr": ["CHG_POWERFACTOR", "Other", "Delivery"], "reactive demand-kvar (uc)-pr": ["CHG_REACT_DEM", "Reactive", "Delivery"], "reactive dem-off peak/base (uc)-pr": ["CHG_REACTDEM_OFFPK", "Reactive", "Delivery"], "reactive dem-on peak/high (uc)-pr": ["CHG_REACTDEM_ONPK", "Reactive", "Delivery"], "react use mid/low (uc)-pr": ["CHG_REACTUSE_MIDPEAK", "Reactive", "Delivery"], "react use off/base (uc)-pr": ["CHG_REACTUSE_OFFPK", "Reactive", "Delivery"], "react use on/high (uc)-pr": ["CHG_REACTUSE_ONPK", "Reactive", "Delivery"], "reactive use-kvarh (uc)-pr": ["CHG_REACTUSE_USE", "Reactive", "Delivery"], "generation-mid/interim (u)-pr": ["GEN_MIDPEAK", "Use", "Supply"], "generation-off peak (u)-pr": ["GEN_OFFPEAK", "Use", "Supply"], "generation-on peak (u)-pr": ["GEN_ONPEAK", "Use", "Supply"], "generation-super off peak (u)-pr": ["GEN_SUPOFFPEAK", "Use", "Supply"], "generation (u)-pr": ["GEN_USE", "Use", "Supply"], "wellhead (u)-pr": ["GEN_WELLHEAD_USE", "Use", "Supply"], "commodity charge-pr": ["COM_CHARGE", "Other", "Supply"], "discount (supply)-pr": ["COM_CHARGE", "Discount", "Supply"], "current reading-pr": ["CURRENTREADING", "Other", "Delivery"], "base charge-pr": ["CUSTOMERCHARGE", "Customer Charge", "Delivery"], "customer charge-pr": ["CUSTOMERCHARGE", "Customer Charge", "Delivery"], "service availability-pr": ["CUSTOMERCHARGE", "Customer Charge", "Delivery"], "demand charge-pr": ["DEM_CHG", "Demand", "Delivery"], "gen demand-mid peak (u)-pr": ["GENDEM_MIDPEAK", "Demand", "Supply"], "gen demand-off peak (u)-pr": ["GENDEM_OFFPEAK", "Demand", "Supply"], "gen demand-on peak (u)-pr": ["GENDEM_ONPEAK", "Demand", "Supply"], "demand-mid peak (u)-pr": ["DEM_MIDPEAK", "Demand", "Delivery"], "demand-off peak (u)-pr": ["DEM_OFFPEAK", "Demand", "Delivery"], "demand-on peak (u)-pr": ["DEM_ONPEAK", "Demand", "Delivery"], "demand-shoulder (u)-pr": ["DEM_SHDPEAK", "Demand", "Delivery"], "demand-super off pk (u)-pr": ["DEM_SUPOFFPEAK", "Demand", "Delivery"], "demand (u)-pr": ["DEM_USE", "Demand", "Delivery"], "gen demand (u)-pr": ["GENDEM_USE", "Demand", "Supply"], "demand-info (u)-pr": ["INFO_DEMAND", "Demand", "Delivery"], "gen demand - info (u)-pr": ["INFO_GENDEM_USE", "Demand", "Supply"], "use-informational (u)-pr": ["INFO_USE", "Use", "Delivery"], "late fee": ["LATEFEE", "Late Fee", "Delivery"], "load factor (u)-pr": ["LOADFACTOR", "Other", "Delivery"], "react use mid/low peak (u)-pr": ["MIDPKREACTIVEUSE", "Reactive", "Delivery"], "multiplier-pr": ["MULTIPLIER", "Other", "Delivery"], "react use off/base peak (u)-pr": ["OFFPKREACTIVEUSE", "Reactive", "Delivery"], "react use on/high peak (u)-pr": ["ONPKREACTIVEUSE", "Reactive", "Delivery"], "adjustment-pr": ["OTH_ADJUSTMENT", "Other", "Delivery"], "other charge-pr": ["OTH_CHARGE", "Other", "Delivery"], "corrections-pr": ["OTH_CORR_CHARGE", "Other", "Delivery"], "deposit-pr": ["OTH_DEPOSIT", "Other", "Delivery"], "deposit interest-pr": ["OTH_DEPOSITINT", "Other", "Delivery"], "fee-pr": ["OTH_FEE", "Other", "Delivery"], "franchise fee-pr": ["OTH_FEE", "Other", "Delivery"], "hydrants-pr": ["OTH_FEE", "Other", "Delivery"], "nuclear decommissioning-pr": ["OTH_FEE", "Other", "Delivery"], "storage fee-pr": ["OTH_FEE", "Other", "Delivery"], "meter charge-pr": ["OTH_METERRENTAL", "Other", "Delivery"], "energy efficiency-pr": ["OTH_PASSTHROUGH", "Other", "Delivery"], "fire charge (non water)-pr": ["OTH_PASSTHROUGH", "Other", "Delivery"], "passthrough charge-pr": ["OTH_PASSTHROUGH", "Other", "Delivery"], "surcharge-pr": ["OTH_PASSTHROUGH", "Other", "Delivery"], "penalty-pr": ["OTH_PENALTY", "Other", "Delivery"], "rider fee-pr": ["OTH_RIDERFEE", "Other", "Delivery"], "power factor (u)-pr": ["POWERFACTOR", "Other", "Delivery"], "prior reading-pr": ["PRIORREADING", "Other", "Delivery"], "reactive billed dem (u)-pr": ["REACTBILLEDDEM", "Reactive", "Delivery"], "reactive dem-off peak (u)-pr": ["REACTDEM_OFFPK", "Reactive", "Delivery"], "reactive dem-on peak (u)-pr": ["REACTDEM_ONPK", "Reactive", "Delivery"], "reactive demand (u)-pr": ["REACTIVEDEMAND", "Reactive", "Delivery"], "reactive use-kvarh (u)-pr": ["REACTUSE_USE", "Reactive", "Delivery"], "reading-pr": ["READING", "Other", "Delivery"], "tax-city-pr": ["TAX_CITY", "Tax", "Delivery"], "tax-county-pr": ["TAX_COUNTY", "Tax", "Delivery"], "tax-federal-pr": ["TAX_FEDERAL", "Tax", "Delivery"], "tax-grt (gross rec usa)-pr": ["TAX_GRT", "Tax", "Delivery"], "tax - gst-pr": ["TAX_GST", "Tax", "Delivery"], "tax-hst (canada)-pr": ["TAX_HST", "Tax", "Delivery"], "tax-local-pr": ["TAX_LOCAL", "Tax", "Delivery"], "tax-municipal-pr": ["TAX_MUNICIPAL", "Tax", "Delivery"], "tax - pst-pr": ["TAX_PST", "Tax", "Delivery"], "tax-state-pr": ["TAX_STATE", "Tax", "Delivery"], "commoditytax-pr": ["TAX_TAX", "Tax", "Supply"], "tax-pr": ["TAX_TAX", "Tax", "Delivery"], "tax-utility-pr": ["TAX_UTILITY", "Tax", "Delivery"], "co-gen (uc)-pr": ["CHG_USE_COGEN", "Use", "Delivery"], "use-mid peak/low (uc)-pr": ["CHG_USE_MIDPEAK", "Use", "Delivery"], "use-off peak/base (uc)-pr": ["CHG_USE_OFFPEAK", "Use", "Delivery"], "use-on peak/high (uc)-pr": ["CHG_USE_ONPEAK", "Use", "Delivery"], "use-shoulder (uc)-pr": ["CHG_USE_SHDPEAK", "Use", "Delivery"], "use-super offpeak (uc)-pr": ["CHG_USE_SUPOFFPEAK", "Use", "Delivery"], "use-superpeak (uc)-pr": ["CHG_USE_SUPPEAK", "Use", "Delivery"], "use (uc)-pr": ["CHG_USE_USE", "Use", "Delivery"], "use-distribution (uc)-pr": ["CHG_USE_USE", "Use", "Delivery"], "co-gen (u)-pr": ["USE_COGEN", "Use", "Delivery"], "use-mid peak (u)-pr": ["USE_MIDPEAK", "Use", "Delivery"], "use-off peak (u)-pr": ["USE_OFFPEAK", "Use", "Delivery"], "use-on peak (u)-pr": ["USE_ONPEAK", "Use", "Delivery"], "use-shoulder (u)-pr": ["USE_SHDPEAK", "Use", "Delivery"], "use-super offpeak (u)-pr": ["USE_SUPOFFPEAK", "Use", "Delivery"], "use-superpeak (u)-pr": ["USE_SUPPEAK", "Use", "Delivery"], "use (u)-pr": ["USE_USE", "Use", "Delivery"]}, "uom": ["CABLEUNIT", "CARBONDIOXIDECL", "CARBONDIOXIDELBS", "CHILLEDWATERTON", "CHILLEDWATERTONHR", "DIESELGAL", "ELECTRICBLOCK", "ELECTRICGJ", "ELECTRICKVAH", "ELECTRICKWH", "ELECTRICMKW", "ELECTRICMWH", "FIREPROTECTIONCCF", "FIREPROTECTIONCF", "FIREPROTECTIONCUBICM", "FIREPROTECTIONGAL", "FIREPROTECTIONHGAL", "FIREPROTECTIONKGAL", "FUELCELLKWH", "HOTWATERTHERM", "INTERNETMB", "IRRIGATIONCCF", "IRRIGATIONCF", "IRRIGATIONCGAL", "IRRIGATIONCUBICM", "IRRIGATIONGAL", "IRRIGATIONHGAL", "IRRIGATIONKGAL", "IRRIGATIONMCF", "LIGHTINGKWH", "LIGHTINGLAMPS", "NATURALGASBTU", "NATURALGASCCF", "NATURALGASCF", "NATURALGASCUBICM", "NATURALGASDKTHM", "NATURALGASGJ", "NATURALGASMBTU", "NATURALGASMCF", "NATURALGASMMBTU", "NATURALGASTHERM", "NG_COGENTHERM", "NITROGENCCF", "NITROGENCF", "NITROGENCL", "NITROGENGAL", "OIL2GAL", "OIL4GAL", "OIL6GAL", "OTHERKWH", "OXYGENGAL", "PROPANECL", "PROPANEGAL", "PROPANELITRES", "REFUSECUBICYARD", "REFUSEGAL", "REFUSELBS", "REFUSETON", "ROLLOFFTRASHLBS", "ROLLOFFTRASHTON", "SEWER10CF", "SEWER10GAL", "SEWERCCF", "SEWERCF", "SEWERCGAL", "SEWERCUBICM", "SEWERDCF", "SEWERDGAL", "SEWEREDU", "SEWERGAL", "SEWERHGAL", "SEWERKGAL", "SEWERLBS", "SEWERMCF", "SOLARPVKWH", "SOLARPVMWH", "STEAMLBS", "STEAMMLBS", "STEAMMMBTU", "STORMDRAINN/A", "STORMWATERCCF", "STORMWATERERU", "STORMWATERGAL", "STORMWATERKGAL", "STORMWATERSQFEET", "TELEPHONECALLS", "TELEPHONEMIN", "TRASHLBS", "TRASHTON", "UNLEADEDFUELGAL", "UTILITYGASCL", "VALETTRASHLBS", "VALETTRASHTON", "WATER10CF", "WATER10GAL", "WATERCCF", "WATERCF", "WATERCGAL", "WATERCUBICM", "WATERDCF", "WATERDGAL", "WATERGAL", "WATERHGAL", "WATERKGAL", "WATERMCF"]};
	},

	// DS codes the sheet spells differently from the UBM code (reactive items).
	// Inferred from the UBM item names; extend when a new one shows up.
	aliases() {
		return {
			MIDPKREACTIVEUSE: 'REACTUSE_MIDPK',
			OFFPKREACTIVEUSE: 'REACTUSE_OFFPK',
			ONPKREACTIVEUSE: 'REACTUSE_ONPK',
			REACTBILLEDDEM: 'BILLEDREACTDEM_USE',
			REACTIVEDEMAND: 'REACT_DEM'
		};
	},

	// DS codes for meter data that DSS keeps as lines and UBM does not (reads,
	// multipliers). A DSS line with one of these is shown with a note, not flagged.
	infoCodes() {
		return { MULTIPLIER: 'meter multiplier', READING: 'meter reading' };
	},

	initPage() {
		if (appsmith.URL.queryParams.batch) return;
		const q = appsmith.URL.queryParams.bill_id || appsmith.URL.queryParams.q;
		if (q) this.lookup(String(q));
	},

	// The query's run function, taken before the first await: Appsmith re-evaluates the page
	// while an async function waits, and a later lookup of .run can come back empty.
	_runner(query) {
		const fn = query && query.run;
		if (typeof fn !== 'function') return () => { throw new Error('The page is still loading. Wait a moment and try again.'); };
		return fn.bind(query);
	},

	_friendly(e) {
		const m = String((e && e.message) || e || '');
		if (/timed out|statement timeout|canceling statement|could not connect to our servers/i.test(m))
			return 'The search took too long. Try the UBM bill ID instead.';
		return m.slice(0, 400) || 'Something went wrong.';
	},

	_runners() {
		return {
			ubmById: this._runner(ubm_find_by_id),
			ubmByRef: this._runner(ubm_find_by_ref),
			ubmBill: this._runner(ubm_bill),
			dssFind: this._runner(dss_find_bill),
			dssBill: this._runner(dss_bill),
			dssLines: this._runner(dss_bill_lines)
		};
	},

	// A number can be a UBM bill ID, a DSS bill ID, or both: both are looked up.
	async lookup(q) {
		const R = this._runners();
		const text = String(q || '').trim();
		if (!/^\d{1,12}$/.test(text)) return storeValue('bcResult', { q: text, error: 'Type a UBM bill ID or a DSS bill ID (numbers only).' }, false);
		const n = Number(text);
		await storeValue('bcResult', { loading: true, q: text }, false);
		try {
			const ubm = (await R.ubmById({ billId: n })) || [];
			const dss = (await R.dssFind({ idBill: n })) || [];
			const options = [];
			if (ubm.length) options.push({ side: 'ubm', billId: n, fdgRef: ubm[0].fdg_ref, customer: ubm[0].customer_name, date: ubm[0].statement_date });
			if (dss.length) options.push({ side: 'dss', idBill: n, customer: dss[0].ClientName, date: dss[0].InvoiceDate });
			if (!options.length) return storeValue('bcResult', { q: text, error: 'No UBM bill or DSS bill has the ID ' + text + '.' }, false);
			if (options.length > 1) return storeValue('bcResult', { q: text, options: options }, false);
			await this._open(R, options[0], text);
		} catch (e) {
			await storeValue('bcResult', { q: text, error: this._friendly(e) }, false);
		}
	},

	// Opens one side when the number matched both a UBM bill and a DSS bill.
	async choose(opt) {
		const R = this._runners();
		const text = String((opt && (opt.billId || opt.idBill)) || '');
		if (!opt || !text) return;
		await storeValue('bcResult', { loading: true, q: text }, false);
		try {
			await this._open(R, opt, text);
		} catch (e) {
			await storeValue('bcResult', { q: text, error: this._friendly(e) }, false);
		}
	},

	_day(iso, add) {
		const d = new Date(iso + 'T00:00:00Z');
		if (isNaN(d.getTime())) return '';
		d.setUTCDate(d.getUTCDate() + add);
		return d.toISOString().slice(0, 10);
	},

	// Finds the other side of the bill, then loads both.
	async _open(R, opt, q) {
		const res = await this._load(R, opt);
		await storeValue('bcResult', Object.assign(res, { q: q }), false);
	},

	// Finds the other side of the bill, loads both and compares them.
	async _load(R, opt) {
		let billId = 0, idBill = 0, note = '';
		if (opt.side === 'ubm') {
			billId = Number(opt.billId);
			idBill = Number(opt.fdgRef) || 0;
			if (!idBill) note = 'This UBM bill has no FDG ref, so there is no DSS bill to compare with.';
		} else {
			idBill = Number(opt.idBill);
			const dt = /^\d{4}-\d{2}-\d{2}$/.test(String(opt.date || '')) ? opt.date : '';
			const hits = (await R.ubmByRef(dt ? { ref: idBill, from: this._day(dt, -7), to: this._day(dt, 7) } : { ref: idBill })) || [];
			if (hits.length) billId = Number(hits[0].bill_id);
			if (hits.length > 1) note = hits.length + ' UBM bills carry this FDG ref; showing ' + billId + '.';
			if (!hits.length) note = 'No UBM bill dated near this DSS bill carries it as its FDG ref.';
		}
		const ubmRows = billId ? ((await R.ubmBill({ billId: billId })) || []) : [];
		const dssHead = idBill ? (((await R.dssBill({ idBill: idBill })) || [])[0] || null) : null;
		const dssRows = dssHead ? ((await R.dssLines({ idBill: idBill })) || []) : [];
		if (idBill && !dssHead && !note) note = 'The FDG ref ' + idBill + ' is not a bill in DSS.';
		const res = this._compare(ubmRows, dssHead, dssRows);
		return Object.assign(res, { note: note, from: opt.side });
	},

	// ---- batch mode (?batch=1): the widget sends one bill at a time, so each call stays
	// well inside the JS timeout; results collect in the store and export as CSV ----

	async batchReset() {
		await storeValue('bcBatch', [], false);
	},

	async batchOne(id) {
		const R = this._runners();
		const n = Number(id), t0 = Date.now();
		let row;
		try {
			const ubm = (await R.ubmById({ billId: n })) || [];
			let opt = null;
			if (ubm.length) opt = { side: 'ubm', billId: n, fdgRef: ubm[0].fdg_ref };
			else {
				const dss = (await R.dssFind({ idBill: n })) || [];
				if (dss.length) opt = { side: 'dss', idBill: n, date: dss[0].InvoiceDate };
			}
			row = opt ? this._batchRow(n, await this._load(R, opt), Date.now() - t0, '')
				: this._batchRow(n, null, Date.now() - t0, 'Not a UBM or DSS bill');
		} catch (e) {
			row = this._batchRow(n, null, Date.now() - t0, this._friendly(e));
		}
		const list = (appsmith.store.bcBatch || []).filter(r => r.id !== n).concat([row]);
		await storeValue('bcBatch', list, false);
		return row;
	},

	// One bill's result as flat lists of what differs and what was noted.
	_batchRow(id, res, ms, err) {
		if (!res) return { id: id, error: err, ms: ms, fields: [], groups: [], notes: [] };
		const bad = f => this._bad(f.status);
		const fv = f => f.code + ': ' + (f.ubm === null ? '-' : f.ubm) + ' | ' + (f.dss === null ? '-' : f.dss);
		const fields = res.billFields.filter(bad).map(fv), groups = [], notes = [];
		if (res.note) notes.push(res.note);
		if (res.noUbmLines) notes.push('UBM has no lines');
		res.billFields.filter(f => f.note || f.status === 'close').forEach(f => notes.push(fv(f) + ' (' + f.status + (f.note ? '; ' + f.note : '') + ')'));
		res.meters.forEach(m => {
			const t = m.title || 'meter';
			m.fields.filter(bad).forEach(f => fields.push(t + ' / ' + fv(f)));
			m.fields.filter(f => f.status === 'close' || f.status === 'dss_auto').forEach(f => notes.push(t + ' / ' + fv(f) + ' (' + f.status + ')'));
			if (m.note) notes.push(t + ': ' + m.note);
			m.groups.forEach(g => {
				const d = (g.code || '(no code)') + ' [' + (g.ubmDescs.join('/') || '-') + ' vs ' + (g.dssDescs.join('/') || '-') + '] use ' +
					g.ubmUsage + '/' + g.dssUsage + ' ' + (g.ubmUnits.join('/') || '-') + '/' + (g.dssUnits.join('/') || '-') + ' chg ' + g.ubmCharge + '/' + g.dssCharge;
				if (g.issues.length && !res.noUbmLines && res.hasUbm && res.hasDss) groups.push(t + ' / ' + d + ': ' + g.issues.join('; '));
				if (g.notes.length) notes.push(t + ' / ' + d + ': ' + g.notes.join('; '));
			});
		});
		return { id: id, ubm: res.billId, dss: res.idBill, customer: res.customer, vendor: res.vendor, linesU: res.lineCountU, linesD: res.lineCountD,
			meters: res.meters.length, unpaired: res.unpairedMeters, fieldDiffs: res.fieldDiffs, groupDiffs: res.groupDiffs,
			fields: fields, groups: groups, notes: notes, ms: ms, error: '' };
	},

	batchCsv() {
		const rows = appsmith.store.bcBatch || [];
		const q = v => '"' + String(v === null || v === undefined ? '' : v).split('"').join('""') + '"';
		const cols = ['id', 'ubm', 'dss', 'customer', 'vendor', 'linesU', 'linesD', 'meters', 'unpaired', 'fieldDiffs', 'groupDiffs', 'fields', 'groups', 'notes', 'error', 'ms'];
		return [cols.join(',')].concat(rows.map(r => cols.map(c => q(Array.isArray(r[c]) ? r[c].join(' || ') : r[c])).join(','))).join('\n');
	},

	_val(x) {
		if (x === null || x === undefined) return '';
		return String(x).trim();
	},

	_json(s) {
		if (!s) return {};
		if (typeof s === 'object') return s;
		try { return JSON.parse(s); } catch (e) { return {}; }
	},

	// First non-empty value among the keys a JSON row might use.
	_pick(obj, keys) {
		for (let i = 0; i < keys.length; i++) {
			const v = obj[keys[i]];
			if (v !== null && v !== undefined && String(v).trim() !== '') return String(v).trim();
		}
		return '';
	},

	_norm(s) {
		return String(s || '').toLowerCase().split('').filter(ch => /[a-z0-9]/.test(ch)).join('');
	},

	// Compares two values of one field: 'same', 'diff', 'ubm_empty', 'dss_empty',
	// 'both_empty' or 'no_dss' (DSS has no such field).
	_status(kind, u, d) {
		if (d === null) return 'no_dss';
		if (u === null) return 'no_ubm';
		if (!u && !d) return 'both_empty';
		// an empty amount and 0 are the same amount
		if (kind === 'money' && (!u || !d) && Number(u || d) === 0) return 'same';
		if (!u) return 'ubm_empty';
		if (!d) return 'dss_empty';
		if (kind === 'money' || kind === 'number') {
			const a = Number(u), b = Number(d);
			if (!isNaN(a) && !isNaN(b)) return Math.abs(a - b) <= (kind === 'money' ? 0.01 : 0.0001 * Math.max(1, Math.abs(b))) ? 'same' : 'diff';
		}
		// one system may add the town or unit after the street: 3809 LEVEE CIR E and 3809 LEVEE CIR E HLTS
		if (kind === 'address') {
			// ROAD and RD, STREET and ST, and so on, are one word
			const ab = { road: 'rd', street: 'st', avenue: 'ave', av: 'ave', boulevard: 'blvd', drive: 'dr', lane: 'ln', court: 'ct', place: 'pl', parkway: 'pkwy', highway: 'hwy', circle: 'cir', suite: 'ste', north: 'n', south: 's', east: 'e', west: 'w', terrace: 'ter', square: 'sq' };
			const st = x => String(x).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).map(t => ab[t] || t).join('');
			const a = st(u), b = st(d);
			return a === b ? 'same' : a.indexOf(b) === 0 || b.indexOf(a) === 0 ? 'close' : 'diff';
		}
		// vendor codes: one system may add to the other's code (BLACKHILLS and BLACKHILLSENERGY)
		if (kind === 'code') {
			const a = this._norm(u), b = this._norm(d);
			return a === b ? 'same' : Math.min(a.length, b.length) >= 3 && (a.indexOf(b) === 0 || b.indexOf(a) === 0) ? 'close' : 'diff';
		}
		if (kind === 'name') {
			if (this._norm(u) === this._norm(d)) return 'same';
			// Columbia Gas of Ohio-4629 (E-S)+1 and Columbia Gas of Ohio-4629: same first word,
			// and no number on one side that the other lacks (Evergy-219915 and Evergy-219089 differ)
			const w = x => String(x).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
			const num = x => w(x).filter(t => /^\d{3,}$/.test(t));
			const nu = num(u), nd = num(d);
			const clash = nu.length && nd.length && !nu.some(t => nd.indexOf(t) >= 0);
			if (clash) return 'diff';
			const words = x => w(x).filter(t => !/^\d+$/.test(t) && ['of', 'the', 'inc', 'llc', 'co', 'es', 'e', 's'].indexOf(t) < 0);
			const wu = words(u), wd = words(d), short = wu.length <= wd.length ? wu : wd, long = short === wu ? wd : wu;
			// City of Northampton and Northampton, City of-4121; Blue Grass Energy and BGE
			const sameWords = short.length && short.every(t => long.indexOf(t) >= 0);
			const acro = x => x.map(t => t.charAt(0)).join('');
			const acronym = (wu.length === 1 && wu[0] === acro(wd)) || (wd.length === 1 && wd[0] === acro(wu));
			// Con Edison and ConEdison: the same words written with or without spaces
			const joined = wu.join('') === wd.join('');
			return w(u)[0] === w(d)[0] || sameWords || acronym || joined ? 'close' : 'diff';
		}
		if (kind === 'bool') {
			const t = x => ['1', 'true', 't', 'yes', 'y'].indexOf(String(x).toLowerCase()) >= 0;
			return t(u) === t(d) ? 'same' : 'diff';
		}
		if (kind === 'account') {
			const a = this._norm(u), b = this._norm(d);
			if (a === b) return 'same';
			const tail = (x, y) => x.length >= 6 && y.length >= 6 && x.slice(-6) === y.slice(-6);
			// DSS marks some accounts with a suffix, e.g. 52385-52063_SUPPLY
			const ba = this._acctBase(u), bb = this._acctBase(d);
			// one side adds a check digit: 6264167325 and 6264167325-6
			const check = ba.length >= 6 && bb.length >= 6 && Math.abs(ba.length - bb.length) <= 2 && /^\d+$/.test(ba + bb) && (ba.indexOf(bb) === 0 || bb.indexOf(ba) === 0);
			return tail(a, b) || (ba && ba === bb) || check ? 'close' : 'diff';
		}
		return this._norm(u) === this._norm(d) ? 'same' : 'diff';
	},

	// The same utility under another name: UBM may file street lighting as LIGHTING, DSS as ELECTRIC.
	_sameUtility(a, b) {
		const x = this._norm(a), y = this._norm(b);
		if (x === y) return 2;
		const elec = ['electric', 'electricity', 'lighting', 'streetlighting', 'outdoorlighting', 'streetlight', 'streetlights'];
		return x && y && elec.indexOf(x) >= 0 && elec.indexOf(y) >= 0 ? 1 : 0;
	},

	// An account without a DSS suffix such as _SUPPLY, _SUPPLY ONLY, " - DISTRIBUTION" or " DISTRIBUTION".
	_acctBase(x) {
		return this._norm(String(x || '').replace(/\s*[_-]\s*[A-Za-z][A-Za-z _]*$/, '')
			.replace(/\s+(supply|distribution|dist|delivery|full service|electric|gas)( only)?$/i, ''));
	},

	_field(code, label, kind, u, d) {
		// amounts kept as floating point in UBM (1580.0078192947478) are shown to the cent
		const cents = v => kind === 'money' && v !== '' && this._num(v) && /\.\d{3,}/.test(v) ? String(Math.round(Number(v) * 100) / 100) : v;
		const ubm = u === null ? null : cents(this._val(u));
		const dss = d === null ? null : cents(this._val(d));
		return { code: code, label: label, kind: kind, ubm: ubm, dss: dss, status: this._status(kind, ubm, dss) };
	},

	// UBM's current charges can be DSS's total due less previous balance (adjustments
	// and credits included) rather than DSS's CurrentCharges1-3; either counts as a match.
	_currentCharges(u, h, cur) {
		const f = this._field('INFO_COST', 'Current charges', 'money', u.total_charges, h && cur !== null ? cur : '');
		if (!h || f.status !== 'diff') return f;
		const n = x => x === null || x === undefined || x === '' || isNaN(Number(x)) ? null : Number(x);
		const td = n(h.TotalDue), ub = n(u.total_charges);
		if (td === null || ub === null) return f;
		const alts = [[td - (n(h.PreviousBalance) || 0), 'total due less previous balance']];
		if (n(h.BalanceForward) !== null) alts.push([td - n(h.BalanceForward), 'total due less balance forward']);
		const hit = alts.find(a => Math.abs(a[0] - ub) <= 0.01);
		if (!hit) return f;
		return Object.assign(f, { dss: (Math.round(hit[0] * 100) / 100).toFixed(2), status: 'same',
			note: 'DSS ' + hit[1] + '; DSS current charges are ' + (cur === null ? 'empty' : Number(cur).toFixed(2)) });
	},

	_billFields(u, h) {
		const c = this._json(h && h.ClientJson), a = this._json(h && h.AccountJson), v = this._json(h && h.VendorJson), b = this._json(h && h.BatchJson);
		// null means DSS has the field but it is empty; only the literal null passed below means DSS has no such field
		const d = (x) => h && x !== null && x !== undefined ? x : '';
		const sum = h ? ['CurrentCharges1', 'CurrentCharges2', 'CurrentCharges3']
			.map(k => h[k]).filter(x => x !== null && x !== undefined && x !== '').reduce((s, x) => s + Number(x), 0) : 0;
		const hasCur = h && ['CurrentCharges1', 'CurrentCharges2', 'CurrentCharges3'].some(k => h[k] !== null && h[k] !== undefined && h[k] !== '');
		return this._balanceNotes([
			this._field('*Bill Reference', 'FDG ref / DSS bill ID', 'text', u.fdg_ref, d(h && h.IdBill)),
			this._field('*ClientID', 'FDG client', 'text', u.fdg_client, d(this._clientCode(c, u.fdg_client))),
			this._field('*ORIGINAL FILE NAME', 'Original file name', 'text', u.fdg_file, d(this._pick(b, ['OriginalFileName', 'CurrentFileName']) || (h && h.CurrentFilename))),
			this._field('REMITNAME', 'Vendor', 'name', u.vendor_name, d(this._pick(v, ['VendorName', 'Name', 'Vendor', 'Description']))),
			this._field('VENDORCODE', 'Vendor code', 'code', u.vendor_code, d(h && h.VendorCode)),
			this._field('CLIENTACCOUNT', 'Billing account', 'account', u.client_account, d(this._pick(a, ['AccountNumber', 'ClientAccountNumber', 'AccountNumberRaw', 'Number', 'AccountCode']))),
			this._field('INVOICENUMBER', 'Invoice number', 'text', u.invoice_number, d(h && h.InvoiceNumber)),
			this._field('STATEMENTDATE', 'Invoice date', 'date', u.statement_date, d(h && h.InvoiceDate)),
			this._field('DUEDATE', 'Due date', 'date', u.due_date, d(h && h.DueDate)),
			this._currentCharges(u, h, hasCur ? sum : null),
			this._field('PRIORBALANCE', 'Past due / previous balance', 'money', u.prior_balance, d(h && h.PreviousBalance)),
			this._field('TOTALPAYAMOUNT', 'Total amount due', 'money', u.total_amount, d(h && h.TotalDue)),
			this._field('CONTROLCODE', 'Control code', 'text', null, d(h && h.ControlCode)),
			this._field('REMITADDRESS', 'Remittance address', 'text', this._addr(u.remittance_address), null),
			this._field('BILLTOADDRESS', 'Bill-to address', 'text', this._addr(u.bill_to_address), null)
		]);
	},

	// Says why the totals differ when the previous balance explains it; they stay flagged.
	_balanceNotes(fs) {
		const f = c => fs.find(x => x.code === c), n = x => this._num(x) ? Number(x) : 0;
		const prev = f('PRIORBALANCE'), tot = f('TOTALPAYAMOUNT'), cur = f('INFO_COST');
		const dPrev = n(prev.dss) - n(prev.ubm);
		if (prev.status === 'diff' && Math.abs(dPrev) > 0.01) {
			if (tot.status === 'diff' && Math.abs(n(tot.dss) - n(tot.ubm) - dPrev) <= 0.01)
				tot.note = 'Differs only by the previous balance';
			if (cur.status === 'diff' && Math.abs(n(cur.dss) + n(prev.dss) - n(cur.ubm) - n(prev.ubm)) <= 0.01)
				cur.note = 'UBM current charges include the previous balance DSS shows apart';
		}
		return fs;
	},

	// The DSS client row's value that matches the UBM FDG client, or its likeliest code column.
	_clientCode(c, ubmValue) {
		const want = this._norm(ubmValue);
		const keys = Object.keys(c || {});
		const hit = keys.find(k => want && this._norm(c[k]) === want);
		if (hit) return String(c[hit]);
		return this._pick(c || {}, ['ClientCode', 'Code', 'ClientID', 'ClientId', 'ShortName', 'ClientName', 'IdClient']);
	},

	// A Postgres record as text, e.g. ("PO Box 1",,,Pensacola,FL,32523,), as one line.
	_addr(s) {
		const t = String(s || '').trim();
		if (t.charAt(0) !== '(' || t.charAt(t.length - 1) !== ')') return t;
		const parts = [];
		let cur = '', q = false;
		const body = t.slice(1, -1);
		for (let i = 0; i < body.length; i++) {
			const ch = body.charAt(i);
			if (ch === '"') { if (q && body.charAt(i + 1) === '"') { cur += '"'; i++; } else q = !q; }
			else if (ch === ',' && !q) { parts.push(cur.trim()); cur = ''; }
			else cur += ch;
		}
		parts.push(cur.trim());
		return parts.filter(Boolean).join(', ');
	},

	// Meter: a DSS placeholder meter matches if UBM carries any of its candidates.
	_meterField(u, d) {
		const um = u ? u.meter_serial : '';
		if (!d || !d.autoMeter) return this._field('METERSERIAL', 'Meter', 'account', um, d ? d.MeterReference : '');
		const cands = d.meterCands || [];
		const hit = cands.find(c => this._status('account', this._val(um), c) !== 'diff');
		if (hit) return Object.assign(this._field('METERSERIAL', 'Meter', 'account', um, hit), { note: 'DSS ' + d.autoMeter });
		// only the placeholder's utility name: DSS has no meter number to compare with
		if (!(d.meterReal || []).length) return Object.assign(this._field('METERSERIAL', 'Meter', 'account', um, d.autoMeter), { status: 'dss_auto' });
		return this._field('METERSERIAL', 'Meter', 'account', um, d.meterReal.join(' / '));
	},

	_utilityField(u, d, x) {
		const f = this._field('COMMODITY', 'Utility', 'text', u && u.commodity, x(d && d.Commodity));
		if (f.status === 'diff' && u && d && this._sameUtility(u.commodity, d.Commodity))
			return Object.assign(f, { status: 'close', note: 'Lighting is billed as electric' });
		return f;
	},

	// DSS may keep the meter's own ID (e.g. a Texas ESI ID) as its service account,
	// which UBM keeps as the service location
	_serviceAccount(u, d, x) {
		const f = this._field('ACCOUNTCODE', 'Service account', 'account', u && u.account_code, x(d && d.ServiceAccountNumber));
		const loc = u ? this._norm(u.service_location) : '';
		if (f.status === 'diff' && loc && d && this._acctBase(d.ServiceAccountNumber) === loc)
			return Object.assign(f, { status: 'close', note: 'DSS service account is UBM service location ' + u.service_location });
		if (f.status === 'diff' && u && d && this._norm(u.client_account) && this._acctBase(d.ServiceAccountNumber) === this._acctBase(u.client_account))
			return Object.assign(f, { status: 'close', note: 'DSS uses the billing account as the service account; UBM has the service account ' + this._val(u.account_code) });
		// refuse and similar services: DSS names the service by its address, which UBM keeps as the meter
		const dAcc = d ? this._norm(this._acctBase(d.ServiceAccountNumber) && d.ServiceAccountNumber) : '';
		if (f.status === 'diff' && dAcc && u && [u.meter_serial, u.service_address].some(x => this._norm(x) === dAcc || (this._norm(x).length >= 8 && dAcc.length >= 8 && /\D/.test(dAcc) && (dAcc.indexOf(this._norm(x)) === 0 || this._norm(x).indexOf(dAcc) === 0))))
			return Object.assign(f, { status: 'close', note: 'DSS uses the service address ' + this._val(d.ServiceAccountNumber) + ' as the service account' });
		// a longer DSS number (a point of delivery ID) that holds the whole UBM account
		const dig = v => String(v || '').replace(/\D/g, '');
		const uD = dig(u && u.account_code), dD = dig(this._acctBase(d && d.ServiceAccountNumber));
		if (f.status === 'diff' && uD.length >= 8 && dD.length > uD.length && dD.indexOf(uD) >= 0 && /^[\d\s-]+$/.test(this._val(u.account_code)))
			return Object.assign(f, { status: 'close', note: 'The DSS number ' + this._val(d.ServiceAccountNumber) + ' holds the whole UBM account' });
		if (f.status === 'diff' && /^item\s*\d+(\s*[_-].*)?$/i.test(this._val(d && d.ServiceAccountNumber)))
			return Object.assign(f, { status: 'close', note: 'DSS names this service ' + this._val(d.ServiceAccountNumber) + ' instead of an account number' });
		return f;
	},

	_meterFields(u, d) {
		const has = !!d;
		const x = (v) => has ? v : '';
		const F = [
			this._utilityField(u, d, x),
			this._serviceAccount(u, d, x),
			this._meterField(u, d),
			this._field('BILLTYPE', 'Vendor type / bill class', 'text', u && u.bill_type, x(d && d.BillClass)),
			this._field('STARTDATE', 'Service start', 'date', u && u.start_date, x(d && d.ServiceStart)),
			this._field('ENDDATE', 'Service end', 'date', u && u.end_date, x(d && d.ServiceEnd)),
			this._field('DAYSOFSERVICE', 'Days of service', 'number', u && u.days_of_service, x(d && d.DaysOfService)),
			this._field('ESTIMATED', 'Estimated', 'bool', u && u.estimated, x(d && d.Estimated)),
			this._field('SERVICEADDRESS', 'Service address', 'address', u && u.service_address, x(d && d.ServiceAddress)),
			this._field('SERVICEADDRESSZIP', 'Service postcode', 'text', u && u.service_zip, x(d && d.ServiceAddressZipCode)),
			this._field('RATECODE', 'Rate plan', 'text', u && u.rate_code, null)
		];
		// same start and end dates, days one apart: one side counts both the first and the last day
		const by = c => F.find(f => f.code === c);
		const days = by('DAYSOFSERVICE');
		if (days.status === 'diff' && ['STARTDATE', 'ENDDATE'].every(c => by(c).status === 'same') && Math.abs(Number(days.ubm) - Number(days.dss)) === 1)
			Object.assign(days, { status: 'close', note: (Number(days.ubm) > Number(days.dss) ? 'UBM' : 'DSS') + ' counts both the first and the last day' });
		return F;
	},

	// The UBM code a DSS line should become, from the sheet.
	_dsCode(desc, M, ubmCodes) {
		const hit = M.ds[String(desc || '').trim().toLowerCase()];
		if (!hit) return { code: '', dsCode: '', mapped: false };
		let code = hit[0];
		const info = this.infoCodes()[code];
		if (info && !ubmCodes[code]) return { code: '', dsCode: code, mapped: false, info: info };
		if (!ubmCodes[code] && code.indexOf('CHG_') === 0 && ubmCodes[code.slice(4)]) code = code.slice(4);
		const al = this.aliases();
		if (!ubmCodes[code] && al[code]) code = al[code];
		return { code: ubmCodes[code] ? code : '', dsCode: hit[0], mapped: !!ubmCodes[code] };
	},

	// A unit in one spelling: DSS writes % where UBM writes PERCENT, and so on.
	_unit(x) {
		const u = String(x || '').trim().toUpperCase();
		const same = { '%': 'PERCENT', PCT: 'PERCENT', THERMS: 'THERM', GALLON: 'GAL', GALLONS: 'GAL', KVA: 'KVA', KVAR: 'KVAR',
			M3: 'CUBICM', 'CU M': 'CUBICM', CUBICMETER: 'CUBICM', CUBICMETERS: 'CUBICM', CUFT: 'CF', 'CU FT': 'CF', CUBICFEET: 'CF',
			SQFEET: 'SQFT', 'SQ FT': 'SQFT', SQUAREFEET: 'SQFT', SQFOOT: 'SQFT', TONS: 'TON' };
		return this._norm(same[u] || u);
	},

	// Factors that turn a DSS quantity into the UBM unit, when both are sizes of one unit
	// (gallons or cubic feet). MGAL is used for both thousand and million gallons.
	_unitFactors(dssUnit, ubmUnit) {
		const fam = {
			GAL: ['g', 1], '10GAL': ['g', 10], DGAL: ['g', 10], TENGAL: ['g', 10], HGAL: ['g', 100], CGAL: ['g', 100],
			KGAL: ['g', 1000], MGAL: ['g', 1000], MMGAL: ['g', 1000000],
			CF: ['c', 1], '10CF': ['c', 10], DCF: ['c', 10], CCF: ['c', 100], HCF: ['c', 100], MCF: ['c', 1000]
		};
		const a = fam[String(dssUnit).toUpperCase().replace(/\s/g, '')], b = fam[String(ubmUnit).toUpperCase().replace(/\s/g, '')];
		if (!a || !b || a[0] !== b[0]) return [];
		const f = a[1] / b[1];
		return String(dssUnit).toUpperCase() === 'MGAL' ? [f, f * 1000] : [f];
	},

	_type(hasUse, hasChg) {
		return hasUse && hasChg ? 'UC' : hasUse ? 'U' : hasChg ? 'C' : '';
	},

	_num(x) {
		return x !== null && x !== undefined && String(x).trim() !== '' && !isNaN(Number(x));
	},

	// Builds the whole comparison from the UBM rows and the DSS header and rows.
	_compare(ubmRowsIn, h, dssRows) {
		// a null UBM value means the field is empty; null passed to _field means UBM has no such field
		const ubmRows = (ubmRowsIn || []).map(r => {
			const o = {};
			Object.keys(r).forEach(k => { o[k] = r[k] === null || r[k] === undefined ? '' : r[k]; });
			return o;
		});
		const M = this.mapping();
		const ubmCodes = {};
		M.items.forEach(i => { ubmCodes[i[1]] = true; });
		const u0 = ubmRows[0] || {};

		// UBM meters with their lines
		const uMeters = [], uAt = {};
		ubmRows.forEach(r => {
			let m = uAt[r.bill_item_id];
			if (!m) { m = uAt[r.bill_item_id] = { id: r.bill_item_id, row: r, lines: [] }; uMeters.push(m); }
			if (this._val(r.code) || this._val(r.description)) {
				// UBM item names end in their type, e.g. "Fee (C)", and UBM stores 0, not
				// null, for the value a type does not carry
				const code = this._val(r.code).toUpperCase();
				const suf = /\((UC|U|C)\)\s*$/i.exec(this._val(r.description));
				const sheet = M.items.find(i => i[1] === code);
				let type = suf ? suf[1].toUpperCase() : sheet && sheet[2] ? sheet[2] : '';
				let hasUse = this._num(r.usage), hasChg = this._num(r.charge);
				if (!type) type = this._type(hasUse && Number(r.usage) !== 0, hasChg && Number(r.charge) !== 0);
				if (type === 'C' && hasUse && Number(r.usage) === 0) hasUse = false;
				if (type === 'U' && hasChg && Number(r.charge) === 0) hasChg = false;
				m.lines.push({
					desc: this._val(r.description), code: code, category: this._val(r.category),
					type: type, usage: hasUse ? Number(r.usage) : null, charge: hasChg ? Number(r.charge) : null,
					unit: this._val(r.uom)
				});
			}
		});
		// DSS meters with their lines
		const dMeters = [], dAt = {};
		dssRows.forEach(row => {
			const r = Object.assign({}, row);
			// DSS fills a missing meter with a placeholder such as !AUTO!:SEWER (seen without the first !)
			// UBM then carries either the meter set up for the account or the utility
			// named in the placeholder (seen both ways), so all candidates are kept
			if (/^!?AUTO!/i.test(this._val(r.MeterReference))) {
				r.autoMeter = this._val(r.MeterReference);
				const setup = this._val(r.SetupMeterReference);
				const auto = /^!?AUTO!/i.test(setup) ? setup : r.autoMeter;
				// the SPID is often the account number: it may match, but is no meter to flag against
				r.meterReal = [/^!?AUTO!/i.test(setup) ? '' : setup].filter(Boolean);
				r.meterCands = [r.meterReal[0], auto.replace(/^!?AUTO!:?/i, ''), this._val(r.SPID)].filter(Boolean);
				r.MeterReference = r.meterCands[0] || '';
			}
			let m = dAt[r.IdBillLineItem];
			if (!m) { m = dAt[r.IdBillLineItem] = { id: r.IdBillLineItem, row: r, lines: [] }; dMeters.push(m); }
			if (r.IdBillService !== null && r.IdBillService !== undefined) {
				const it = String(r.ItemType || '').toLowerCase();
				const use = this._num(r.ActualValue) ? Number(r.ActualValue) : this._num(r.Billed) ? Number(r.Billed) : null;
				const chg = this._num(r.Cost) ? Number(r.Cost) : null;
				const type = it === 'both' ? 'UC' : it === 'actual' ? 'U' : it === 'amount' ? 'C' : this._type(use !== null, chg !== null);
				const mc = this._dsCode(r.ServiceItemDescription, M, ubmCodes);
				m.lines.push({
					desc: this._val(r.ServiceItemDescription), caption: this._val(r.Caption), code: mc.code, dsCode: mc.dsCode, mapped: mc.mapped, info: mc.info || '',
					type: type, usage: use, charge: chg, unit: this._val(r.Unit) === '$' ? '' : this._val(r.Unit)
				});
			}
		});

		// pair meters: same utility first, then account, meter and dates
		const score = (u, d) => {
			const a = u.row, b = d.row;
			const same = this._sameUtility(a.commodity, b.Commodity);
			if (!same) return 0;
			let s = same === 2 ? 10 : 6;
			if (this._status('account', this._val(a.account_code), this._val(b.ServiceAccountNumber)) !== 'diff' ||
				(this._val(a.service_location) && this._norm(a.service_location) === this._acctBase(b.ServiceAccountNumber))) s += 4;
			const um = this._norm(a.meter_serial);
			if (um && (b.meterCands || [b.MeterReference]).some(x => this._norm(x) === um)) s += 3;
			// with no meter number to go on (DSS placeholders), the service address and the
			// amounts tell the meters of one account apart
			const st = x => this._val(x).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).slice(0, 2).join(' ');
			if (st(a.service_address) && st(a.service_address) === st(b.ServiceAddress)) s += 3;
			const tot = (m, k) => m.lines.reduce((t, l) => t + (l[k] || 0), 0);
			const cu = tot(u, 'charge'), cd = tot(d, 'charge');
			if (cu && Math.abs(cu - cd) <= 0.01) s += 3;
			const qu = tot(u, 'usage'), qd = tot(d, 'usage');
			if (qu && Math.abs(qu - qd) <= 0.0001 * Math.abs(qu)) s += 2;
			if (this._val(a.start_date) === this._val(b.ServiceStart)) s += 1;
			if (this._val(a.end_date) === this._val(b.ServiceEnd)) s += 1;
			// supply and distribution meters on one account differ only here
			if (this._val(a.bill_type) && this._norm(a.bill_type) === this._norm(b.BillClass)) s += 2;
			return s;
		};
		const cand = [];
		uMeters.forEach(u => dMeters.forEach(d => { const s = score(u, d); if (s) cand.push({ u: u, d: d, s: s }); }));
		cand.sort((x, y) => y.s - x.s);
		const usedU = {}, usedD = {}, pairs = [];
		cand.forEach(c => { if (!usedU[c.u.id] && !usedD[c.d.id]) { usedU[c.u.id] = usedD[c.d.id] = true; pairs.push({ u: c.u, d: c.d }); } });
		uMeters.forEach(u => { if (!usedU[u.id]) pairs.push({ u: u, d: null }); });
		dMeters.forEach(d => { if (!usedD[d.id]) pairs.push({ u: null, d: d }); });

		// a meter on one side only whose utility and account match exactly one paired
		// meter: the other system combined them, so its lines are compared there
		const pTitle = p => { const r = (p.u && p.u.row) || {}, d = (p.d && p.d.row) || {};
			return [this._val(r.commodity || d.Commodity), this._val(r.account_code || d.ServiceAccountNumber), this._val(r.meter_serial || d.MeterReference)].filter(Boolean).join(' · '); };
		pairs.forEach(p => {
			if (p.u && p.d) return;
			const isD = !p.u, row = (p.u || p.d).row;
			const com = this._norm(isD ? row.Commodity : row.commodity), acc = this._acctBase(isD ? row.ServiceAccountNumber : row.account_code);
			let hosts = pairs.filter(q => q.u && q.d && this._norm(q.u.row.commodity) === com &&
				(this._acctBase(q.u.row.account_code) === acc || this._acctBase(q.d.row.ServiceAccountNumber) === acc));
			// supply and distribution meters share the account: keep to the same bill type
			const bt = this._norm(isD ? row.BillClass : row.bill_type);
			if (hosts.length > 1 && bt) hosts = hosts.filter(q => this._norm(isD ? q.u.row.bill_type : q.d.row.BillClass) === bt);
			if (hosts.length !== 1) return;
			p.host = hosts[0];
			(hosts[0].merged = hosts[0].merged || []).push(p);
		});

		let fieldDiffs = 0, groupDiffs = 0, lineCountU = 0, lineCountD = 0;
		const meters = pairs.map(p => {
			const raw = this._meterFields(p.u && p.u.row, p.d && p.d.row);
			const fields = (p.u && p.d) ? raw : raw.map(f => Object.assign(f, { status: 'no_pair' }));
			const side = (q, k) => q[k] ? q[k].lines : [];
			const uL = p.host ? [] : side(p, 'u').concat(...(p.merged || []).map(q => side(q, 'u')));
			const dL = p.host ? [] : side(p, 'd').concat(...(p.merged || []).map(q => side(q, 'd')));
			const groups = this._groups(uL, dL, M, ubmCodes, (p.u && p.u.row.commodity) || (p.d && p.d.row.Commodity));
			const mNote = p.host ? (p.u ? 'DSS' : 'UBM') + ' has no separate meter for this one; its lines are compared under ' + pTitle(p.host) + ', where ' + (p.u ? 'DSS' : 'UBM') + ' combined them.'
				: p.merged ? 'Lines include those of ' + p.merged.map(q => (q.u ? 'UBM' : 'DSS') + ' meter ' + pTitle(q)).join(', ') + ', which ' + (p.merged[0].u ? 'DSS' : 'UBM') + ' combined with this meter.' : '';
			fieldDiffs += fields.filter(f => this._bad(f.status)).length;
			groupDiffs += groups.filter(g => g.issues.length).length;
			lineCountU += p.u ? p.u.lines.length : 0;
			lineCountD += p.d ? p.d.lines.length : 0;
			const r = (p.u && p.u.row) || {}, d = (p.d && p.d.row) || {};
			return {
				key: (p.u ? 'u' + p.u.id : '') + (p.d ? 'd' + p.d.id : ''),
				title: [this._val(r.commodity || d.Commodity), this._val(r.account_code || d.ServiceAccountNumber), this._val(r.meter_serial || d.MeterReference)].filter(Boolean).join(' · '),
				ubmItem: p.u ? p.u.id : null,
				dssItem: p.d ? p.d.id : null,
				fields: fields,
				groups: groups,
				linesElsewhere: !!p.host,
				note: mNote
			};
		});
		// with one whole bill missing there is nothing to compare: show the fields, count nothing
		const both = ubmRows.length > 0 && !!h;
		const billFields = this._billFields(u0, h).map(f => both ? f : Object.assign(f, { status: 'no_pair' }));
		fieldDiffs += billFields.filter(f => this._bad(f.status)).length;
		if (!both) groupDiffs = 0;
		const noUbmLines = both && lineCountU === 0 && lineCountD > 0;
		if (noUbmLines) groupDiffs = 0;
		return {
			billId: u0.bill_id || null,
			customerId: u0.customer_id || null,
			idBill: h ? h.IdBill : null,
			customer: this._val(u0.customer_name) || this._val(h && h.ClientName),
			vendor: this._val(u0.vendor_name) || this._val(h && h.VendorCode),
			invoiceDate: this._val(u0.statement_date) || this._val(h && h.InvoiceDate),
			hasUbm: ubmRows.length > 0,
			hasDss: !!h,
			noUbmLines: noUbmLines,
			billFields: billFields,
			meters: meters,
			// a meter whose lines were merged into another meter is not unpaired
			unpairedMeters: pairs.filter(p => (!p.u || !p.d) && !p.host).length,
			fieldDiffs: fieldDiffs,
			groupDiffs: groupDiffs,
			lineCountU: lineCountU,
			lineCountD: lineCountD,
			loadedAt: new Date().toISOString()
		};
	},

	_bad(status) {
		return status === 'diff' || status === 'ubm_empty' || status === 'dss_empty';
	},

	// Lines of one meter pair, grouped by UBM code on both sides. Usage on
	// several DSS rows (one per read) is added up, so a UBM line that holds the
	// total still matches.
	_groups(uLines, dLines, M, ubmCodes, commodity) {
		const byCode = {};
		M.items.forEach(i => { (byCode[i[1]] = byCode[i[1]] || []).push(i); });
		const byName = {};
		M.items.forEach(i => { const k = this._norm(i[0]); (byName[k] = byName[k] || []).push(i[1]); });
		const uom = {};
		M.uom.forEach(x => { uom[x] = true; });
		const G = {}, order = [];
		const get = key => { if (!G[key]) { G[key] = { key: key, u: [], d: [] }; order.push(key); } return G[key]; };
		uLines.forEach(l => get(l.code || ('?u:' + l.desc)).u.push(l));
		dLines.forEach(l => get(l.code || ((l.info ? '?i:' : '?d:') + l.desc)).d.push(l));
		const total = (ls, k) => {
			const v = ls.filter(l => l[k] !== null);
			return v.length ? Math.round(v.reduce((s, l) => s + l[k], 0) * 10000) / 10000 : null;
		};
		const groups = order.map(key => {
			const g = G[key];
			const code = key.indexOf('?') === 0 ? '' : key;
			const out = {
				code: code,
				ubmDescs: Array.from(new Set(g.u.map(l => l.desc).filter(Boolean))),
				dssDescs: Array.from(new Set(g.d.map(l => l.desc + (l.caption ? ' (' + l.caption + ')' : '')).filter(Boolean))),
				dsCodes: Array.from(new Set(g.d.map(l => l.dsCode).filter(Boolean))),
				ubmTypes: Array.from(new Set(g.u.map(l => l.type).filter(Boolean))),
				dssTypes: Array.from(new Set(g.d.map(l => l.type).filter(Boolean))),
				ubmUnits: Array.from(new Set(g.u.map(l => l.unit).filter(Boolean))),
				dssUnits: Array.from(new Set(g.d.map(l => l.unit).filter(Boolean))),
				ubmUsage: total(g.u, 'usage'), dssUsage: total(g.d, 'usage'),
				ubmCharge: total(g.u, 'charge'), dssCharge: total(g.d, 'charge'),
				ubmCount: g.u.length, dssCount: g.d.length,
				fdg: code && byCode[code] ? byCode[code][0][4] : '',
				issues: [], notes: []
			};
			const empty = (ls) => ls.every(l => !l.usage && !l.charge);
			if (!g.d.length && g.u.length) { if (empty(g.u)) out.notes.push('Only in UBM, with nothing on it'); else out.issues.push('Only in UBM'); }
			if (key.indexOf('?i:') === 0) out.notes.push('DSS ' + g.d[0].info + ': UBM keeps no line for it');
			else if (!g.u.length && g.d.length) { if (code && empty(g.d)) out.notes.push('Only in DSS, with nothing on it'); else out.issues.push(code ? 'Only in DSS' : 'DSS item not in the DSS mapping sheet'); }
			if (g.u.length && !code) out.issues.push('UBM line has no code');
			if (g.u.length && g.d.length) {
				// a missing value and 0 are the same amount
				const z = x => x === null ? 0 : x;
				if (Math.abs(z(out.ubmCharge) - z(out.dssCharge)) > 0.01) out.issues.push('Charge differs');
				if (out.ubmUsage !== null && out.dssUsage !== null) {
					const near = (a, b) => Math.abs(a - b) <= Math.max(0.01, 0.001 * Math.abs(b));
					if (!near(out.ubmUsage, out.dssUsage)) {
						// one side may repeat the usage on rows of another type, e.g. DSS 570.4 therms on
						// its usage row and again on its charge row: count it once
						const byType = ls => Array.from(new Set(ls.map(l => l.type))).map(t => [t, total(ls.filter(l => l.type === t), 'usage')]).filter(x => x[1] !== null);
						// or the same value on several rows of one type, e.g. Wastewater 13 and Sewer 13
						const once = ls => { const v = Array.from(new Set(ls.filter(l => l.usage !== null).map(l => l.usage))); return v.length === 1 && ls.filter(l => l.usage !== null).length > 1 ? [['each', v[0]]] : []; };
						const uo = [['', out.ubmUsage]].concat(byType(g.u), once(g.u)), dO = [['', out.dssUsage]].concat(byType(g.d), once(g.d));
						let hit = null;
						uo.forEach(a => dO.forEach(b => { if (!hit && near(a[1], b[1])) hit = [a, b]; }));
						const side = hit && hit[1][0] ? 'DSS' : 'UBM', how = hit ? hit[1][0] || hit[0][0] : '';
						if (hit) out.notes.push(side + (how === 'each' ? ' gives the same usage on each of its rows; counted once' : ' repeats the usage on rows of another type; counted once, from its ' + how + ' rows'));
						else out.issues.push('Usage differs');
					}
				} else if (z(out.ubmUsage) !== z(out.dssUsage)) out.issues.push('Usage on one side only');
				// power and load factors: one side may give 84.9 (percent) where the other gives 0.849
				const pi = out.issues.indexOf('Usage differs');
				if (pi >= 0 && /POWERFACTOR|LOADFACTOR/.test(code) && out.ubmUsage && out.dssUsage &&
					[out.ubmUsage / out.dssUsage, out.dssUsage / out.ubmUsage].some(r => Math.abs(r - 100) <= 0.1)) {
					out.issues.splice(pi, 1);
					out.notes.push((out.ubmUsage > out.dssUsage ? 'UBM' : 'DSS') + ' gives this as a percent, ' + (out.ubmUsage > out.dssUsage ? 'DSS' : 'UBM') + ' as a fraction');
				}
				const ut = out.ubmTypes.join('/'), dt = out.dssTypes.join('/');
				if (ut && dt && ut !== dt && !(out.ubmTypes.length === 1 && out.dssTypes.indexOf(ut) >= 0)) out.notes.push('Type: UBM ' + ut + ', DSS ' + dt);
				const nu = list => Array.from(new Set(list.map(x => this._unit(x)))).sort().join();
				if (out.ubmUnits.length && out.dssUnits.length && nu(out.ubmUnits) !== nu(out.dssUnits)) {
					// the same quantity in another size of unit (e.g. DSS MGal, UBM GAL) is a conversion, not an error
					const conv = out.ubmUnits.length === 1 && out.dssUnits.length === 1 ? this._unitFactors(out.dssUnits[0], out.ubmUnits[0]) : [];
					// DSS often keeps demand in kWh; the same number in kW is the same demand
					const kwh = /DEM/.test(code) && nu(out.ubmUnits) === 'kw' && nu(out.dssUnits) === 'kwh' && out.ubmUsage !== null && out.dssUsage !== null && Math.abs(out.ubmUsage - out.dssUsage) <= 0.001 * Math.max(1, Math.abs(out.ubmUsage));
					// water is billed by the ton in some countries: a ton of water is a cubic metre
					const tonWater = /WATER/i.test(String(commodity || '')) && [nu(out.ubmUnits), nu(out.dssUnits)].sort().join() === 'cubicm,ton' && out.ubmUsage !== null && out.dssUsage !== null && Math.abs(out.ubmUsage - out.dssUsage) <= 0.001 * Math.max(1, Math.abs(out.ubmUsage));
					// one side also lists the same line in a second unit (DSS kVA and kW, UBM kW), same usage
					const su = Array.from(new Set(out.ubmUnits.map(x => this._unit(x)))), sd = Array.from(new Set(out.dssUnits.map(x => this._unit(x))));
					const sub = su.every(x => sd.indexOf(x) >= 0) ? sd.filter(x => su.indexOf(x) < 0) : sd.every(x => su.indexOf(x) >= 0) ? su.filter(x => sd.indexOf(x) < 0) : null;
					const extra = sub && sub.length && out.ubmUsage !== null && out.dssUsage !== null && out.issues.indexOf('Usage differs') < 0;
					if (kwh) out.notes.push('DSS keeps this demand in kWh');
					else if (tonWater) out.notes.push('A ton of water is a cubic metre');
					else if (extra) out.notes.push((su.length > sd.length ? 'UBM' : 'DSS') + ' also lists this in ' + (su.length > sd.length ? out.ubmUnits : out.dssUnits).filter(x => sub.indexOf(this._unit(x)) >= 0).join(', ') + '; the usage is the same');
					else if (!conv.length) out.issues.push('Unit differs');
					else {
						const ok = out.ubmUsage === null || out.dssUsage === null ? conv[0] :
							conv.find(f => Math.abs(out.dssUsage * f - out.ubmUsage) <= Math.max(0.01, 0.001 * Math.abs(out.ubmUsage)));
						const ui = out.issues.indexOf('Usage differs');
						if (ok) {
							if (ui >= 0) out.issues.splice(ui, 1);
							out.notes.push('DSS ' + out.dssUnits[0] + ' converted to UBM ' + out.ubmUnits[0] + (ok !== 1 ? ' (×' + ok + ')' : ''));
						} else out.issues.push('Unit differs');
					}
				}
				if (g.d.length > g.u.length && out.dssUsage !== null && !out.issues.length && !out.notes.some(n => /counted once/.test(n))) out.notes.push(g.d.length + ' DSS rows add up to ' + g.u.length + ' UBM line' + (g.u.length === 1 ? '' : 's'));
			}
			// UBM line checks against the sheet
			if (g.u.length && code) {
				const rows = byCode[code] || [];
				if (!rows.length) out.issues.push('UBM code not in the DSS mapping sheet');
				const cats = Array.from(new Set(rows.map(i => i[3])));
				const badCat = g.u.map(l => l.category).filter(c => c && cats.length && cats.indexOf(c) < 0);
				if (badCat.length) out.notes.push('UBM category ' + badCat[0] + ', sheet says ' + cats.join(' or '));
				const names = rows.map(i => this._norm(i[0]));
				const odd = out.ubmDescs.filter(x => names.length && names.indexOf(this._norm(x)) < 0 && byName[this._norm(x)]);
				if (odd.length) out.issues.push('UBM description "' + odd[0] + '" is ' + byName[this._norm(odd[0])].join(' / ') + ' in the sheet, not ' + code);
			}
			if (g.u.length && out.ubmUnits.length && !/DEM|REACT|POWERFACTOR|LOADFACTOR|PRESSURE|READING|RATE/.test(code)) {
				const bad = out.ubmUnits.filter(x => !uom[(String(commodity || '') + x).toUpperCase().split(' ').join('')]);
				if (bad.length) out.notes.push(bad.join(', ') + ' is not a UBM unit for ' + (commodity || 'this utility'));
			}
			return out;
		});
		// a charge in DSS under one code and in UBM under another: same amount, different code
		const onlyU = groups.filter(g => g.ubmCount && !g.dssCount), onlyD = groups.filter(g => g.dssCount && !g.ubmCount);
		onlyD.forEach(d => {
			const sameChg = u => d.dssCharge !== null && u.ubmCharge !== null && Math.abs(d.dssCharge - u.ubmCharge) <= 0.01;
			// a usage-only line, e.g. on-peak demand, coded as plain demand on one side
			const sameUse = u => d.dssCharge === null && u.ubmCharge === null && d.dssUsage !== null && u.ubmUsage !== null && d.dssUsage !== 0 &&
				Math.abs(d.dssUsage - u.ubmUsage) <= Math.max(0.0001, 0.001 * Math.abs(d.dssUsage));
			const twin = onlyU.find(u => !u.twin && sameChg(u)) || onlyU.find(u => !u.twin && sameUse(u));
			if (twin) {
				twin.twin = true;
				d.issues = ['Coded differently: DSS ' + (d.code || d.dsCodes.join('/') || 'unmapped') + ', UBM ' + (twin.code || 'no code')];
				twin.issues = ['Coded differently: UBM ' + (twin.code || 'no code') + ', DSS ' + (d.code || d.dsCodes.join('/') || 'unmapped')];
			}
		});
		// part of one side's line under another code on the other side: DSS Generation 912 kWh, $16.09
		// against UBM Generation 608 kWh plus UBM Adjustment 304 kWh, $16.09
		const z = x => x === null ? 0 : x, nearU = (a, b) => Math.abs(a - b) <= Math.max(0.01, 0.001 * Math.abs(b));
		const both = groups.filter(g => g.ubmCount && g.dssCount && g.issues.indexOf('Charge differs') >= 0);
		[[onlyU, 'u'], [onlyD, 'd']].forEach(([list, sd]) => list.filter(x => !x.twin && x.issues.length).forEach(x => {
			const chg = sd === 'u' ? x.ubmCharge : x.dssCharge, use = sd === 'u' ? x.ubmUsage : x.dssUsage;
			if (!chg) return;
			const g = both.find(g => !g.partTwin && Math.abs((sd === 'u' ? z(g.dssCharge) - z(g.ubmCharge) : z(g.ubmCharge) - z(g.dssCharge)) - chg) <= 0.01);
			if (!g) return;
			g.partTwin = x.twin = true;
			const from = sd === 'u' ? 'DSS' : 'UBM', to = sd === 'u' ? 'UBM' : 'DSS';
			const msg = 'Coded differently: part of ' + from + ' ' + (g.code || '?') + ' is ' + to + ' ' + (x.code || x.dsCodes.join('/') || 'unmapped');
			x.issues = [msg];
			const usageExplained = use !== null && g.ubmUsage !== null && g.dssUsage !== null && nearU(Math.abs(g.dssUsage - g.ubmUsage), Math.abs(use));
			g.issues = g.issues.filter(i => i !== 'Charge differs' && !(usageExplained && i === 'Usage differs')).concat([msg]);
			// the split, not a repeat, explains the usage
			g.notes = g.notes.filter(n => !/repeats the usage on rows/.test(n));
		}));
		// several lines on one side making up one line on the other: UBM $5.50 = DSS $1.93 + $3.01 + $0.56
		const cents = x => Math.round(z(x) * 100);
		const subset = (pool, target) => {
			const n = Math.min(pool.length, 12);
			let best = null;
			const walk = (i, left, pick) => {
				if (best) return;
				if (left === 0 && pick.length >= 2) { best = pick.slice(); return; }
				if (i >= n || pick.length >= 5) return;
				walk(i + 1, left - pool[i].c, pick.concat([pool[i]]));
				walk(i + 1, left, pick);
			};
			walk(0, target, []);
			return best;
		};
		const open = (list, sd) => list.filter(x => !x.twin && x.issues.length && (sd === 'u' ? x.ubmCharge : x.dssCharge)).map(x => ({ g: x, c: cents(sd === 'u' ? x.ubmCharge : x.dssCharge) }));
		const name = g => g.code || g.dsCodes.join('/') || 'unmapped';
		// one only-in line against several only-in lines on the other side
		[['u', 'd'], ['d', 'u']].forEach(([a, b]) => open(a === 'u' ? onlyU : onlyD, a).forEach(one => {
			if (one.g.twin) return;
			const pool = open(b === 'u' ? onlyU : onlyD, b);
			const hit = subset(pool, one.c);
			if (!hit) return;
			const A = a === 'u' ? 'UBM' : 'DSS', Bn = b === 'u' ? 'UBM' : 'DSS';
			const msg = 'Coded differently: ' + A + ' ' + name(one.g) + ' combines ' + Bn + ' ' + hit.map(h => name(h.g)).join(' + ');
			[one].concat(hit).forEach(h => { h.g.twin = true; h.g.issues = [msg]; });
		}));
		// a line on both sides whose difference is several only-in lines on the other side
		groups.filter(g => g.ubmCount && g.dssCount && g.issues.indexOf('Charge differs') >= 0 && !g.partTwin).forEach(g => {
			const delta = cents(g.ubmCharge) - cents(g.dssCharge);
			const sd = delta > 0 ? 'd' : 'u', pool = open(sd === 'u' ? onlyU : onlyD, sd);
			const hit = subset(pool, Math.abs(delta));
			if (!hit) return;
			const msg = 'Coded differently: ' + (delta > 0 ? 'UBM' : 'DSS') + ' ' + name(g) + ' includes ' + (delta > 0 ? 'DSS' : 'UBM') + ' ' + hit.map(h => name(h.g)).join(' + ');
			g.partTwin = true;
			g.issues = g.issues.filter(i => i !== 'Charge differs').concat([msg]);
			hit.forEach(h => { h.g.twin = true; h.g.issues = [msg]; });
		});
		// a usage-only line repeating the usage of a line under another code on the same side
		[[onlyU, 'u'], [onlyD, 'd']].forEach(([list, sd]) => list.filter(x => !x.twin && x.issues.length).forEach(x => {
			const chg = sd === 'u' ? x.ubmCharge : x.dssCharge, use = sd === 'u' ? x.ubmUsage : x.dssUsage;
			if (chg || !use) return;
			const y = groups.find(y => y !== x && (sd === 'u' ? y.ubmCount && y.ubmCharge : y.dssCount && y.dssCharge) && nearU(sd === 'u' ? y.ubmUsage || 0 : y.dssUsage || 0, use));
			if (!y) return;
			x.issues = [];
			x.notes.push((sd === 'u' ? 'UBM' : 'DSS') + ' repeats the usage of ' + (y.code || y.dsCodes.join('/')) + ' on a usage-only line');
		}));
		return groups;
	}
};
