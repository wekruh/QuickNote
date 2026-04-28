export const formatDate = (date: Date, includeYear = false): string => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  const timeStr = date.toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
  });

  if (days === 0) {
    return `Bugün, ${timeStr}`;
  }

  if (days === 1) {
    return `Dün, ${timeStr}`;
  }

  if (days < 7) {
    return `${days} gün önce`;
  }

  return date.toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    ...(includeYear ? { year: 'numeric' as const } : {}),
  });
};
