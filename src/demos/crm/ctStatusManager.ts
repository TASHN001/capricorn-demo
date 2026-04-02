import type { BookingStatus } from './ctTypes';

export function getNextStatus(current: BookingStatus): BookingStatus | null {
  const transitions: Record<BookingStatus, BookingStatus | null> = {
    confirmed: 'in_progress',
    in_progress: 'completed',
    completed: null,
    cancelled: null,
  };
  return transitions[current];
}

export function getNextStatusLabel(current: BookingStatus): string | null {
  const labels: Record<BookingStatus, string | null> = {
    confirmed: 'Start Trip',
    in_progress: 'Complete Trip',
    completed: null,
    cancelled: null,
  };
  return labels[current];
}

export function canCancel(status: BookingStatus): boolean {
  return status === 'confirmed';
}

export function getStatusConfig(status: BookingStatus) {
  const configs = {
    confirmed: {
      label: 'Confirmed',
      bg: 'bg-blue-100',
      text: 'text-blue-700',
      border: 'border-blue-200',
      dot: 'bg-blue-500',
    },
    in_progress: {
      label: 'In Progress',
      bg: 'bg-amber-100',
      text: 'text-amber-700',
      border: 'border-amber-200',
      dot: 'bg-amber-500',
    },
    completed: {
      label: 'Completed',
      bg: 'bg-green-100',
      text: 'text-green-700',
      border: 'border-green-200',
      dot: 'bg-green-500',
    },
    cancelled: {
      label: 'Cancelled',
      bg: 'bg-red-100',
      text: 'text-red-700',
      border: 'border-red-200',
      dot: 'bg-red-500',
    },
  };
  return configs[status];
}
