import React, { useState } from 'react';
import { useSocket, Visitor } from '@/contexts/SocketContext';
import { X, Send } from 'lucide-react';

interface RedirectModalProps {
  visitor: Visitor;
  onClose: () => void;
}

export default function RedirectModal({ visitor, onClose }: RedirectModalProps) {
  const { redirectVisitor } = useSocket();
  const [selectedPage, setSelectedPage] = useState(visitor.currentPage);

  const pages = [
    { value: '/', label: 'الصفحة الرئيسية' },
    { value: '/step1-account-type', label: 'نوع الحساب' },
    { value: '/step2-personal-info', label: 'المعلومات الشخصية' },
    { value: '/step3-password', label: 'كلمة المرور' },
    { value: '/step4-payment', label: 'الدفع' },
    { value: '/step5-verification', label: 'التحقق' },
    { value: '/step6-complete', label: 'اكتمال التسجيل' },
    { value: '/login', label: 'تسجيل الدخول' },
  ];

  const handleRedirect = () => {
    if (selectedPage !== visitor.currentPage) {
      redirectVisitor(visitor.sessionId, selectedPage);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 shadow-xl" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">توجيه الزائر إلى صفحة</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Current Page Info */}
        <div className="bg-blue-50 rounded-lg p-3 mb-4 border border-blue-200">
          <p className="text-xs text-blue-600 font-medium mb-1">الصفحة الحالية:</p>
          <p className="text-sm text-blue-900 font-semibold">{visitor.currentPage}</p>
        </div>

        {/* Page Selection */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            اختر الصفحة المقصودة:
          </label>
          <select
            value={selectedPage}
            onChange={(e) => setSelectedPage(e.target.value)}
            className="w-full bg-gray-50 border border-gray-300 rounded-lg py-2.5 px-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
            {pages.map((page) => (
              <option key={page.value} value={page.value}>
                {page.label}
              </option>
            ))}
          </select>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-2.5 rounded-lg transition-colors border border-gray-300"
          >
            إلغاء
          </button>
          <button
            onClick={handleRedirect}
            disabled={selectedPage === visitor.currentPage}
            className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:opacity-50 text-white font-semibold py-2.5 rounded-lg transition-all flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            توجيه
          </button>
        </div>
      </div>
    </div>
  );
}
