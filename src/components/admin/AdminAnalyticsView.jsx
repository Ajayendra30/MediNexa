import React from 'react';
import { BarChart2, Download } from 'lucide-react';
import { DEFAULT_LOCATIONS } from '../../context/LocationContext';

export default function AdminAnalyticsView({
  medicineOrders = [],
  diagnosticLabBookings = [],
  wellnessBookings = [],
  appointmentsList = [],
  patientsWithLiveCounts = [],
  executivesList = [],
  prescriptionsList = [],
  totalRevenueNumber = 0,
  revenueGrowthTrend = '',
  isActiveRevenueRecord,
  downloadCsv,
}) {
  const activeOrders = medicineOrders.filter(isActiveRevenueRecord);
  const activeLabs = diagnosticLabBookings.filter(isActiveRevenueRecord);
  const activeWellness = wellnessBookings.filter(isActiveRevenueRecord);
  const activeAppts = appointmentsList.filter(isActiveRevenueRecord);
  const totalActiveTransactions = activeOrders.length + activeLabs.length + activeWellness.length + activeAppts.length;
  const avgOrderValue = totalActiveTransactions > 0 ? totalRevenueNumber / totalActiveTransactions : 0;

  const allDiagnosticItems = [...diagnosticLabBookings, ...wellnessBookings].filter(
    (b) => !String(b.status || '').toLowerCase().includes('cancel') && !String(b.status || '').toLowerCase().includes('reject')
  );
  const completedDiagnosticItems = allDiagnosticItems.filter((b) => {
    const s = String(b.status || '').toLowerCase();
    return Boolean(
      b.isPublished ||
        b.reportUrl ||
        s.includes('publish') ||
        s.includes('ready') ||
        s.includes('complete') ||
        s.includes('verified')
    );
  });
  const diagnosticFulfillmentRate =
    allDiagnosticItems.length > 0 ? Math.round((completedDiagnosticItems.length / allDiagnosticItems.length) * 1000) / 10 : 0;
  const activeBiharHubs = DEFAULT_LOCATIONS.filter((loc) => loc.active !== false);
  const uniqueActiveHubCount = activeBiharHubs.length;

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <BarChart2 className="w-6 h-6 text-[#14B8A6]" />
            <span>Executive Clinical & Revenue Analytics</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Live performance summary across MEDINEXA Patna, Bihar diagnostics, pharmacy, and clinical services.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            const headers = ['Executive Metric', 'Value', 'Growth / Status', 'Region / Scope'];
            const rows = [
              ['Average Order / Booking Value', `₹${avgOrderValue.toFixed(2)}`, revenueGrowthTrend, `${totalActiveTransactions} active transactions`],
              ['Diagnostic Fulfillment Rate', `${diagnosticFulfillmentRate}%`, `${completedDiagnosticItems.length} of ${allDiagnosticItems.length} completed`, 'Bihar Diagnostic Hubs'],
              ['Active Bihar Hubs & Pincodes', `${uniqueActiveHubCount}`, `${executivesList.length} field executives`, 'Bihar State'],
              ['Total Active Revenue', `₹${totalRevenueNumber.toFixed(2)}`, revenueGrowthTrend, 'All Services'],
              ['Total Registered Patients', String(patientsWithLiveCounts.length), 'Active database accounts', 'All Regions'],
              ['Total Diagnostic & Wellness Bookings', String(allDiagnosticItems.length), `${completedDiagnosticItems.length} reports ready`, 'All Labs'],
              ['Total Medicine Orders', String(medicineOrders.length), `${activeOrders.length} active`, 'Patna, Bihar Central Pharmacy'],
              ['Total Prescriptions', String(prescriptionsList.length), `${prescriptionsList.filter((p) => p.status === 'Approved').length} approved`, 'Chief Pharmacist Queue'],
            ];
            downloadCsv('MEDINEXA_Executive_Analytics.csv', headers, rows);
          }}
          className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 shrink-0 self-start sm:self-auto cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Export Analytics CSV</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-2">
          <span className="text-xs text-slate-400 font-bold uppercase">Average Order Value</span>
          <div className="text-2xl font-black text-slate-900">₹{avgOrderValue.toFixed(2)}</div>
          <span className="text-xs text-emerald-600 font-bold">
            {revenueGrowthTrend} ({totalActiveTransactions} active)
          </span>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-2">
          <span className="text-xs text-slate-400 font-bold uppercase">Diagnostic Fulfillment Rate</span>
          <div className="text-2xl font-black text-slate-900">{diagnosticFulfillmentRate}%</div>
          <span className="text-xs text-emerald-600 font-bold">
            {completedDiagnosticItems.length} / {allDiagnosticItems.length} reports ready
          </span>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-2">
          <span className="text-xs text-slate-400 font-bold uppercase">Active Bihar Pin Codes</span>
          <div className="text-2xl font-black text-slate-900">{uniqueActiveHubCount}</div>
          <span className="text-xs text-teal-600 font-bold">
            {patientsWithLiveCounts.length} Registered Patients • {executivesList.length} Executives
          </span>
        </div>
      </div>
    </div>
  );
}
