import React, { useState } from 'react';
import { supabase, isSupabaseConfigured, checkIsAdminUser, setMockAdminSession } from '../lib/supabase';
import { SqlSetupModal } from '../components/admin/SqlSetupModal';
import { Sparkles, ShieldCheck, Lock, Mail, ArrowLeft, Loader2, AlertCircle, Database } from 'lucide-react';

interface AdminLoginProps {
  onLoginSuccess: (userId: string, email: string) => void;
  onBackToPublicSite: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({
  onLoginSuccess,
  onBackToPublicSite
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSqlModalOpen, setIsSqlModalOpen] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);

    try {
      if (isSupabaseConfigured) {
        // Step 1 & 2: Sign in with Supabase Auth
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password: password.trim()
        });

        if (error || !data.user) {
          throw new Error(error?.message || 'Invalid login email or password.');
        }

        const authenticatedUserId = data.user.id;

        // Step 5 & 6: Check user.id in admin_users.user_id
        const isAdmin = await checkIsAdminUser(authenticatedUserId);

        if (!isAdmin) {
          // Rule 8: Exact text required by prompt
          setErrorMessage('You are signed in, but you are not authorized as an admin.');
          setIsLoading(false);
          return;
        }

        // Allowed access
        onLoginSuccess(authenticatedUserId, data.user.email || email);
      } else {
        // Demo offline fallback mode if environment variables aren't initialized yet
        setMockAdminSession(true);
        onLoginSuccess('admin-demo-id', email || 'admin@apexdental.com');
      }
    } catch (err: any) {
      console.error('Login error:', err);
      setErrorMessage(err.message || 'Failed to authenticate. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoAccess = () => {
    setMockAdminSession(true);
    onLoginSuccess('admin-demo-id', 'admin@apexdental.com');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Back Button */}
      <div className="absolute top-6 left-6 z-10">
        <button
          onClick={onBackToPublicSite}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 font-semibold text-xs border border-white/10 backdrop-blur-md transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Clinic Website</span>
        </button>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md space-y-6 text-center z-10">
        
        {/* Logo */}
        <div className="inline-flex p-3 rounded-2xl bg-gradient-to-tr from-teal-500 to-cyan-400 shadow-xl shadow-cyan-500/20">
          <Sparkles className="w-8 h-8 text-slate-950 fill-teal-950" />
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            ApexPractice Staff Portal
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Sign in to access appointment schedules and clinic practice settings.
          </p>
        </div>

      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md z-10 px-4 sm:px-0">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6">
          
          {/* Supabase Status Indicator */}
          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-400 font-medium">Supabase Auth:</span>
            {isSupabaseConfigured ? (
              <span className="text-teal-400 font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                Live Connection
              </span>
            ) : (
              <span className="text-amber-400 font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                Demo Offline Mode
              </span>
            )}
          </div>

          {/* Error Message Alert */}
          {errorMessage && (
            <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>Admin Email Address</span>
              </label>
              <input
                type="email"
                required
                placeholder="admin@apexdental.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-slate-400" />
                <span>Password</span>
              </label>
              <input
                type="password"
                required
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-extrabold text-xs shadow-lg shadow-teal-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying Admin Permissions...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Sign In to Dashboard</span>
                </>
              )}
            </button>

          </form>

          {/* Instant Demo Quick Access */}
          <div className="pt-4 border-t border-slate-800 space-y-3 text-center">
            <button
              onClick={handleDemoAccess}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-teal-300 font-bold text-xs border border-teal-500/30 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-teal-400" />
              <span>Instant Staff Demo Login</span>
            </button>

            <button
              onClick={() => setIsSqlModalOpen(true)}
              className="text-[11px] text-slate-400 hover:text-white underline font-medium"
            >
              View Supabase SQL Schema & Setup Guide
            </button>
          </div>

        </div>
      </div>

      <SqlSetupModal
        isOpen={isSqlModalOpen}
        onClose={() => setIsSqlModalOpen(false)}
      />

    </div>
  );
};
