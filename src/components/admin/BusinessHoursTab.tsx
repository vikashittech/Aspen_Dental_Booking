import React, { useState, useEffect } from 'react';
import { BusinessHour } from '../../types/database';
import { Badge } from '../ui/Badge';
import { Clock, Save, CheckCircle2, AlertCircle } from 'lucide-react';

interface BusinessHoursTabProps {
  businessHours: BusinessHour[];
  onSaveHours: (updatedHours: BusinessHour[]) => Promise<void>;
}

export const BusinessHoursTab: React.FC<BusinessHoursTabProps> = ({
  businessHours,
  onSaveHours
}) => {
  const [hoursList, setHoursList] = useState<BusinessHour[]>(businessHours);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    setHoursList(businessHours);
  }, [businessHours]);

  const weekdayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const handleToggleOpen = (weekday: number) => {
    setHoursList(prev =>
      prev.map(item =>
        item.weekday === weekday ? { ...item, is_open: !item.is_open } : item
      )
    );
  };

  const handleTimeChange = (weekday: number, field: 'start_time' | 'end_time', value: string) => {
    setHoursList(prev =>
      prev.map(item =>
        item.weekday === weekday ? { ...item, [field]: value } : item
      )
    );
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveSuccess(false);
    try {
      await onSaveHours(hoursList);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to save business hours:', err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Save Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Practice Business Hours</h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Configure weekly operating hours. Online booking slots will automatically adhere to these time boundaries.
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={isSaving}
          className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-md shadow-teal-500/20 transition-all flex items-center gap-2 self-start sm:self-auto disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Saving Hours...' : 'Save Schedule Changes'}</span>
        </button>
      </div>

      {saveSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Business hours updated successfully! Booking slots refreshed.</span>
        </div>
      )}

      {/* Weekday Schedule Grid */}
      <div className="bg-slate-800/80 rounded-3xl border border-slate-700/80 p-6 space-y-4">
        <div className="divide-y divide-slate-700/60">
          {hoursList.map((item) => (
            <div key={item.weekday} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              
              {/* Day & Open Toggle */}
              <div className="flex items-center gap-4 w-48">
                <button
                  type="button"
                  onClick={() => handleToggleOpen(item.weekday)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    item.is_open ? 'bg-teal-500' : 'bg-slate-700'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      item.is_open ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>

                <div>
                  <span className="text-sm font-bold text-white block">{weekdayNames[item.weekday]}</span>
                  <span className={`text-[10px] font-semibold ${item.is_open ? 'text-teal-400' : 'text-slate-500'}`}>
                    {item.is_open ? 'Open for Appointments' : 'Closed'}
                  </span>
                </div>
              </div>

              {/* Time Sliders / Inputs */}
              {item.is_open ? (
                <div className="flex items-center gap-3 text-xs font-semibold text-slate-300">
                  <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-700 px-3 py-1.5 rounded-xl">
                    <span className="text-slate-500 text-[10px] uppercase font-bold">Opens:</span>
                    <input
                      type="time"
                      value={item.start_time.slice(0, 5)}
                      onChange={(e) => handleTimeChange(item.weekday, 'start_time', e.target.value)}
                      className="bg-transparent text-white focus:outline-none"
                    />
                  </div>

                  <span className="text-slate-500">to</span>

                  <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-700 px-3 py-1.5 rounded-xl">
                    <span className="text-slate-500 text-[10px] uppercase font-bold">Closes:</span>
                    <input
                      type="time"
                      value={item.end_time.slice(0, 5)}
                      onChange={(e) => handleTimeChange(item.weekday, 'end_time', e.target.value)}
                      className="bg-transparent text-white focus:outline-none"
                    />
                  </div>
                </div>
              ) : (
                <div className="text-xs text-slate-500 italic">
                  Office closed. No online bookings generated.
                </div>
              )}

            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
