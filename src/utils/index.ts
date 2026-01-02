export const getStatusColor = (status: string) => {
  const s = status.toUpperCase();
  if (['LOW STOCK', 'LIMITED'].includes(s)) return '#ffb700'; // Warning (Amber)
  if (['BACKORDER', 'OUT OF STOCK'].includes(s)) return 'var(--accent)'; // Critical (Red)
  return '#00ff9d'; // Optimal (Bright Cyber Green)
};
