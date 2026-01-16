/**
 * حساب الوقت النسبي (منذ كذا دقيقة، ساعة، إلخ)
 */
export function getRelativeTime(date: Date | string): string {
  const now = new Date();
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const diffMs = now.getTime() - dateObj.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSeconds < 60) {
    return 'منذ للتو';
  } else if (diffMinutes < 60) {
    return `منذ ${diffMinutes} دقيقة${diffMinutes > 1 ? '' : ''}`;
  } else if (diffHours < 24) {
    return `منذ ${diffHours} ساعة${diffHours > 1 ? '' : ''}`;
  } else if (diffDays < 7) {
    return `منذ ${diffDays} يوم${diffDays > 1 ? '' : ''}`;
  } else {
    return dateObj.toLocaleDateString('ar-SA');
  }
}
