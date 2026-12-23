export default {
    async applyFilters() {
        const customer = CustomerSelect.selectedOptionValue;
        const utility = UtilityTypeSelect.selectedOptionValue;
        const startDt = StartDate.selectedDate;
        const endDt = EndDate.selectedDate;

        const hasCustomer = customer && customer !== "all";
        const hasUtility = utility && utility !== "all";
        const hasDateRange = startDt && endDt;

        if (!hasCustomer && !hasUtility && !hasDateRange) {
            showAlert("Please select at least one filter (Customer, Utility Type, or Date Range).", "warning");
            return;
        }

        await fetch_dss_bills.run();

        const dssCount = (fetch_dss_bills.data || []).length;
        if (dssCount === 0) {
            showAlert("No DSS bills found for the selected filters.", "warning");
            storeValue("matchResults", []);
            storeValue("matchMetrics", MetricsHelper.emptyMetrics());
            return;
        }

        if (dssCount > 2000) {
            showAlert("Large dataset (" + dssCount + " DSS bills). Processing may take a moment...", "info");
        }

        await match_bills.run();

        const tableData = MetricsHelper.getTableData();
        const metrics = MetricsHelper.calculateMetrics(tableData);
        const chartData = MetricsHelper.buildChartData(tableData);
        storeValue("matchResults", tableData);
        storeValue("matchMetrics", metrics);
				storeValue("matchChartData", chartData);
        showAlert("Matching complete! " + dssCount + " DSS bills \u2192 " + tableData.length + " results.", "success");
    },
	
		clearFiltersAndData() {
				CustomerSelect.setSelectedOption("all");
				UtilityTypeSelect.setSelectedOption("all");
				StartDate.setValue("");
				EndDate.setValue("");

				removeValue("matchResults");
				removeValue("matchMetrics");
				removeValue("matchChartData");

				showAlert("Filters and stored data cleared.", "info");
		},
	
	   resetOnPageLoad() {
        removeValue("matchResults");
        removeValue("matchMetrics");
        removeValue("matchChartData");
    },

    exportCSV() {
        const results = MetricsHelper.getTableData();
        if (!results.length) { showAlert("No data to export", "warning"); return; }

        const headers = ["DSS Bill ID", "Virtual Account ID", "Customer", "Score", "Status", "Why"];
        const rows = results.map(r => [
            r.dss_bill_id,
            r.virtual_account_id,
            '"' + (r.customer_name || "").replace(/"/g, '""') + '"',
            r.score,
            r.status,
            '"' + (r.why || "").replace(/"/g, '""') + '"'
        ]);

        const csv = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        download(url, "bill_matching_results.csv");
    }
}