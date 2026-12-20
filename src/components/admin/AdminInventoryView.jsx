import React from 'react';
import { Layers, Download, UploadCloud, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export default function AdminInventoryView({
  adminMedicines = [],
  setAdminMedicines,
  onOpenUploadInventory,
  downloadCsv,
}) {
  const { addToast } = useToast();
  const lowStockItems = adminMedicines.filter((m) => (m.stock || 0) < (m.threshold || 50));

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Layers className="w-6 h-6 text-[#14B8A6]" />
            <span>Central Warehouse Stock & Reorder Levels</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Automated low-stock threshold monitoring for Bihar regional hubs.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              const headers = ['Medicine Name', 'Rack Location', 'Current Stock', 'Safety Threshold', 'Batch', 'Expiry Date'];
              const rows = adminMedicines.map((m) => [
                m.name,
                m.rackLocation || 'WH-PAT-01',
                m.stock,
                m.threshold || 50,
                m.batch || 'BT-2026',
                m.expiry || 'Dec 2027',
              ]);
              downloadCsv('MEDINEXA_Warehouse_Inventory.csv', headers, rows);
              addToast('Exported warehouse inventory to CSV', 'success');
            }}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 self-start sm:self-auto cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export Stock CSV</span>
          </button>
          <button
            type="button"
            onClick={onOpenUploadInventory}
            className="bg-teal-50 hover:bg-teal-100 text-[#008F83] border border-teal-200/80 px-4 py-2.5 rounded-xl text-xs font-bold transition inline-flex items-center justify-center text-center gap-2 shrink-0 self-start sm:self-auto shadow-xs cursor-pointer"
          >
            <UploadCloud className="w-4 h-4" />
            <span>Upload Inventory (CSV)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setAdminMedicines((prev) => prev.map((m) => ({ ...m, stock: m.stock + 200 })));
              addToast('Bulk Restock purchase order issued to manufacturers (+200 all items)!', 'success');
            }}
            className="bg-[#14B8A6] hover:bg-[#0d9488] text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-sm transition inline-flex items-center justify-center text-center shrink-0 self-start sm:self-auto cursor-pointer"
          >
            Bulk Restock All
          </button>
        </div>
      </div>

      {lowStockItems.length > 0 ? (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center justify-between gap-3 text-xs text-amber-800">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <span>
              <strong>Stock Warning:</strong> {lowStockItems.length} medicine{lowStockItems.length > 1 ? 's' : ''} dropped below safe threshold:{' '}
              {lowStockItems.slice(0, 3).map((m) => `${m.name} (${m.stock} units)`).join(', ')}
              {lowStockItems.length > 3 ? `, +${lowStockItems.length - 3} more` : ''}.
            </span>
          </div>
        </div>
      ) : (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center justify-between gap-3 text-xs text-emerald-800">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>
              <strong>Stock Optimal:</strong> All pharmaceuticals and diagnostics are operating safely above minimum reserve thresholds.
            </span>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-100">
              <tr>
                <th className="py-3 px-4 font-bold">Item Name</th>
                <th className="py-3 px-4 font-bold">Rack Location</th>
                <th className="py-3 px-4 font-bold text-center">Current Stock</th>
                <th className="py-3 px-4 font-bold text-center">Safety Threshold</th>
                <th className="py-3 px-4 font-bold text-right">Quick Restock</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {adminMedicines.map((m) => (
                <tr key={m.id} className="hover:bg-slate-50/50 transition">
                  <td className="py-3 px-4 font-bold text-slate-900">{m.name}</td>
                  <td className="py-3 px-4 font-mono text-slate-500">{m.rackLocation || 'WH-PAT-01'}</td>
                  <td className="py-3 px-4 text-center font-mono font-bold text-slate-800">{m.stock}</td>
                  <td className="py-3 px-4 text-center font-mono text-slate-500">{m.threshold || 50}</td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        setAdminMedicines((prev) =>
                          prev.map((it) => (it.id === m.id ? { ...it, stock: it.stock + 100 } : it))
                        );
                        addToast(`+100 units added to ${m.name}`, 'success');
                      }}
                      className="px-3 py-1 bg-[#14B8A6] hover:bg-[#0d9488] text-white rounded-lg text-xs font-bold transition shadow-xs inline-flex items-center justify-center text-center cursor-pointer"
                    >
                      Restock +100
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
