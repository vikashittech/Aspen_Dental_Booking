import React, { useState } from 'react';
import {
  LayoutDashboard,
  Calendar,
  Sparkles,
  Clock,
  CalendarX,
  Settings,
  LogOut,
  ChevronRight,
  Menu,
  X,
  Globe,
  Database,
  ShieldCheck
} from 'lucide-react';
import { ClinicSettings } from '../../types/database';
import { SqlSetupModal } from './SqlSetupModal';

interface AdminLayoutProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userEmail?: string;
  clinicSettings: ClinicSettings;
  onLogout: () => void;
  onViewPublicSite: () => void;
  children: React.ReactNode;
  pendingCount?: number;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  activeTab,
  setActiveTab,
  userEmail,
  clinicSettings,
  onLogout,
  onViewPublicSite,
  children,
  pendingCount = 0
}) => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [isSqlModalOpen, setIsSqlModalOpen] = useState(false);

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'appointments', label: 'Appointments', icon: Calendar, badge: pendingCount > 0 ? pendingCount : undefined },
    { id: 'services', label: 'Services', icon: Sparkles },
    { id: 'hours', label: 'Business Hours', icon: Clock },
    { id: 'blocked', label: 'Blocked Dates', icon: CalendarX },
    { id: 'settings', label: 'Clinic Settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col md:flex-row font-sans">
      
      {/* Mobile Top Header */}
      <div className="md:hidden bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between z-30 sticky top-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center text-slate-950 font-bold">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-bold text-white text-sm">{clinicSettings.clinic_name}</span>
        </div>
        <button
          onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          className="p-2 rounded-lg text-slate-400 hover:text-white"
        >
          {mobileSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Desktop Sidebar Navigation */}
      <aside
        className={`fixed md:sticky top-0 left-0 bottom-0 z-40 w-64 bg-slate-950 border-r border-slate-800/80 flex flex-col justify-between transition-all duration-300 ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-6 space-y-6">
          
          {/* Brand Header */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-teal-500 to-cyan-400 p-0.5 shadow-md shadow-cyan-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-teal-400">
                <Sparkles className="w-5 h-5 fill-teal-900/40" />
              </div>
            </div>
            <div>
              <span className="text-base font-bold text-white block leading-tight">
                ApexPractice
              </span>
              <span className="text-[10px] text-teal-400 font-semibold tracking-wider uppercase block">
                Practice Management
              </span>
            </div>
          </div>

          {/* Nav List */}
          <nav className="space-y-1.5 pt-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileSidebarOpen(false);
                  }}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-md shadow-teal-500/20 font-bold'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && (
                    <span className="bg-amber-500 text-slate-950 px-2 py-0.5 rounded-full text-[10px] font-extrabold animate-pulse">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <hr className="border-slate-800/80 my-4" />

          {/* Quick Actions */}
          <div className="space-y-2">
            <button
              onClick={onViewPublicSite}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 text-xs font-semibold flex items-center justify-between transition-all"
            >
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-cyan-400" />
                <span>View Public Site</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            </button>

            <button
              onClick={() => setIsSqlModalOpen(true)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 text-xs font-semibold flex items-center justify-between transition-all"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>Supabase SQL Script</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            </button>
          </div>

        </div>

        {/* Admin User Footer */}
        <div className="p-4 border-t border-slate-800/80 bg-slate-950/50 space-y-3">
          <div className="flex items-center justify-between">
            <div className="overflow-hidden">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Logged In Admin</span>
              <span className="text-xs font-semibold text-slate-200 truncate block">
                {userEmail || 'admin@apexdental.com'}
              </span>
            </div>
            <button
              onClick={onLogout}
              className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-900 transition-colors"
              title="Sign Out Admin"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

      </aside>

      {/* Main Content Area */}
      <main className="flex-1 bg-slate-900 min-h-screen p-4 sm:p-8 lg:p-10 overflow-x-hidden">
        <div className="max-w-7xl mx-auto space-y-8">
          {children}
        </div>
      </main>

      {/* SQL Setup Modal */}
      <SqlSetupModal
        isOpen={isSqlModalOpen}
        onClose={() => setIsSqlModalOpen(false)}
      />

    </div>
  );
};
