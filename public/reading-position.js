export function positionKey(fingerprint) {
  return 'folio.reading-position.v1.' + fingerprint;
}

export function readPosition(key, pageCount) {
  try {
    const entry = JSON.parse(localStorage.getItem(key));
    if (Number.isInteger(entry?.page) && entry.page >= 1 && entry.page <= pageCount &&
        Number.isFinite(entry.offset) && entry.offset >= 0 && entry.offset <= 1) {
      return entry;
    }
  } catch {}
  return null;
}

export function writePosition(key, entry) {
  try {
    localStorage.setItem(key, JSON.stringify(entry));
    return true;
  } catch {
    return false;
  }
}
