export function formatDate(date: Date) {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  return `Today is ${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}
