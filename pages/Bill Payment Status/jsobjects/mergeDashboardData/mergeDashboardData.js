export default {
  mergeData() {
    //const payments = PC_GetPayments.data?.data || [];
    const invoices = UBM_GetInvoices.data || [];
    const summary = UBM_GetProcessingSummary.data || [];

    // -----------------------------------------
    // 🔹 Merge payments with invoices
    // -----------------------------------------
    const mergedInvoices = invoices.map(inv => {
      // const payment = payments.find(
        // p => p.customFields?.["Bill ID"] == inv.bill_id
      // ) || {};

      return {
        ...inv,
        paid_on_time:
					inv.payment_date &&
					inv.due_date &&
					new Date(inv.payment_date) <= new Date(inv.due_date)
      };
    });
		
		// -----------------------------------------
		// 🔹 Calculate paid-on-time percentage
		// -----------------------------------------
		const totalInvoices = mergedInvoices.length;
		const paidOnTimeCount = mergedInvoices.filter(
			inv => inv.paid_on_time === true
		).length;

		const percentPaidOnTime = totalInvoices
			? ((paidOnTimeCount / totalInvoices) * 100).toFixed(2)
			: "0.00";

    // -----------------------------------------
    // 🔹 Build dashboard summary
    // -----------------------------------------
    const dashboardSummary = summary.map(s => ({
      total_expected_invoices: s.total_invoices || 0,
      processed: s.processed || 0,
			not_processed: s.not_processed || 0,
      total_expected_amount: s.total_invoice_amount || 0,
      percent_paid_on_time: percentPaidOnTime
    }));

    // -----------------------------------------
    // 🔹 Return final response
    // -----------------------------------------
    return {
      mergedInvoices,
      dashboardSummary
    };
  },
	
	getKPIValue() {
    const data = this.mergeData();
    const sel = KPI_Dropdown.selectedOptionValue;

    const invoices = data.mergedInvoices;
    const summary = data.dashboardSummary?.[0] || {};

    switch (sel) {
      case "INVOICES":
        return summary.processed || 0;

      case "VALUE":
        return Number(summary.total_expected_amount || 0).toLocaleString(
          undefined,
          { minimumFractionDigits: 2, maximumFractionDigits: 2 }
        );

      case "PAID_ON_TIME":
        return summary.percent_paid_on_time + "%";

      default:
        return "--";
    }
  }
};
