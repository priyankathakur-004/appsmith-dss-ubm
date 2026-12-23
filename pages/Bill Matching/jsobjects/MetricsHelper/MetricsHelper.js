export default {
    normalizeStr(val) {
        if (!val) return "";
        return String(val).trim().toLowerCase().replace(/[^a-z0-9]/g, "");
    },

    computeState(dssVal, ubmVal, hasMatch, strip, partial) {
        if (!hasMatch) return "bad";
        var d = String(dssVal || "").trim().toLowerCase();
        var u = String(ubmVal || "").trim().toLowerCase();
        if (strip) {
            d = d.replace(/[^a-z0-9]/g, "");
            u = u.replace(/[^a-z0-9]/g, "");
        }
        if (!d || !u) return "warn";
        if (d === u) return "ok";
        if (partial && d.length >= 6 && u.length >= 6 && d.slice(-6) === u.slice(-6)) return "warn";
        return "bad";
    },

    computeStatus(score, hardGatesPassed) {
        if (!hardGatesPassed) return "Unmatched";
        var t = parseFloat(ThresholdInput.text) || 0.93;
        if (score >= t) return "Auto Match";
				if (score >= 0.80) return "High Score";
				if (score >= 0.55) return "Potential Match";
			  if (score >= 0.35) return "Pending Review";
        return "Low Confidence";
    },

		calculateMetrics(results) {

				const total = results.length;

				const autoMatch = results.filter(r => r.status==="Auto Match").length;

				const reviewNeeded = results.filter(r =>
					r.status==="High Score" ||
					r.status==="Potential Match" ||
					r.status==="Pending Review"
				).length;

				const unmatched = results.filter(r =>
					r.status==="Low Confidence" ||
					r.status==="Unmatched"
				).length;

				return {
					total,
					autoMatch,
					reviewNeeded,
					unmatched,
					autoMatchPct: total ? ((autoMatch*100)/total).toFixed(2) : "0.00",
					reviewNeededPct: total ? ((reviewNeeded*100)/total).toFixed(2) : "0.00",
					unmatchedPct: total ? ((unmatched*100)/total).toFixed(2) : "0.00"
				};

		},

    emptyMetrics(type = 'trendChart') {
        return { total: 0, autoMatch: 0, reviewNeeded: 0, unmatched: 0, autoMatchPct: 0, reviewNeededPct: 0, unmatchedPct: 0 };
    },
		
		buildChartData(results) {

			const byDate = {};

			results.forEach(r => {
					let date = "Unknown";

					if (r.dssCreatedAt) {
						const d = new Date(parseInt(r.dssCreatedAt));
						if (!isNaN(d)) date = d.toISOString().slice(0,10);
					}

					if (!byDate[date])
						byDate[date] = {auto:0, high:0, potential:0, review:0, low:0, unmatched:0};

					if (r.status==="Auto Match" || r.status==="High Score") byDate[date].auto++;
					else if (r.status==="Potential Match") byDate[date].potential++;
					else if (r.status==="Pending Review") byDate[date].review++;
					else if (r.status==="Low Confidence") byDate[date].low++;
					else byDate[date].unmatched++;
			});

			const dates = Object.keys(byDate).sort();

			return {
				trend: [
					{seriesName:"Auto Match", color: "#15803d", data:dates.map(d=>({x:d,y:byDate[d].auto}))},
					{seriesName:"Potential Match", color: "#1d4ed8", data:dates.map(d=>({x:d,y:byDate[d].potential}))},
					{seriesName:"Pending Review",color: "#ea820b",  data:dates.map(d=>({x:d,y:byDate[d].review}))},
					{seriesName:"Low Confidence",color: "#334155",  data:dates.map(d=>({x:d,y:byDate[d].low}))},
					{seriesName:"Unmatched",color: "#ef4444", data:dates.map(d=>({x:d,y:byDate[d].unmatched}))}
				],
				accuracy: [
					{
						seriesName:"Breakdown",
						data:[
							{x:"Auto Match", y:results.filter(r=>r.status==="Auto Match").length, color:"#15803d"},
							{x:"Potential Match", y:results.filter(r=>r.status==="Potential Match").length, color:"#1d4ed8"},
							{x:"Pending Review", y:results.filter(r=>r.status==="Pending Review").length, color:"#ea820b"},
							{x:"Low Confidence", y:results.filter(r=>r.status==="Low Confidence").length, color:"#334155"},
							{x:"Unmatched", y:results.filter(r=>r.status==="Unmatched").length, color:"#ef4444"}
						]
					}
				]
			};
		},

    noteFor(state, dssVal, ubmVal) {
        if (state === "ok") return "Exact match after normalization";
        if (state === "warn") {
            if (!dssVal || dssVal === "\u2014") return "Missing from DSS";
            if (!ubmVal || ubmVal === "\u2014") return "Missing from UBM";
            return "Close / normalized (partial match)";
        }
        if (!dssVal || dssVal === "\u2014") return "Missing from DSS";
        if (!ubmVal || ubmVal === "\u2014") return "Missing from UBM";
        return "Mismatch";
    },

    buildWhy(attrs, hardGatesPassed) {
        if (!hardGatesPassed) return "No UBM candidate with matching Vendor + Utility type";
        var matched = [], close = [], mismatched = [];
        for (var i = 0; i < attrs.length; i++) {
            var a = attrs[i];
            if (a.state === "ok") matched.push(a.key);
            else if (a.state === "warn") close.push(a.key);
            else if (a.state === "bad") mismatched.push(a.key);
        }
        var parts = [];
        if (matched.length) parts.push(matched.join(", ") + " matched");
        if (close.length) parts.push(close.join(", ") + " close");
        if (mismatched.length) parts.push(mismatched.join(", ") + " mismatch");
        return parts.join("; ") || "No attributes compared";
    },

    getTableData() {
        var results = match_bills.data || [];
        var out = [];
        for (var i = 0; i < results.length; i++) {
            var r = results[i];
            var hg = r.hard_gates_passed;
            var status = this.computeStatus(r.score, hg);

            var billingState = this.computeState(r.dss_billing, r.ubm_billing, hg, true, true);
            var saState = this.computeState(r.dss_sa, r.ubm_sa, hg, true, true);
            var meterState = this.computeState(r.dss_meter, r.ubm_meter, hg, true, false);
            var stypeState = this.computeState(r.dss_stype, r.ubm_stype, hg, false, false);

            var attrs = [
                { key: "VendorCode", dss: r.dss_vendor || "\u2014", ubm: hg ? r.dss_vendor || "\u2014" : "\u2014", state: hg ? "ok" : "bad", note: hg ? "Exact match (hard gate)" : "No UBM candidate" },
                { key: "Commodity", dss: r.dss_commodity || "\u2014", ubm: hg ? r.dss_commodity || "\u2014" : "\u2014", state: hg ? "ok" : "bad", note: hg ? "Exact match (hard gate)" : "No UBM candidate" },
                { key: "BillingId", dss: r.dss_billing || "\u2014", ubm: r.ubm_billing || "\u2014", state: billingState, note: this.noteFor(billingState, r.dss_billing, r.ubm_billing) },
                { key: "ServiceAccountId", dss: r.dss_sa || "\u2014", ubm: r.ubm_sa || "\u2014", state: saState, note: this.noteFor(saState, r.dss_sa, r.ubm_sa) },
                { key: "MeterId", dss: r.dss_meter || "\u2014", ubm: r.ubm_meter || "\u2014", state: meterState, note: this.noteFor(meterState, r.dss_meter, r.ubm_meter) },
                { key: "VendorServiceType", dss: r.dss_stype || "\u2014", ubm: r.ubm_stype || "\u2014", state: stypeState, note: this.noteFor(stypeState, r.dss_stype, r.ubm_stype) }
            ];

            out.push({
                dss_bill_id: r.dss_bill_id,
                virtual_account_id: r.virtual_account_id || "\u2014",
                customer_name: r.customer_name || "\u2014",
                score: r.score,
                status: status,
                why: this.buildWhy(attrs, hg),
							 	dssCreatedAt: r.dss_created_date || null,
                _attributes: JSON.stringify(attrs),
                _ruleset: "SQL v1.0",
                _statusColor: status === "High Score" ? "#15803d" : status === "Potential Match" ? "#1d4ed8" : status === "Pending Review" ? "#ea820b" : status === "Low Confidence" ? "#334155" : "#ef4444"

            });
        }
        return out;
    }
}