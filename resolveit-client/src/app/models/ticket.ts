export interface Ticket {
  id?: number;
  title: string;
  description: string;
  category: string;
  priority: string;
  status: string;
  reportedBy: string;
  assignedTo?: string | null;
  createdAt?: string;
  updatedAt?: string | null;
  resolvedAt?: string | null;
}

export interface TicketStats {
  total: number;
  open: number;
  inProgress: number;
  resolved: number;
  closed: number;
  critical: number;
}