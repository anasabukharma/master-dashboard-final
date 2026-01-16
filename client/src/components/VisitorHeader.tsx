import React, { useState } from 'react';
import { Visitor } from '@/contexts/SocketContext';
import { Trash2, Edit2, Archive, Star, MoreHorizontal, MapPin, Smartphone, Monitor, Share2, ChevronRight, Copy } from 'lucide-react';
import RedirectModal from './RedirectModal';
import { useSocket } from '@/contexts/SocketContext';

interface VisitorHeaderProps {
  visitor: Visitor;
}

export default function VisitorHeader({ visitor }: VisitorHeaderProps) {
  const [copied, setCopied] = useState('');
  const [showRedirectModal, setShowRedirectModal] = useState(false);
  const [starred, setStarred] = useState(visitor.starred || false);
  const [archived, setArchived] = useState(false);
  const { deleteVisitor } = useSocket();

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(''), 2000);
  };

  const handleDelete = () => {
    if (window.confirm('هل تريد حذف هذا الزائر؟')) {
      deleteVisitor(visitor.sessionId);
    }
  };

  const handleEdit = () => {
    alert('سيتم إضافة ميزة التعديل قريباً');
  };

  const handleArchive = () => {
    setArchived(!archived);
    alert(archived ? 'تم إلغاء الأرشفة' : 'تم أرشفة الزائر');
  };

  const handleStar = () => {
    setStarred(!starred);
  };

  const handleMore = () => {
    alert('المزيد من الخيارات قريباً');
  };

  return (
    <>
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200">
        {/* Row 1 - Main Info Bar (Left: Info, Right: Action Buttons) */}
        <div className="px-6 py-3 flex items-center gap-4 border-b border-gray-100">
          {/* Left Side - User Info (Phone, ID, Name) */}
          <div className="flex items-center gap-3 text-sm">
            {/* Phone */}
            {visitor.phone && (
              <div
                className="flex items-center gap-2 cursor-pointer hover:text-blue-600 transition-colors"
                onClick={() => copyToClipboard(visitor.phone || '', 'phone')}
                title="انقر للنسخ"
              >
                <span className="text-gray-600">📱</span>
                <code className="font-mono text-gray-900 text-xs">{visitor.phone}</code>
                {copied === 'phone' && <span className="text-xs text-green-600">✓</span>}
              </div>
            )}

            {/* ID Number */}
            {visitor.sessionId && (
              <div
                className="flex items-center gap-2 cursor-pointer hover:text-blue-600 transition-colors"
                onClick={() => copyToClipboard(visitor.sessionId, 'id')}
                title="انقر للنسخ"
              >
                <span className="text-gray-600">🆔</span>
                <code className="font-mono text-gray-900 text-xs">{visitor.sessionId}</code>
                {copied === 'id' && <span className="text-xs text-green-600">✓</span>}
              </div>
            )}

            {/* Name */}
            <div className="flex items-center gap-2">
              <span className="text-gray-600">👤</span>
              <span className="font-medium text-gray-900">{visitor.name || 'زائر'}</span>
            </div>

            {/* Session ID Badge */}
            <div className="flex items-center gap-2 px-2.5 py-1 bg-blue-50 rounded border border-blue-200">
              <span className="text-xs text-blue-600 font-mono font-bold">{visitor.sessionId}</span>
            </div>
          </div>

          <div className="flex-1" />

          {/* Right Side - Action Buttons */}
          <div className="flex items-center gap-1.5">
            {/* More Options */}
            <button
              onClick={handleMore}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
              title="المزيد"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>

            {/* Delete Button */}
            <button
              onClick={handleDelete}
              className="p-2 hover:bg-red-100 rounded-lg transition-colors text-red-600"
              title="حذف"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            {/* Edit Button */}
            <button
              onClick={handleEdit}
              className="p-2 hover:bg-blue-100 rounded-lg transition-colors text-blue-600"
              title="تعديل"
            >
              <Edit2 className="w-4 h-4" />
            </button>

            {/* Archive Button */}
            <button
              onClick={handleArchive}
              className={`p-2 rounded-lg transition-colors ${
                archived
                  ? 'bg-yellow-100 text-yellow-600'
                  : 'hover:bg-gray-100 text-gray-600'
              }`}
              title="أرشفة"
            >
              <Archive className="w-4 h-4" />
            </button>

            {/* Star Button */}
            <button
              onClick={handleStar}
              className={`p-2 rounded-lg transition-colors ${
                starred
                  ? 'bg-yellow-100 text-yellow-600'
                  : 'hover:bg-gray-100 text-gray-600'
              }`}
              title="نجم"
            >
              <Star className="w-4 h-4" fill={starred ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        {/* Row 2 - Device & Location Info */}
        <div className="px-6 py-2 flex items-center gap-4 text-xs text-gray-600 border-b border-gray-100 flex-wrap">
          {/* Current Page */}
          <div className="flex items-center gap-1">
            <span className="text-gray-500">الصفحة الحالية:</span>
            <code className="bg-gray-100 px-2 py-0.5 rounded font-mono text-xs">
              {visitor.currentPage || 'غير محدد'}
            </code>
          </div>

          {/* Separator */}
          <div className="w-px h-4 bg-gray-300" />

          {/* Location */}
          <div className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>{visitor.deviceInfo.city}, {visitor.deviceInfo.country}</span>
          </div>

          {/* Separator */}
          <div className="w-px h-4 bg-gray-300" />

          {/* Browser */}
          <div className="flex items-center gap-1">
            <span>🌐</span>
            <span>{visitor.deviceInfo.browser}</span>
          </div>

          {/* Separator */}
          <div className="w-px h-4 bg-gray-300" />

          {/* OS */}
          <div className="flex items-center gap-1">
            <Monitor className="w-3.5 h-3.5" />
            <span>{visitor.deviceInfo.os}</span>
          </div>

          {/* Separator */}
          <div className="w-px h-4 bg-gray-300" />

          {/* Device Type */}
          <div className="flex items-center gap-1">
            <Smartphone className="w-3.5 h-3.5" />
            <span>{visitor.deviceInfo.device}</span>
          </div>

          {/* Separator */}
          <div className="w-px h-4 bg-gray-300" />

          {/* IP Address */}
          <div
            className="flex items-center gap-1.5 cursor-pointer hover:text-blue-600 transition-colors"
            onClick={() => copyToClipboard(visitor.deviceInfo.ipAddress, 'ip')}
            title="انقر للنسخ"
          >
            <code className="bg-gray-100 px-2 py-0.5 rounded font-mono text-xs">
              {visitor.deviceInfo.ipAddress}
            </code>
            {copied === 'ip' && <span className="text-green-600">✓</span>}
          </div>
        </div>

        {/* Row 3 - Action Buttons & Status */}
        <div className="px-6 py-2 flex items-center gap-3 text-sm">
          {/* Navigation Arrow */}
          <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>

          <div className="flex-1" />

          {/* Redirect Button */}
          <button
            onClick={() => setShowRedirectModal(true)}
            className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors border border-blue-200 text-xs font-medium"
          >
            <Share2 className="w-3.5 h-3.5" />
            توجيه
          </button>

          {/* Delete Button */}
          <button
            onClick={handleDelete}
            className="flex items-center gap-2 px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors border border-red-200 text-xs font-medium"
          >
            <Trash2 className="w-3.5 h-3.5" />
            حذف
          </button>

          {/* Status Badge */}
          <div className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 ${
            visitor.isActive
              ? 'bg-green-100 text-green-700'
              : 'bg-gray-100 text-gray-700'
          }`}>
            <div className={`w-2 h-2 rounded-full ${visitor.isActive ? 'bg-green-500' : 'bg-gray-400'}`} />
            {visitor.isActive ? 'متصل' : 'غير متصل'}
          </div>
        </div>
      </div>

      {/* Redirect Modal */}
      {showRedirectModal && (
        <RedirectModal
          visitor={visitor}
          onClose={() => setShowRedirectModal(false)}
        />
      )}
    </>
  );
}
