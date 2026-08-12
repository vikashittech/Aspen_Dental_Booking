import React, { useState } from 'react';
import { BlockedDate } from '../../types/database';
import { formatDateFriendly, toISODateString } from '../../lib/dateUtils';
import { Modal } from '../ui/Modal';
import { CalendarX, Plus, Trash2, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface BlockedDatesTabProps {
  blockedDates: BlockedDate[];
  onAddBlockedDate: (date: string, reason: string) => Promise<void>;
  onDeleteBlockedDate: (id: string) => Promise<void>;
}

export const BlockedDatesTab: React.FC<BlockedDatesTabProps> = ({
  blockedDates,
  onAddBlockedDate,
  onDeleteBlockedDate
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newDateStr, setNewDateStr] = useState(toISODateString(new Date()));
  const [newReason, setNewReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDateStr || !newReason.trim()) return;
    setIsSubmitting(true);
    try {
      await onAddBlockedDate(newDateStr, newReason.trim());
      setIsModalOpen(false);
      setNewReason('');
    } catch (err) {
      console.error('Failed to add blocked date:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Blocked Dates & Office Closures</h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Block specific calendar dates for national holidays, staff training, or clinic maintenance.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-bold text-xs shadow-md shadow-teal-500/20 transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Block Calendar Date</span>
        </button>
      </div>

      {/* Blocked Dates List */}
      <div className="bg-slate-800/80 rounded-3xl border border-slate-700/80 p-6 space-y-4">
        {blockedDates.length === 0 ? (
          <div className="p-8 text-center bg-slate-900/50 rounded-2xl border border-slate-800 text-slate-400 text-xs">
            No blocked dates currently configured. The clinic accepts appointments according to regular business hours.
          </div>
        ) : (
          <div className="divide-y divide-slate-700/60">
            {blockedDates.map((item) => (
              <div key={item.id} className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
                    <CalendarX className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-sm font-bold text-white block">
                      {formatDateFriendly(item.blocked_date)}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">{item.reason}</span>
                  </div>
                </div>

                <button
                  onClick={() => onDeleteBlockedDate(item.id)}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-slate-900 transition-colors"
                  title="Unblock Date"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Modal */}
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Block Calendar Date"
        >
          <form onSubmit={handleAdd} className="space-y-4">
            
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 block">Select Date to Block *</label>
              <input
                type="date"
                required
                min={toISODateString(new Date())}
                value={newDateStr}
                onChange={(e) => setNewDateStr(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 block">Reason for Closure *</label>
              <input
                type="text"
                required
                placeholder="e.g., Labor Day Public Holiday"
                value={newReason}
                onChange={(e) => setNewReason(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2 rounded-xl bg-teal-600 text-white font-bold text-xs"
              >
                {isSubmitting ? 'Blocking...' : 'Confirm Block'}
              </button>
            </div>

          </form>
        </Modal>
      )}

    </div>
  );
};
