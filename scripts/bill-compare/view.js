import React, { useState, useEffect } from "https://esm.sh/react@18.2.0";
import { createRoot } from "https://esm.sh/react-dom@18.2.0/client";
import htm from "https://esm.sh/htm@3.1.1";
const html = htm.bind(React.createElement);

/* Bill Compare: a UBM bill next to the same bill in DSS. The search text lives
   in this widget's own state and goes out with triggerEvent; the model only
   brings the result in. */

function useModel() {
  const [m, setM] = useState(appsmith.model || {});
  useEffect(() => {
    const up = () => setM(Object.assign({}, appsmith.model || {}));
    up();
    if (typeof appsmith.onModelChange === "function") appsmith.onModelChange(up);
    const t = setInterval(up, 500);
    return () => clearInterval(t);
  }, []);
  return m;
}

const money = n => n === null || n === undefined || n === "" || isNaN(Number(n)) ? "" :
  Number(n).toLocaleString("en-US", { style: "currency", currency: "USD" });
const qty = n => n === null || n === undefined || n === "" ? "" : Number(n).toLocaleString("en-US", { maximumFractionDigits: 4 });
const show = (f, v) => v === null ? "" : f.kind === "money" ? money(v) : v;

const STATUS = {
  same: ["ok", "Match"], close: ["ok", "Close match"], diff: ["bad", "Differs"],
  ubm_empty: ["bad", "Empty in UBM"], dss_empty: ["bad", "Empty in DSS"],
  both_empty: ["muted", "Empty in both"], no_dss: ["muted", "Not in DSS"], no_pair: ["muted", "Nothing to compare"],
  no_ubm: ["muted", "Not in UBM"], dss_auto: ["muted", "DSS placeholder"]
};
const isBad = s => s === "diff" || s === "ubm_empty" || s === "dss_empty";

function Tag({ s }) {
  const t = STATUS[s] || ["muted", s];
  return html`<span className=${"tag " + t[0]}>${t[1]}</span>`;
}

function FieldTable({ rows, onlyBad }) {
  const shown = onlyBad ? rows.filter(r => isBad(r.status)) : rows;
  if (!shown.length) return html`<div className="msg small">All fields match.</div>`;
  return html`<table>
    <thead><tr><th style=${{ width: "170px" }}>Field code</th><th style=${{ width: "200px" }}>Field</th><th>UBM</th><th>DSS</th><th style=${{ width: "130px" }}>Check</th></tr></thead>
    <tbody>${shown.map(r => html`<tr key=${r.code} className=${isBad(r.status) ? "bad" : ""}>
      <td className="code">${r.code}</td>
      <td>${r.label}</td>
      <td>${r.ubm === null ? html`<span className="empty">—</span>` : r.ubm ? show(r, r.ubm) : html`<span className="empty">empty</span>`}</td>
      <td>${r.dss === null ? html`<span className="empty">—</span>` : r.dss ? show(r, r.dss) : html`<span className="empty">empty</span>`}${r.note ? html`<span className="sub">${r.note}</span>` : ""}</td>
      <td><${Tag} s=${r.status} /></td>
    </tr>`)}</tbody>
  </table>`;
}

function List({ items }) {
  if (!items || !items.length) return html`<span className="empty">—</span>`;
  return items.map((x, i) => html`<span key=${i} className="li">${x}</span>`);
}

function GroupTable({ groups, onlyBad }) {
  const shown = onlyBad ? groups.filter(g => g.issues.length) : groups;
  if (!groups.length) return html`<div className="msg small">No charge or usage lines on either side.</div>`;
  if (!shown.length) return html`<div className="msg small">Every line matches.</div>`;
  return html`<table>
    <thead><tr>
      <th>UBM code</th><th>UBM lines</th><th>DSS lines</th>
      <th className="r">UBM usage</th><th className="r">DSS usage</th><th>Unit</th>
      <th className="r">UBM charge</th><th className="r">DSS charge</th><th>Check</th>
    </tr></thead>
    <tbody>${shown.map((g, i) => html`<tr key=${i} className=${g.issues.length ? "bad" : ""}>
      <td className="code">${g.code || html`<span className="empty">none</span>`}${g.dsCodes.length && g.dsCodes[0] !== g.code ? html`<span className="sub">DS ${g.dsCodes.join(", ")}</span>` : ""}</td>
      <td><${List} items=${g.ubmDescs} />${g.ubmCount > 1 ? html`<span className="sub">${g.ubmCount} lines</span>` : ""}</td>
      <td><${List} items=${g.dssDescs} />${g.dssCount > 1 ? html`<span className="sub">${g.dssCount} rows</span>` : ""}</td>
      <td className="r">${qty(g.ubmUsage)}</td>
      <td className="r">${qty(g.dssUsage)}</td>
      <td>${Array.from(new Set(g.ubmUnits.concat(g.dssUnits))).join(" / ")}</td>
      <td className="r">${money(g.ubmCharge)}</td>
      <td className="r">${money(g.dssCharge)}</td>
      <td>${g.issues.length ? g.issues.map((x, k) => html`<span key=${k} className="issue">${x}</span>`) : html`<span className="okmark">Match</span>`}
        ${g.notes.map((x, k) => html`<span key=${"n" + k} className="note">${x}</span>`)}</td>
    </tr>`)}</tbody>
  </table>`;
}

function Options({ res }) {
  return html`<div>
    <h3>${res.q} is both a UBM bill ID and a DSS bill ID<span className="sub">Pick the one you meant</span></h3>
    <table>
      <thead><tr><th>Side</th><th>Bill</th><th>Customer</th><th>Invoice date</th><th></th></tr></thead>
      <tbody>${res.options.map((o, i) => html`<tr key=${i}>
        <td>${o.side === "ubm" ? "UBM bill ID" : "DSS bill ID"}</td>
        <td>${o.side === "ubm" ? o.billId + (o.fdgRef ? " (FDG ref " + o.fdgRef + ")" : "") : o.idBill}</td>
        <td>${o.customer || ""}</td><td>${o.date || ""}</td>
        <td><button className="btn small" onClick=${() => appsmith.triggerEvent("onChoose", { opt: o })}>Compare</button></td>
      </tr>`)}</tbody>
    </table>
  </div>`;
}

function Result({ res }) {
  const [onlyBad, setOnlyBad] = useState(false);
  return html`<div>
    <div className="summary">
      <div className="kv"><span className="k">UBM bill ID</span>${res.billId
        ? html`<button className="link" title="Open in the UBM app (Full Bill)" onClick=${() => appsmith.triggerEvent("onOpenUbm", { billId: res.billId, customerId: res.customerId })}>${res.billId}</button>`
        : html`<span className="v">not found</span>`}</div>
      <div className="kv"><span className="k">DSS bill ID (FDG ref)</span><span className="v">${res.idBill || "not found"}</span></div>
      <div className="kv"><span className="k">Customer</span><span className="v">${res.customer || "—"}</span></div>
      <div className="kv"><span className="k">Vendor</span><span className="v">${res.vendor || "—"}</span></div>
      <div className="kv"><span className="k">Invoice date</span><span className="v">${res.invoiceDate || "—"}</span></div>
      <div className="kv"><span className="k">Lines</span><span className="v">UBM ${res.lineCountU} · DSS ${res.lineCountD}</span></div>
    </div>
    ${res.note && html`<div className="msg warn">${res.note}</div>`}
    ${res.noUbmLines && html`<div className="msg warn">UBM has this bill's meters but no charge or usage lines, so every DSS line below shows as Only in DSS. The UBM line table may not be filled for this bill yet; these lines are not counted as differences.</div>`}
    <div className="chips">
      <span className=${"chip " + (res.fieldDiffs ? "warn" : "ok")}>${res.fieldDiffs} field${res.fieldDiffs === 1 ? "" : "s"} differ</span>
      <span className=${"chip " + (res.groupDiffs ? "warn" : "ok")}>${res.groupDiffs} line group${res.groupDiffs === 1 ? "" : "s"} to review</span>
      ${res.unpairedMeters ? html`<span className="chip warn">${res.unpairedMeters} meter${res.unpairedMeters === 1 ? "" : "s"} on one side only</span>` : ""}
      <span className="grow"></span>
      <label className="toggle"><input type="checkbox" checked=${onlyBad} onChange=${e => setOnlyBad(e.target.checked)} /> Only show differences</label>
    </div>

    <h3>Bill fields</h3>
    <${FieldTable} rows=${res.billFields} onlyBad=${onlyBad} />

    ${res.meters.map(m => html`<div key=${m.key}>
      <h3>${m.title || "Meter"}<span className="sub">${m.ubmItem ? "UBM bill item " + m.ubmItem : "not in UBM"} · ${m.dssItem ? "DSS line item " + m.dssItem : "not in DSS"}</span></h3>
      ${m.note && html`<div className="msg warn">${m.note}</div>`}
      <${FieldTable} rows=${m.fields} onlyBad=${onlyBad} />
      <div style=${{ height: "10px" }}></div>
      ${m.linesElsewhere ? html`<div className="msg small">This meter's lines are compared under the meter they were combined with (see the note above).</div>`
        : html`<${GroupTable} groups=${m.groups} onlyBad=${onlyBad} />`}
    </div>`)}
  </div>`;
}

/* Batch mode (?batch=1): runs many bills one at a time and lists what each flags. */
function parseIds(text) {
  const out = [];
  String(text || "").split(/[\s,;]+/).filter(Boolean).forEach(tok => {
    const r = /^(\d+)-(\d+)(?:\/(\d+))?$/.exec(tok);
    if (r) { const a = Number(r[1]), b = Number(r[2]), st = Math.max(1, Number(r[3] || 1));
      for (let i = a; i <= b && out.length < 300; i += st) out.push(i); }
    else if (/^\d+$/.test(tok)) out.push(Number(tok));
  });
  return Array.from(new Set(out)).slice(0, 300);
}

function BatchView({ m }) {
  const [text, setText] = useState("1100000-1110000/100");
  const [run, setRun] = useState(null);
  const [stuck, setStuck] = useState([]);
  const [onlyFlagged, setOnlyFlagged] = useState(true);
  const rows = (m.batch || []).concat(stuck.filter(s => !(m.batch || []).some(r => r.id === s.id)));
  const ids = parseIds(text);
  const go = async () => {
    setStuck([]);
    setRun({ done: 0, total: ids.length });
    appsmith.triggerEvent("onBatchReset");
    await new Promise(r => setTimeout(r, 800));
    for (let i = 0; i < ids.length; i++) {
      const id = ids[i];
      appsmith.triggerEvent("onBatchOne", { id: id });
      const t0 = Date.now();
      while (!((appsmith.model.batch || []).some(r => r.id === id)) && Date.now() - t0 < 90000)
        await new Promise(r => setTimeout(r, 400));
      if (!((appsmith.model.batch || []).some(r => r.id === id)))
        setStuck(s => s.concat([{ id: id, error: "No answer within 90 s", fields: [], groups: [], notes: [] }]));
      setRun({ done: i + 1, total: ids.length });
    }
    setRun(r => Object.assign({}, r, { finished: true }));
  };
  const busy = run && !run.finished;
  const flagged = r => r.error || r.fields.length || r.groups.length;
  const shown = rows.filter(r => !onlyFlagged || flagged(r) || r.notes.length);
  return html`<div className="wrap">
    <h3>Batch test<span className="sub">Bill IDs, ranges like 1100000-1100500/10 (every 10th), up to 300</span></h3>
    <div className="search">
      <input value=${text} onChange=${e => setText(e.target.value)} style=${{ flex: 1 }} />
      <button className="btn primary" disabled=${busy || !ids.length} onClick=${go}>${busy ? "Running…" : "Run " + ids.length + " bills"}</button>
      <button className="btn" disabled=${!rows.length} onClick=${() => appsmith.triggerEvent("onBatchDownload")}>Download CSV</button>
    </div>
    ${run && html`<div className="chips">
      <span className="chip">${run.done} / ${run.total} run</span>
      <span className="chip warn">${rows.filter(r => r.error).length} errors</span>
      <span className="chip warn">${rows.filter(r => !r.error && (r.fields.length || r.groups.length)).length} with differences</span>
      <span className="chip ok">${rows.filter(r => !flagged(r)).length} clean</span>
      <span className="grow"></span>
      <label className="toggle"><input type="checkbox" checked=${onlyFlagged} onChange=${e => setOnlyFlagged(e.target.checked)} /> Only bills with flags or notes</label>
    </div>`}
    ${shown.length > 0 && html`<table>
      <thead><tr><th>Bill</th><th>Customer / vendor</th><th>Lines U/D</th><th>Differences</th><th>Notes</th><th className="r">s</th></tr></thead>
      <tbody>${shown.map(r => html`<tr key=${r.id} className=${flagged(r) ? "bad" : ""}>
        <td className="code">${r.id}${r.dss ? html`<span className="sub">DSS ${r.dss}</span>` : ""}</td>
        <td>${r.customer || ""}<span className="sub">${r.vendor || ""}</span></td>
        <td>${r.error ? "" : r.linesU + " / " + r.linesD}</td>
        <td>${r.error ? html`<span className="issue">${r.error}</span>` : r.fields.concat(r.groups).map((x, k) => html`<span key=${k} className="li">${x}</span>`)}</td>
        <td>${r.notes.map((x, k) => html`<span key=${k} className="note">${x}</span>`)}</td>
        <td className="r">${Math.round((r.ms || 0) / 1000)}</td>
      </tr>`)}</tbody>
    </table>`}
  </div>`;
}

// Picks the screen; each screen keeps its own hooks so switching never changes hook order.
function App() {
  const m = useModel();
  return m.batchMode ? html`<${BatchView} m=${m} />` : html`<${CompareApp} m=${m} />`;
}

function CompareApp({ m }) {
  const res = m.result || null;
  const [q, setQ] = useState("");
  useEffect(() => { if (res && res.q && !q) setQ(res.q); }, [res && res.q]);
  const loading = !!(res && res.loading);
  const go = () => { if (q.trim() && !loading) appsmith.triggerEvent("onLookup", { q: q.trim() }); };
  return html`<div className="wrap">
    <div className="search">
      <input value=${q} placeholder="UBM bill ID or DSS bill ID" onChange=${e => setQ(e.target.value)}
        onKeyDown=${e => { if (e.key === "Enter") go(); }} />
      <button className="btn primary" disabled=${loading || !q.trim()} onClick=${go}>${loading ? "Comparing…" : "Compare"}</button>
      <span className="hint">The DSS bill ID is the FDG ref on the UBM bill.</span>
    </div>
    ${!res && html`<div className="msg">Type a UBM bill ID or a DSS bill ID to see the bill as UBM has it next to the same bill in DSS. Bill fields and meter fields are compared side by side, and each meter's lines are grouped by the UBM code they should carry, using the DSS Prompt Support mapping, so you can see lines that are missing, coded differently or carry a different amount.</div>`}
    ${res && res.loading && html`<div className="msg">Loading bill ${res.q} from UBM and DSS…</div>`}
    ${res && res.error && html`<div className="msg err">${res.error}</div>`}
    ${res && res.options && html`<${Options} res=${res} />`}
    ${res && res.billFields && html`<${Result} key=${String(res.billId) + res.idBill + res.loadedAt} res=${res} />`}
  </div>`;
}

createRoot(document.getElementById("root")).render(html`<${App} />`);
