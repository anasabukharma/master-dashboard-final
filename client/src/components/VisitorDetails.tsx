import React, { useState } from 'react';
import { useSocket, Visitor, DataCard } from '@/contexts/SocketContext';
import { formatDistanceToNow } from 'date-fns';
import { arSA } from 'date-fns/locale';
import { Clock, Edit3, Send, Copy, Check } from 'lucide-react';
import VisitorHeader from './VisitorHeader';

interface VisitorDetailsProps {
  visitor: Visitor | null;
}

export default function VisitorDetails({ visitor }: VisitorDetailsProps) {
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);

  const handleCopy = (text: string, index: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    });
  };
  if (!visitor) {
    return (
      <div className="flex items-center justify-center h-96 text-center">
        <div>
          <p className="text-4xl mb-4">👈</p>
          <p className="text-gray-500">اختر زائراً لعرض تفاصيله</p>
        </div>
      </div>
    );
  }

  // Build data cards from visitor data
  const dataCards: DataCard[] = [];

  // Form data cards - group by page
  Object.entries(visitor.formData).forEach(([key, value]) => {
    if (value && typeof value === 'object') {
      const pageLabels: { [key: string]: string } = {
        step1: 'نوع الحساب',
        step2: 'المعلومات الشخصية',
        step3: 'كلمة المرور',
        step4: 'معلومات الدفع',
        step5: 'التحقق',
        step6: 'اكتمال التسجيل',
      };

      dataCards.push({
        title: pageLabels[key] || key,
        page: key,
        icon: '📝',
        timestamp: new Date(visitor.lastUpdated).toLocaleString('ar-SA'),
        data: value,
      });
    }
  });

  // Sort by timestamp (newest first)
  dataCards.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  // Helper function to format field labels
  const formatFieldLabel = (key: string): string => {
    const labels: { [key: string]: string } = {
      accountType: 'نوع الحساب',
      idType: 'نوع الهوية',
      idNumber: 'رقم الهوية',
      firstName: 'الاسم الأول',
      lastName: 'اسم العائلة',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      license: 'الترخيص',
      vehicle: 'المركبة',
      service: 'الخدمة',
      region: 'المنطقة',
      center: 'المركز',
      date: 'التاريخ',
      appointment: 'موعد الخدمة',
      fee: 'رسوم الخدمة',
      total: 'المجموع',
      mobileNumber: 'رقم الجوال',
      provider: 'مزود الخدمة',
      accountNumber: 'رقم الحساب',
      otp: 'رمز التحقق',
      status: 'الحالة',
      paymentMethod: 'طريقة الدفع',
      cardNumber: 'رقم البطاقة',
      cardHolder: 'صاحب البطاقة',
      expiryDate: 'تاريخ الانتهاء',
    };
    return labels[key] || key;
  };

  return (
    <div className="flex flex-col h-full">
      {/* Fixed Header */}
      <VisitorHeader visitor={visitor} />

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-6 space-y-6">
          {/* Data Cards */}
          {dataCards.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-4xl mb-4">📋</p>
              <p className="text-gray-500">لم يسجل الزائر أي بيانات بعد</p>
            </div>
          ) : (
            dataCards.map((card, index) => (
              <div key={index} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                {/* Card Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-blue-50 to-blue-100 border-b border-blue-200">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{card.icon}</span>
                    <div>
                      <h3 className="text-sm font-bold text-gray-900">{card.title}</h3>
                      <div className="flex items-center gap-1 text-xs text-gray-600 mt-0.5">
                        <Clock className="w-3 h-3" />
                        {card.timestamp}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => {
                        console.log('إرسال إلى التيليجرام:', card.data);
                        // هنا يمكن إضافة منطق الإرسال للتيليجرام
                      }}
                      className="p-1.5 hover:bg-red-100 rounded-lg transition-colors text-red-500 hover:text-red-700"
                      title="إرسال إلى التيليجرام"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 hover:bg-white rounded-lg transition-colors text-gray-600 hover:text-blue-600">
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Card Content */}
                <div className="px-4 py-3">
                  <div className="grid grid-cols-1 gap-3">
                    {Object.entries(card.data).map(([key, value]) => (
                      <div key={key} className="flex items-start justify-between gap-3 pb-3 border-b border-gray-100 last:border-b-0 last:pb-0">
                        {/* Label */}
                        <div className="flex-1">
                          <label className="text-xs font-semibold text-gray-700">
                            {formatFieldLabel(key)}
                          </label>
                        </div>
                        {/* Value with Copy Button */}
                        <div className="flex-1 text-right flex items-center justify-end gap-2">
                          <p className="text-xs text-gray-900 break-words">
                            {typeof value === 'object' ? JSON.stringify(value) : String(value) || '—'}
                          </p>
                          {(typeof value === 'string' || typeof value === 'number') && value && (
                            <button
                              onClick={() => handleCopy(String(value), `${index}-${key}`)}
                              className="p-1 hover:bg-blue-100 rounded transition-colors text-gray-500 hover:text-blue-600 flex-shrink-0"
                              title="نسخ"
                            >
                              {copiedIndex === `${index}-${key}` ? (
                                <Check className="w-3 h-3 text-green-600" />
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
