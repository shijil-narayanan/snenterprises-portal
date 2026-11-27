import { PlusIcon, TrashIcon } from '../Icons';
import { emptyPackingRow, formatWeight, rowTotals } from '../../utils/packing';

/**
 * Packing rows for one item: boxes × pieces per box, net and gross weight per box.
 * Shared by the packing list form and the commercial invoice form.
 */
export default function PackingRowsEditor({ rows, onChange }) {
  const list = rows?.length ? rows : [emptyPackingRow()];
  const setRow = (j, changes) => onChange(list.map((r, k) => (k === j ? { ...r, ...changes } : r)));
  const removeRow = (j) => onChange(list.length > 1 ? list.filter((_, k) => k !== j) : [emptyPackingRow()]);
  const addRow = () => onChange([...list, emptyPackingRow()]);

  return (
    <>
      <div className="pl-pack-wrap">
        <table className="pl-pack-table">
          <thead>
            <tr>
              <th>Boxes</th><th>Pieces / box</th><th>NT. WT / box (kg)</th><th>GR. WT / box (kg)</th>
              <th className="num">Total NT (kg)</th><th className="num">Total GR (kg)</th><th />
            </tr>
          </thead>
          <tbody>
            {list.map((r, j) => {
              const t = rowTotals(r);
              return (
                <tr key={j}>
                  <td><input type="number" min="0" step="1" className="input num" aria-label="Boxes" value={r.boxes} onChange={(e) => setRow(j, { boxes: e.target.value })} /></td>
                  <td><input type="number" min="0" step="any" className="input num" aria-label="Pieces per box" value={r.piecesPerBox} onChange={(e) => setRow(j, { piecesPerBox: e.target.value })} /></td>
                  <td><input type="number" min="0" step="0.001" className="input num" aria-label="Net weight per box" value={r.netPerBox} onChange={(e) => setRow(j, { netPerBox: e.target.value })} /></td>
                  <td><input type="number" min="0" step="0.001" className="input num" aria-label="Gross weight per box" value={r.grossPerBox} onChange={(e) => setRow(j, { grossPerBox: e.target.value })} /></td>
                  <td className="num">{formatWeight(t.net)}</td>
                  <td className="num">{formatWeight(t.gross)}</td>
                  <td>
                    <button type="button" className="icon-btn icon-btn-danger" title="Remove packing row"
                      aria-label={`Remove packing row ${j + 1}`} onClick={() => removeRow(j)}><TrashIcon size={14} /></button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <button type="button" className="link-btn" onClick={addRow}><PlusIcon size={14} /> Add packing row</button>
      <span className="field-help pl-row-hint"> — use another row when boxes hold different quantities or weights</span>
    </>
  );
}
