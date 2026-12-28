"""Writes the Bill Compare page into the Appsmith git export."""
import json, os, sys, uuid
import openpyxl

HERE = os.path.dirname(os.path.abspath(__file__))  # dss2
REPO = sys.argv[1]
XLSX = sys.argv[2]
PAGE = "Bill Compare"
P = os.path.join(REPO, "pages", PAGE)
APP = "69b3c75b26f98c430b11739e"


def sync_id(existing_path=None):
    if existing_path and os.path.exists(existing_path):
        return json.load(open(existing_path)).get("gitSyncId")
    return APP + "_" + str(uuid.uuid4())


def write(rel, data):
    path = os.path.join(P, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        if isinstance(data, str):
            f.write(data)
        else:
            json.dump(data, f, indent=2, ensure_ascii=False)


def read(name):
    return open(os.path.join(HERE, name)).read()


# ---- mapping from the DSS Prompt Support sheet ----
wb = openpyxl.load_workbook(XLSX, data_only=True)
items = []
for r in list(wb["Items"].iter_rows(values_only=True))[1:]:
    desc, code, typ, cat, _sort, fdg = (list(r) + [None] * 6)[:6]
    if not code or cat == "Non-billing":
        continue
    items.append([str(desc or "").strip(), str(code).strip().upper(), str(typ or "").strip(),
                  str(cat or "").strip(), str(fdg or "").strip()])
uom = set()
for r in list(wb["UBM UOM Supported"].iter_rows(values_only=True))[1:]:
    if r[0] and r[1]:
        uom.add((str(r[0]) + str(r[1])).upper().replace(" ", ""))
ds = {}
for r in list(wb["Line Item Descriptions"].iter_rows(values_only=True))[1:]:
    if r[0] and r[1]:
        ds[str(r[0]).strip().lower()] = [str(r[1]).strip().upper(), str(r[4] or "").strip(), str(r[5] or "").strip()]
mapping = {"items": items, "ds": ds, "uom": sorted(uom)}
js = read("BillCompare.tpl.js").replace("__MAPPING__", json.dumps(mapping, ensure_ascii=False))
print("mapping items", len(items), "ds", len(ds), "uom", len(uom))

# ---- page ----
write(PAGE + ".json", {
    "gitSyncId": sync_id(os.path.join(P, PAGE + ".json")),
    "unpublishedPage": {
        "isHidden": False,
        "layouts": [{"dsl": {
            "backgroundColor": "none", "bottomRow": 1500, "canExtend": True, "containerStyle": "none",
            "detachFromLayout": True, "dynamicBindingPathList": [], "leftColumn": 0, "minHeight": 1100,
            "parentColumnSpace": 1, "parentRowSpace": 1, "rightColumn": 1224, "snapColumns": 64,
            "snapRows": 108, "topRow": 0, "type": "CANVAS_WIDGET", "version": 94, "widgetId": "0",
            "widgetName": "MainContainer"}}],
        "name": PAGE,
        "slug": "bill-compare"
    }
})

# ---- JS object ----
write("jsobjects/BillCompare/BillCompare.js", js)
write("jsobjects/BillCompare/metadata.json", {
    "gitSyncId": sync_id(os.path.join(P, "jsobjects/BillCompare/metadata.json")),
    "id": PAGE + "_BillCompare",
    "unpublishedCollection": {"name": "BillCompare", "pageId": PAGE, "pluginId": "js-plugin",
                              "pluginType": "JS", "variables": []}
})
FUNCS = ["mapping", "aliases", "infoCodes", "initPage", "_runner", "_friendly", "_runners", "lookup", "choose", "_day", "_open", "_clientCode", "_addr", "_meterField", "_unitFactors", "_acctBase", "_currentCharges", "_balanceNotes", "_serviceAccount", "_sameUtility", "_utilityField", "_unit", "_load", "batchReset", "batchOne", "_batchRow", "batchCsv",
         "_val", "_json", "_pick", "_norm", "_status", "_field", "_billFields", "_meterFields", "_dsCode", "_type",
         "_num", "_compare", "_bad", "_groups"]
ASYNC = {"lookup", "choose", "_open", "_load", "batchOne", "batchReset"}
ARGS = {"_runner": ["query"], "_clientCode": ["c", "ubmValue"], "_addr": ["s"], "_meterField": ["u", "d"], "_unitFactors": ["dssUnit", "ubmUnit"], "_acctBase": ["x"], "_currentCharges": ["u", "h", "cur"], "_balanceNotes": ["fs"], "_serviceAccount": ["u", "d", "x"], "_sameUtility": ["a", "b"], "_utilityField": ["u", "d", "x"], "_unit": ["x"], "_load": ["R", "opt"], "batchOne": ["id"], "_batchRow": ["id", "res", "ms", "err"], "_friendly": ["e"], "lookup": ["q"], "choose": ["opt"], "_day": ["iso", "add"],
        "_open": ["R", "opt", "q"], "_val": ["x"], "_json": ["s"], "_pick": ["obj", "keys"], "_norm": ["s"],
        "_status": ["kind", "u", "d"], "_field": ["code", "label", "kind", "u", "d"], "_billFields": ["u", "h"],
        "_meterFields": ["u", "d"], "_dsCode": ["desc", "M", "ubmCodes"], "_type": ["hasUse", "hasChg"], "_num": ["x"],
        "_compare": ["ubmRows", "h", "dssRows"], "_bad": ["status"], "_groups": ["uLines", "dLines", "M", "ubmCodes", "commodity"]}
for fn in FUNCS:
    assert ("\t" + fn + "(") in js or ("async " + fn + "(") in js, fn
    meta = os.path.join(P, "queries", "BillCompare-" + fn, "metadata.json")
    action = {
        "actionConfiguration": {"encodeParamsToggle": True, "jsArguments": [], "paginationType": "NONE",
                                "timeoutInMillisecond": 60000 if fn in ASYNC else 10000},
        "collectionId": PAGE + "_BillCompare", "confirmBeforeExecute": False,
        "datasource": {"isAutoGenerated": False, "name": "UNUSED_DATASOURCE", "pluginId": "js-plugin"},
        "dynamicBindingPathList": [{"key": "body"}],
        "fullyQualifiedName": "BillCompare." + fn, "name": fn, "pageId": PAGE,
        # initPage runs on page load, so a ?bill_id= link opens straight on that bill
        "runBehaviour": "ON_PAGE_LOAD" if fn == "initPage" else "MANUAL", "userSetOnLoad": fn == "initPage"
    }
    args = ARGS.get(fn, [])
    action["actionConfiguration"]["jsArguments"] = [{"name": a} for a in args]
    write("queries/BillCompare-" + fn + "/metadata.json", {
        "gitSyncId": sync_id(meta), "id": PAGE + "_BillCompare." + fn,
        "pluginId": "js-plugin", "pluginType": "JS", "unpublishedAction": action})


# ---- DB queries ----
def db_query(name, sql, ds, plugin, run, timeout, dynamic=True):
    write("queries/%s/%s.txt" % (name, name), sql)
    write("queries/%s/metadata.json" % name, {
        "gitSyncId": sync_id(os.path.join(P, "queries", name, "metadata.json")),
        "id": PAGE + "_" + name, "pluginId": plugin, "pluginType": "DB",
        "unpublishedAction": {
            "actionConfiguration": {"body": sql, "encodeParamsToggle": True, "paginationType": "NONE",
                                    "pluginSpecifiedTemplates": [{"value": False}],
                                    "timeoutInMillisecond": timeout},
            "confirmBeforeExecute": False,
            "datasource": {"id": ds, "isAutoGenerated": False, "name": ds, "pluginId": plugin},
            "dynamicBindingPathList": [{"key": "body"}] if dynamic else [],
            "name": name, "pageId": PAGE, "runBehaviour": run, "userSetOnLoad": False}})


PG, MS = "postgres-plugin", "mssql-plugin"
for n in ["ubm_find_by_id", "ubm_find_by_ref", "ubm_bill"]:
    db_query(n, read(n + ".sql"), "UBM_Database", PG, "MANUAL", 55000)
for n in ["dss_find_bill", "dss_bill", "dss_bill_lines"]:
    db_query(n, read(n + ".sql"), "DSS_Database", MS, "MANUAL", 55000)


# ---- widgets ----
def base(name, key, top, bottom, left, right):
    return {"bottomRow": bottom, "isLoading": False, "isVisible": True, "key": key, "leftColumn": left,
            "maxDynamicHeight": 9000, "minDynamicHeight": 4, "mobileBottomRow": bottom,
            "mobileLeftColumn": left, "mobileRightColumn": right, "mobileTopRow": top,
            "parentColumnSpace": 16.453125, "parentId": "0", "parentRowSpace": 10, "renderMode": "CANVAS",
            "rightColumn": right, "topRow": top, "version": 1, "widgetId": key.replace("_k", "_w"),
            "widgetName": name}


heading = base("BC_Heading", "bc_heading_k", 1, 5, 0, 35)
heading.update({
    "animateLoading": True, "borderRadius": "{{appsmith.theme.borderRadius.appBorderRadius}}", "boxShadow": "none",
    "dynamicBindingPathList": [{"key": "borderRadius"}, {"key": "textColor"}, {"key": "fontFamily"}],
    "dynamicTriggerPathList": [], "fontFamily": "{{appsmith.theme.fontFamily.appFont}}", "fontSize": "1.25rem",
    "fontStyle": "BOLD", "text": "Bill Compare: UBM vs DSS", "textAlign": "LEFT",
    "textColor": "{{(appsmith.theme.colors.backgroundColor === '#ffffff' ? appsmith.theme.colors.textStrongColor : '#f1f5f9')}}",
    "type": "TEXT_WIDGET"})
write("widgets/BC_Heading.json", heading)




def custom(name, key, top, bottom, left, right, src, model, events, height, extra=None):
    w = base(name, key, top, bottom, left, right)
    w.update({
        "backgroundColor": "{{appsmith.theme.colors.surfaceColor}}" if height == "AUTO_HEIGHT" else "transparent",
        "borderColor": "{{appsmith.theme.colors.borderColor}}" if height == "AUTO_HEIGHT" else "transparent",
        "borderRadius": "{{appsmith.theme.borderRadius.appBorderRadius}}", "borderWidth": "0", "boxShadow": "none",
        "defaultModel": model,
        "dynamicBindingPathList": ([{"key": "backgroundColor"}, {"key": "borderColor"}] if height == "AUTO_HEIGHT" else [])
        + [{"key": "borderRadius"}, {"key": "theme"}, {"key": "defaultModel"}],
        "dynamicHeight": height, "dynamicPropertyPathList": [],
        "dynamicTriggerPathList": [{"key": e} for e in events], "events": list(events), "isCanvas": False,
        "needsErrorInfo": False, "responsiveBehavior": "fill", "shouldScrollContents": False,
        "srcDoc": src, "uncompiledSrcDoc": src, "theme": "{{appsmith.theme}}", "type": "CUSTOM_WIDGET"})
    w.update(events)
    w.update(extra or {})
    return w


# initPage runs on page load (see the JS functions above), so there is no PageInit widget.
old = os.path.join(P, "widgets", "PageInit.json")
if os.path.exists(old):
    os.remove(old)

write("widgets/CompareView.json", custom(
    "CompareView", "bc_view_k", 7, 120, 0, 64,
    {"css": read("view.css"), "html": "<div id=\"root\"></div>", "js": read("view.js")},
    "{{ ({ result: appsmith.store.bcResult || null, batchMode: !!appsmith.URL.queryParams.batch, batch: appsmith.store.bcBatch || [] }) }}",
    {"onLookup": "{{ BillCompare.lookup(self.q || '') }}",
     "onChoose": "{{ BillCompare.choose(self.opt || null) }}",
     "onBatchReset": "{{ BillCompare.batchReset() }}",
     "onBatchOne": "{{ BillCompare.batchOne(self.id) }}",
     "onBatchDownload": "{{ download(BillCompare.batchCsv(), 'bill-compare-batch.csv', 'text/csv') }}",
     "onOpenUbm": "{{ navigateTo('https://navigator.appsmith.com/app/ubm-native-app/full-bill-6901c3d936696766c12a28a7', { bill_id: self.billId }, 'NEW_WINDOW') }}"},
    "AUTO_HEIGHT"))

# ---- register the page ----
app_path = os.path.join(REPO, "application.json")
app = json.load(open(app_path))
if not any(p["id"] == PAGE for p in app["pages"]):
    app["pages"].append({"id": PAGE, "isDefault": False})
    with open(app_path, "w") as f:
        json.dump(app, f, indent=2, ensure_ascii=False)
print("written to", P)
