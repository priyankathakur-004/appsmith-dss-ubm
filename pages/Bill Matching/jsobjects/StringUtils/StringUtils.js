export default {
    normalizeBasic(val) {
        if (!val) return "";
        return String(val).trim().toLowerCase();
    }
}