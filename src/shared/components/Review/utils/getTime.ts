export function timeAgo(isoDate: string | Date): string {
  const date = typeof isoDate === 'string' ? new Date(isoDate) : isoDate;
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();

  if (diffMs < 0) {
    return 'в майбутньому';
  }

  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  if (seconds <= 60) {
    return `${seconds} секунд тому`;
  }

  if (minutes <= 60) {
    return `${minutes} хвилин тому`;
  }

  if (hours <= 24) {
    return `${hours} годин тому`;
  }

  if (days <= 7) {
    return `${days} днів тому`;
  }

  if (weeks <= 5) {
    return `${weeks} тижнів тому`;
  }

  if (months <= 12) {
    return `${months} місяців тому`;
  }

  return `${years} років тому`;
}
