import { useState, useMemo } from 'react';
import { useSocket } from '@/contexts/SocketContext';
import { getRelativeTime } from '@/lib/timeUtils';
import {
  MoreVertical,
  Mail,
  Pin,
  Star,
  Tag,
  Archive,
  Ban,
  AlertCircle,
  Trash2,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';

export default function VisitorsList() {
  const { visitors, selectedVisitor, selectVisitor } = useSocket();
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'data' | 'payment'>('all');
  const [selectedVisitors, setSelectedVisitors] = useState<Set<string>>(new Set());

  const toggleVisitorSelection = (visitorId: string) => {
    const newSelected = new Set(selectedVisitors);
    if (newSelected.has(visitorId)) {
      newSelected.delete(visitorId);
    } else {
      newSelected.add(visitorId);
    }
    setSelectedVisitors(newSelected);
  };

  const toggleSelectAll = () => {
    if (selectedVisitors.size === filteredVisitors.length) {
      setSelectedVisitors(new Set());
    } else {
      setSelectedVisitors(new Set(filteredVisitors.map(v => v.sessionId)));
    }
  };

  const handleDeleteSelected = () => {
    if (selectedVisitors.size === 0) return;
    const count = selectedVisitors.size;
    if (confirm(`هل تريد حذف ${count} زائر؟`)) {
      console.log('حذف الزوار:', Array.from(selectedVisitors));
      setSelectedVisitors(new Set());
    }
  };

  // Filter and search visitors
  const filteredVisitors = useMemo(() => {
    let result = [...visitors];

    // Apply filter
    if (filter === 'data') {
      result = result.filter((v) => Object.keys(v.formData).length > 0);
    } else if (filter === 'payment') {
      result = result.filter((v) => v.currentPage?.includes('payment') || v.currentPage?.includes('checkout'));
    }

    // Apply search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (v) =>
          v.name?.toLowerCase().includes(query) ||
          v.phone?.includes(query) ||
          v.sessionId.toLowerCase().includes(query)
      );
    }

    return result;
  }, [visitors, searchQuery, filter]);

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-gray-900">قائمة الزوار</h2>
          {selectedVisitors.size > 0 && (
            <button
              onClick={handleDeleteSelected}
              className="px-2 py-1 bg-red-500 hover:bg-red-600 text-white text-xs rounded transition-colors flex items-center gap-1"
            >
              <Trash2 className="w-3 h-3" />
              حذف ({selectedVisitors.size})
            </button>
          )}
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="ابحث عن الاسم أو الهاتف..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Select All Checkbox */}
        <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-200">
          <input
            type="checkbox"
            checked={selectedVisitors.size > 0 && selectedVisitors.size === filteredVisitors.length}
            onChange={toggleSelectAll}
            className="w-4 h-4 rounded border-gray-300 text-blue-500 cursor-pointer"
          />
          <span className="text-xs text-gray-600">
            {selectedVisitors.size > 0 ? `تم تحديد ${selectedVisitors.size}` : 'تحديد الكل'}
          </span>
        </div>

      {/* Filters */}
        <div className="flex gap-2 mt-3 flex-wrap">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              filter === 'all'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            الكل
          </button>
          <button
            onClick={() => setFilter('data')}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              filter === 'data'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            بيانات
          </button>
          <button
            onClick={() => setFilter('payment')}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              filter === 'payment'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            دفع
          </button>
        </div>
      </div>

      {/* Visitors List */}
      <div className="flex-1 overflow-y-auto">
        {filteredVisitors.length === 0 ? (
          <div className="flex items-center justify-center h-full text-center">
            <div>
              <p className="text-4xl mb-2">🔍</p>
              <p className="text-gray-500 text-sm">لا توجد نتائج</p>
            </div>
          </div>
        ) : (
          filteredVisitors.map((visitor) => (
            <div
              key={visitor.sessionId}
              onClick={() => selectVisitor(visitor)}
              className={`p-3 cursor-pointer transition-all border-l-4 relative ${
                selectedVisitor?.sessionId === visitor.sessionId
                  ? 'bg-blue-50 border-l-blue-500 border-r border-t border-b border-blue-200'
                  : 'hover:bg-gray-50 border-l-transparent border-r border-t border-b border-gray-100'
              }`}
            >
              <div className="flex items-start gap-3">
                {/* Checkbox */}
                <input
                  type="checkbox"
                  checked={selectedVisitors.has(visitor.sessionId)}
                  onChange={(e) => {
                    e.stopPropagation();
                    toggleVisitorSelection(visitor.sessionId);
                  }}
                  className="w-4 h-4 rounded border-gray-300 text-blue-500 cursor-pointer mt-1 flex-shrink-0"
                />

                {/* Avatar with Status Icon */}
                <div className="relative flex-shrink-0">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-lg ${
                    visitor.isActive
                      ? 'bg-gradient-to-br from-green-400 to-green-600'
                      : 'bg-gradient-to-br from-gray-400 to-gray-600'
                  }`}>
                    {(visitor.name || visitor.sessionId).charAt(0).toUpperCase()}
                  </div>
                  
                  {/* Status Icon Overlay - Larger */}
                  <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full flex items-center justify-center bg-white border border-gray-200 text-base">
                    {visitor.status === 'typing' && <span className="animate-pulse">✍️</span>}
                    {visitor.status === 'waiting' && <span className="animate-spin">⏳</span>}
                    {visitor.status === 'idle' && <span>😴</span>}
                    {visitor.status === 'active' && <span>🟢</span>}
                  </div>

                  {/* Unread/Read Indicator - Top Right */}
                  <div className="absolute top-0 right-0 w-4 h-4 rounded-full flex items-center justify-center bg-white border border-gray-200 text-xs">
                    {visitor.unread ? (
                      <span className="text-blue-600 font-bold">●</span>
                    ) : (
                      <span className="text-gray-400">○</span>
                    )}
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 justify-between">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {visitor.name || 'زائر'}
                      </p>
                      {visitor.starred && (
                        <span className="text-xs flex-shrink-0">⭐</span>
                      )}
                    </div>
                    
                    {/* Dropdown Menu */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button
                          onClick={(e) => e.stopPropagation()}
                          className="p-1 hover:bg-gray-100 rounded transition-colors flex-shrink-0"
                        >
                          <MoreVertical className="w-4 h-4 text-gray-600" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                          <Mail className="w-4 h-4 ml-2" />
                          تمييز كرسالة
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                          <Pin className="w-4 h-4 ml-2" />
                          تثبيت في الأعلى
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                          <Star className="w-4 h-4 ml-2" />
                          تمييز المحادثة
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                          <Tag className="w-4 h-4 ml-2" />
                          تمييز كمختلط
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                          <Archive className="w-4 h-4 ml-2" />
                          أرشفة
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                          <Ban className="w-4 h-4 ml-2" />
                          حظر
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                          <AlertCircle className="w-4 h-4 ml-2" />
                          إبلاغ
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={(e) => e.stopPropagation()}
                          className="text-red-600 focus:text-red-600"
                        >
                          <Trash2 className="w-4 h-4 ml-2" />
                          حذف المحادثة
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  {/* Current Page Only */}
                  <div className="text-xs text-gray-600 mt-1 truncate">
                    {visitor.currentPage || 'الصفحة الرئيسية'}
                  </div>
                </div>

                {/* Time - Bottom Left */}
                <span className="absolute bottom-2 left-2 text-xs text-gray-500">
                  {getRelativeTime(visitor.lastActivity)}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
