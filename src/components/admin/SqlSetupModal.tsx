import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { SUPABASE_SQL_SCHEMA } from '../../lib/sqlSchema';
import { Copy, Check, Terminal, ShieldCheck, Database } from 'lucide-react';

interface SqlSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SqlSetupModal: React.FC<SqlSetupModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="2xl" title="Supabase SQL Schema & Admin Setup">
      <div className="space-y-4 text-slate-700 text-xs sm:text-sm">
        
        <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 text-teal-950 space-y-2">
          <div className="flex items-center gap-2 font-bold text-sm">
            <Database className="w-4 h-4 text-teal-700" />
            <span>Supabase Database DDL Script</span>
          </div>
          <p className="text-xs text-teal-800">
            Copy and paste this SQL script into your <strong>Supabase Dashboard → SQL Editor</strong> to automatically construct all 6 required tables, foreign keys, RLS security policies, and initial business hours.
          </p>
        </div>

        <div className="relative rounded-2xl bg-slate-950 text-emerald-400 p-4 font-mono text-xs overflow-x-auto max-h-60 border border-slate-800">
          <button
            onClick={handleCopy}
            className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-sans text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Copied SQL!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-300" />
                <span>Copy SQL Script</span>
              </>
            )}
          </button>
          <pre>{SUPABASE_SQL_SCHEMA}</pre>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <ShieldCheck className="w-4 h-4 text-cyan-600" />
            <span>How to Grant Admin Access (`admin_users.user_id`)</span>
          </div>
          <ol className="list-decimal list-inside space-y-1 text-slate-600">
            <li>Create an email/password account in <strong>Supabase Auth → Users</strong> (or log in via Auth).</li>
            <li>Copy the user's UUID from the Supabase Auth dashboard.</li>
            <li>Execute SQL: <code className="bg-slate-200 text-slate-900 px-1.5 py-0.5 rounded">INSERT INTO public.admin_users (user_id) VALUES ('YOUR_USER_UUID');</code></li>
          </ol>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs"
          >
            Close
          </button>
        </div>

      </div>
    </Modal>
  );
};
