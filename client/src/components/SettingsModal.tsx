import React from 'react';
import {
  Globe,
  Lock,
  MapPin,
  CreditCard,
  Eye,
  MessageCircle,
  PlusCircle,
  Link2,
  Trash2,
  History,
  Headphones,
  LogOut,
  X,
} from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
}

export default function SettingsModal({
  isOpen,
  onClose,
  onLogout,
}: SettingsModalProps) {
  if (!isOpen) return null;

  const menuItems = [
    { icon: Globe, label: 'الموقع الإلكتروني', status: 'active' },
    { icon: Lock, label: 'تغيير كلمة المرور', status: 'active' },
    { icon: MapPin, label: 'تحديد دول الزوار', status: 'active' },
    { icon: CreditCard, label: 'قائمة حجب بطاقات الدفع', status: 'active' },
    { icon: Eye, label: 'واجهة الزائر', status: 'active' },
    { icon: MessageCircle, label: 'رقم واتساب', status: 'active' },
    { icon: CreditCard, label: 'تعديل بطاقات الدفع', status: 'active' },
    { icon: PlusCircle, label: 'إضافة بيليجرام', status: 'active' },
    { icon: Link2, label: 'رابط مختصر', status: 'active' },
    { icon: Trash2, label: 'حذف جميع البيانات', status: 'active' },
    { icon: History, label: 'السجل', status: 'active' },
    { icon: Headphones, label: 'الدعم الفني', status: 'active' },
  ];

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-lg z-50 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">الإعدادات</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isDisabled = item.status === 'inactive';

            return (
              <button
                key={index}
                className="w-full flex items-center gap-3 px-4 py-3 border-b border-gray-100 text-right transition-colors hover:bg-blue-50 cursor-pointer"
              >
                <Icon className="w-4 h-4 text-gray-600 flex-shrink-0" />
                <span className="text-sm text-gray-700 font-medium">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Logout Button */}
        <div className="border-t border-gray-200 p-4">
          <button
            onClick={() => {
              onClose();
              onLogout();
            }}
            className="w-full flex items-center gap-3 px-4 py-3 bg-red-50 hover:bg-red-100 rounded-lg transition-colors text-right"
          >
            <LogOut className="w-4 h-4 text-red-600 flex-shrink-0" />
            <span className="text-sm text-red-600 font-medium">تسجيل الخروج</span>
          </button>
        </div>
      </div>
    </>
  );
}
