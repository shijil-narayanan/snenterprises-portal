// Purchase orders on invoices: up to MAX_POS (3), each with an optional number and date.
// Older records stored a single poNumber / poDate; they are read as a one-PO list.

export const MAX_POS = 3;

export const emptyPo = () => ({ number: '', date: '' });

/** The POs of a record (new `pos` list, or the old single poNumber/poDate), without empty rows. */
export function readPos(record) {
  const list = Array.isArray(record?.pos)
    ? record.pos
    : record?.poNumber || record?.poDate ? [{ number: record.poNumber, date: record.poDate }] : [];
  return list
    .map((p) => ({ number: (p?.number ?? '').toString().trim(), date: p?.date || '' }))
    .filter((p) => p.number || p.date)
    .slice(0, MAX_POS);
}

/** POs for a form: at least one (possibly empty) row to type into. */
export function formPos(record) {
  const list = readPos(record);
  return list.length ? list : [emptyPo()];
}

/** What to save: the list, plus the first PO in poNumber/poDate for older screens and searches. */
export function posRecord(data) {
  const pos = readPos({ pos: Array.isArray(data?.pos) ? data.pos : readPos(data) });
  return { pos, poNumber: pos[0]?.number || '', poDate: pos[0]?.date || '' };
}

/** "KC/889, KC/901" */
export const poNumbersText = (record) => readPos(record).map((p) => p.number).filter(Boolean).join(', ');
