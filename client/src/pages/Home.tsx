import React, { useState, useEffect } from 'react';
import { useSocket } from '@/contexts/SocketContext';
import DashboardHeader from '@/components/DashboardHeader';
import VisitorsList from '@/components/VisitorsList';
import VisitorDetails from '@/components/VisitorDetails';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [sidebarWidth, setSidebarWidth] = useState(320); // Default 320px (w-80)
  const [isResizing, setIsResizing] = useState(false);
  const { selectedVisitor } = useSocket();

  const handleMouseDown = () => {
    setIsResizing(true);
  };

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;
      
      // تحديد الحد الأدنى والأقصى للعرض
      const newWidth = e.clientX;
      if (newWidth >= 250 && newWidth <= 600) {
        setSidebarWidth(newWidth);
      }
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      {/* Header */}
      <DashboardHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onFilterChange={setActiveFilter}
        activeFilter={activeFilter}
      />

      {/* Main Content - Horizontal Layout */}
      <div className="flex h-[calc(100vh-80px)] relative">
        {/* Left Sidebar - Visitors List */}
        <div 
          style={{ width: `${sidebarWidth}px` }}
          className="border-r border-gray-200 bg-white overflow-hidden flex flex-col transition-none"
        >
          <div className="flex-1 overflow-y-auto">
            <VisitorsList />
          </div>
        </div>

        {/* Resize Handle */}
        <div
          onMouseDown={handleMouseDown}
          className={`w-1 bg-gray-300 hover:bg-blue-500 cursor-col-resize transition-colors ${
            isResizing ? 'bg-blue-500' : ''
          }`}
          title="اسحب لتغيير عرض القائمة"
        />

        {/* Right Content - Visitor Details */}
        <div className="flex-1 bg-gray-50 overflow-y-auto">
          <div className="p-6">
            <VisitorDetails visitor={selectedVisitor} />
          </div>
        </div>
      </div>
    </div>
  );
}
