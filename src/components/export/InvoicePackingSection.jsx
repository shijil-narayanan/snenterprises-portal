import PackingRowsEditor from './PackingRowsEditor';
import { FieldError } from './ExportFormSections';
import { FileIcon } from '../Icons';
import { formatQty, formatWeight, packingTotals, withPackageRanges } from '../../utils/packing';

/**
 * Commercial invoice form: optional packing list made together with the invoice.
 * Each invoice item gets packing rows; saving the invoice also saves the packing list.
 */
export default function InvoicePackingSection({ step, form, setItem, onToggle, linked, error, onPreview }) {
  const on = Boolean(form.withPacking);
  const ranged = withPackageRanges(form.items.map((it) => ({ ...it, packing: it.packing || [] })));
  const totals = packingTotals(form.items.filter((it) => it.description.trim()).map((it) => ({ ...it, packing: it.packing || [] })));

  return (
    <section className={`panel${on ? ' panel-highlight' : ''}`} id="ci-packing">
      <h2 className="panel-title"><span className="step">{step}</span> Packing list <em className="optional">optional</em></h2>
      <label className="check check-strong">
        <input type="checkbox" checked={on} onChange={(e) => onToggle(e.target.checked)} aria-label="Create packing list" />
        <span>{linked ? 'Update the linked packing list with this invoice' : 'Create a packing list with this invoice'}</span>
      </label>
      {linked && !on && (
        <p className="field-help">The existing packing list stays as it is and won’t be updated.</p>
      )}

      {on && (
        <>
          <p className="field-help ci-pack-intro">
            Enter boxes and weights for each item. The packing list is saved separately under <strong>Packing Lists</strong>,
            with the same consignee, POs, shipping, marks and terms as this invoice.
          </p>
          <div className="pl-form-items">
            {form.items.map((item, i) => {
              if (!item.description.trim()) return null;
              const info = ranged[i];
              const qty = Number(item.qty) || 0;
              const mismatch = qty > 0 && info.totals.pieces > 0 && info.totals.pieces !== qty;
              return (
                <div className="pl-form-item ci-pack-item" key={i}>
                  <div className="ci-pack-head">
                    <div>
                      <div className="strong">{i + 1}. {item.description}</div>
                      <div className="muted small">{item.hsnCode ? `HSN ${item.hsnCode} · ` : ''}{formatQty(qty)} {item.unit} invoiced</div>
                    </div>
                    <div className="ci-pack-summary" aria-label={`Packing summary ${i + 1}`}>
                      {info.packages || '—'} · {formatQty(info.totals.pieces)} {item.unit} · {formatWeight(info.totals.net)} / {formatWeight(info.totals.gross)} kg
                    </div>
                  </div>
                  {mismatch && (
                    <div className="ci-pack-warn">
                      ⚠ {formatQty(info.totals.pieces)} {item.unit} packed but {formatQty(qty)} {item.unit} invoiced — check boxes × pieces per box.
                    </div>
                  )}
                  <PackingRowsEditor rows={item.packing} onChange={(packing) => setItem(i, { packing })} />
                </div>
              );
            })}
          </div>
          <FieldError message={error} />
          <div className="ci-pack-foot">
            <div className="ci-pack-totals">
              <span><strong>{totals.boxes || 0}</strong> packages</span>
              <span>Net <strong>{formatWeight(totals.net)}</strong> kg</span>
              <span>Gross <strong>{formatWeight(totals.gross)}</strong> kg</span>
            </div>
            <button type="button" className="btn" onClick={onPreview}><FileIcon /> Preview packing list</button>
          </div>
        </>
      )}
    </section>
  );
}
