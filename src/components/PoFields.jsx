import DateInput from './DateInput';
import { PlusIcon, TrashIcon } from './Icons';
import { MAX_POS, emptyPo } from '../utils/po';

/** PO number + date rows (optional), with "Add another PO" up to MAX_POS. */
export default function PoFields({ pos, onChange }) {
  const rows = pos?.length ? pos : [emptyPo()];
  const setRow = (i, changes) => onChange(rows.map((p, j) => (j === i ? { ...p, ...changes } : p)));
  const remove = (i) => onChange(rows.length > 1 ? rows.filter((_, j) => j !== i) : [emptyPo()]);
  const add = () => onChange([...rows, emptyPo()].slice(0, MAX_POS));

  return (
    <div className="po-fields">
      {rows.map((po, i) => (
        <div className={`po-row${rows.length > 1 ? ' po-row-multi' : ''}`} key={i}>
          <label className="field">
            <span>{rows.length > 1 ? `PO number ${i + 1}` : 'PO number'} <em className="optional">optional</em></span>
            <input className="input" aria-label={`PO number ${i + 1}`} value={po.number} onChange={(e) => setRow(i, { number: e.target.value })} />
          </label>
          <label className="field">
            <span>{rows.length > 1 ? `PO date ${i + 1}` : 'PO date'} <em className="optional">optional</em></span>
            <DateInput value={po.date} onChange={(v) => setRow(i, { date: v })} />
          </label>
          {rows.length > 1 && (
            <button type="button" className="icon-btn icon-btn-danger po-remove" onClick={() => remove(i)}
              title={`Remove PO ${i + 1}`} aria-label={`Remove PO ${i + 1}`}><TrashIcon /></button>
          )}
        </div>
      ))}
      {rows.length < MAX_POS && (
        <button type="button" className="link-btn" onClick={add}><PlusIcon size={14} /> Add another PO</button>
      )}
    </div>
  );
}
