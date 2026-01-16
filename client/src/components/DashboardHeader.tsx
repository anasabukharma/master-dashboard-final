import React, { useState } from 'react';
import { useSocket } from '@/contexts/SocketContext';
import { useAuth } from '@/contexts/AuthContext';
import { useLocation } from 'wouter';
import { Search, LogOut, Wifi, WifiOff, BarChart3, Settings } from 'lucide-react';
import SettingsModal from './SettingsModal';

interface DashboardHeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onFilterChange: (filter: string) => void;
  activeFilter: string;
}

export default function DashboardHeader({
  searchQuery,
  onSearchChange,
  onFilterChange,
  activeFilter,
}: DashboardHeaderProps) {
  const { visitors, getVisitorStats, isConnected } = useSocket();
  const { logout, adminUsername } = useAuth();
  const [, setLocation] = useLocation();
  const [showSettings, setShowSettings] = useState(false);
  const stats = getVisitorStats();

  const handleSettings = () => {
    setShowSettings(!showSettings);
    console.log('فتح الإعدادات');
  };

  // Calculate statistics
  const unregisteredVisitors = visitors.filter(v => !v.name);
  const registeredVisitors = visitors.filter(v => v.name);
  const activeUnregistered = unregisteredVisitors.filter(v => v.isActive);
  const inactiveUnregistered = unregisteredVisitors.filter(v => !v.isActive);
  const activeRegistered = registeredVisitors.filter(v => v.isActive);
  const inactiveRegistered = registeredVisitors.filter(v => !v.isActive);
  const withData = registeredVisitors.filter(v => Object.keys(v.formData).length > 0);

  const handleLogout = () => {
    logout();
    setLocation('/login');
  };

  const handleSettingsClick = () => {
    setShowSettings(true);
  };

  const filters = [
    { id: 'all', label: 'الكل', icon: '📊' },
    { id: 'data', label: 'بيانات', icon: '📋' },
    { id: 'payment', label: 'دفع', icon: '💳' },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      {/* Top Bar - Compact */}
      <div className="px-4 py-2 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
            <BarChart3 className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-gray-900">Twtheeq Dashboard</h1>
            <p className="text-xs text-gray-500 leading-none">نظام تتبع الزوار</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Connection Status */}
          <div className={`flex items-center gap-1 px-2 py-1 rounded-lg border text-xs ${
            isConnected
              ? 'bg-green-50 border-green-200'
              : 'bg-red-50 border-red-200'
          }`}>
            {isConnected ? (
              <>
                <Wifi className="w-3 h-3 text-green-600" />
                <span className="text-xs text-green-600 font-medium">متصل</span>
              </>
            ) : (
              <>
                <WifiOff className="w-3 h-3 text-red-600" />
                <span className="text-xs text-red-600 font-medium">غير متصل</span>
              </>
            )}
          </div>

          {/* Admin Info */}
          <div className="flex items-center gap-2 px-2 py-1 bg-gray-100 rounded-lg">
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
              {adminUsername?.charAt(0).toUpperCase()}
            </div>
            <span className="text-xs text-gray-700 font-medium">{adminUsername}</span>
            <button
              onClick={handleSettingsClick}
              className="p-0.5 hover:bg-gray-200 rounded transition-colors"
              title="إعدادات اللوحة"
            >
              <Settings className="w-3 h-3 text-gray-600" />
            </button>
            <button
              onClick={handleLogout}
              className="p-0.5 hover:bg-gray-200 rounded transition-colors"
              title="تسجيل الخروج"
            >
              <LogOut className="w-3 h-3 text-red-500" />
            </button>
          </div>
        </div>
      </div>

      {/* Statistics Section - Numbers Only */}
      <div className="px-4 py-2 flex items-center justify-between border-b border-gray-100 text-xs">
        {/* Left Column - Registered Visitors (Numbers Only) */}
        <div className="flex items-center gap-4">
          <div className="group relative">
            <span className="text-sm font-bold text-gray-900 cursor-help">{registeredVisitors.length}</span>
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">إجمالي المسجلين</div>
          </div>
          <div className="group relative">
            <span className="text-sm font-bold text-green-600 cursor-help">{activeRegistered.length}</span>
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">النشطين الآن</div>
          </div>
          <div className="group relative">
            <span className="text-sm font-bold text-blue-600 cursor-help">{withData.length}</span>
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">سجلوا بطاقات</div>
          </div>
          <div className="group relative">
            <span className="text-sm font-bold text-gray-500 cursor-help">{inactiveRegistered.length}</span>
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">خاملين</div>
          </div>
        </div>

        {/* Separator */}
        <div className="w-px h-8 bg-gray-300" />

        {/* Right Column - Unregistered Visitors (Numbers Only) */}
        <div className="flex items-center gap-4">
          <div className="group relative">
            <span className="text-sm font-bold text-gray-900 cursor-help">{unregisteredVisitors.length}</span>
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">إجمالي الزوار</div>
          </div>
          <div className="group relative">
            <span className="text-sm font-bold text-green-600 cursor-help">{activeUnregistered.length}</span>
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">النشطين</div>
          </div>
          <div className="group relative">
            <span className="text-sm font-bold text-gray-500 cursor-help">{inactiveUnregistered.length}</span>
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">خاملين</div>
          </div>
        </div>
      </div>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        onLogout={handleLogout}
      />
    </header>
  );
}
