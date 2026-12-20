import React from 'react';
import { Settings } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export default function AdminSettingsView({
  platformSettings,
  setPlatformSettings,
  isSavingSettings,
  setIsSavingSettings,
  savePlatformSettings,
  recordAuditLog,
}) {
  const { addToast } = useToast();

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
        <h2 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <Settings className="w-6 h-6 text-[#14B8A6]" />
          <span>Platform & Regional Settings</span>
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Configure delivery radius, phlebotomist emergency dispatch, and tax calculations.
        </p>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm max-w-2xl space-y-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-slate-500 font-bold mb-1">Company Legal Entity</label>
            <input
              type="text"
              value={platformSettings.companyName || ''}
              onChange={(e) => setPlatformSettings((prev) => ({ ...prev, companyName: e.target.value }))}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 font-medium"
            />
          </div>
          <div>
            <label className="block text-slate-500 font-bold mb-1">Bihar GSTIN</label>
            <input
              type="text"
              value={platformSettings.gstin || ''}
              onChange={(e) => setPlatformSettings((prev) => ({ ...prev, gstin: e.target.value }))}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono text-slate-800"
            />
          </div>
          <div>
            <label className="block text-slate-500 font-bold mb-1">Drug License Numbers</label>
            <input
              type="text"
              value={platformSettings.drugLicense || ''}
              onChange={(e) => setPlatformSettings((prev) => ({ ...prev, drugLicense: e.target.value }))}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono text-slate-800"
            />
          </div>
          <div>
            <label className="block text-slate-500 font-bold mb-1">Central Laboratory Hub</label>
            <input
              type="text"
              value={platformSettings.centralLabHub || ''}
              onChange={(e) => setPlatformSettings((prev) => ({ ...prev, centralLabHub: e.target.value }))}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800"
            />
          </div>
          <div>
            <label className="block text-slate-500 font-bold mb-1">Support Phone Helpline</label>
            <input
              type="text"
              value={platformSettings.supportPhone || ''}
              onChange={(e) => setPlatformSettings((prev) => ({ ...prev, supportPhone: e.target.value }))}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono text-slate-800"
            />
          </div>
          <div>
            <label className="block text-slate-500 font-bold mb-1">Support Email</label>
            <input
              type="text"
              value={platformSettings.supportEmail || ''}
              onChange={(e) => setPlatformSettings((prev) => ({ ...prev, supportEmail: e.target.value }))}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800"
            />
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            disabled={isSavingSettings}
            onClick={async () => {
              if (isSavingSettings) return;
              setIsSavingSettings(true);
              try {
                const saved = await savePlatformSettings(platformSettings);
                setPlatformSettings(saved);
                recordAuditLog({
                  action: 'PLATFORM_SETTINGS_UPDATE',
                  actionTitle: 'Platform & Regional Settings Updated',
                  module: 'Settings',
                  details: `Updated settings for ${saved.companyName} (Hub: ${saved.centralLabHub}).`,
                  severity: 'info',
                  status: 'Success',
                }).catch(() => {});
                addToast('Platform and regional operational settings saved to database!', 'success');
              } catch (err) {
                addToast(`Failed to save settings: ${err?.message || 'Database error'}`, 'error');
              } finally {
                setIsSavingSettings(false);
              }
            }}
            className="px-5 py-2.5 bg-[#14B8A6] hover:bg-[#0d9488] text-white font-bold rounded-xl shadow-xs transition cursor-pointer disabled:opacity-50"
          >
            {isSavingSettings ? 'Saving Settings...' : 'Save Platform Settings'}
          </button>
        </div>
      </div>
    </div>
  );
}
