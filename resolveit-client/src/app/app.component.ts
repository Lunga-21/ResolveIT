import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TicketService } from './services/ticket.service';
import { Ticket, TicketStats } from './models/ticket';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {

  title = 'ResolveIT';

  tickets: Ticket[] = [];

  stats: TicketStats = {
    total: 0,
    open: 0,
    inProgress: 0,
    resolved: 0,
    closed: 0,
    critical: 0
  };

  searchTerm = '';
  statusFilter = 'All';
  priorityFilter = 'All';

  showModal = false;
  isEditing = false;
  loading = false;
  errorMessage = '';
  successMessage = '';

  categories = [
    'Hardware',
    'Software',
    'Network',
    'Security',
    'Access Management',
    'Other'
  ];

  priorities = ['Low', 'Medium', 'High', 'Critical'];

  statuses = ['Open', 'In Progress', 'Resolved', 'Closed'];

  ticketForm: Ticket = this.emptyTicket();

  constructor(private ticketService: TicketService) {}

  ngOnInit(): void {
    this.loadTickets();
    this.loadStats();
  }

  emptyTicket(): Ticket {
    return {
      title: '',
      description: '',
      category: 'Hardware',
      priority: 'Medium',
      status: 'Open',
      reportedBy: '',
      assignedTo: ''
    };
  }

  loadTickets(): void {
    this.loading = true;

    this.ticketService.getTickets().subscribe({
      next: (data) => {
        this.tickets = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load tickets. Please check the API connection.';
        this.loading = false;
      }
    });
  }

  loadStats(): void {
    this.ticketService.getStats().subscribe({
      next: (data) => {
        this.stats = data;
      },
      error: () => {
        this.errorMessage = 'Unable to load dashboard statistics.';
      }
    });
  }

  get filteredTickets(): Ticket[] {
    const search = this.searchTerm.toLowerCase().trim();

    return this.tickets.filter(ticket => {

      const matchesSearch =
        ticket.title.toLowerCase().includes(search) ||
        ticket.description.toLowerCase().includes(search) ||
        ticket.reportedBy.toLowerCase().includes(search) ||
        ticket.category.toLowerCase().includes(search) ||
        String(ticket.id).includes(search);

      const matchesStatus =
        this.statusFilter === 'All' ||
        ticket.status === this.statusFilter;

      const matchesPriority =
        this.priorityFilter === 'All' ||
        ticket.priority === this.priorityFilter;

      return matchesSearch &&
             matchesStatus &&
             matchesPriority;
    });
  }

  openCreateModal(): void {
    this.ticketForm = this.emptyTicket();
    this.isEditing = false;
    this.errorMessage = '';
    this.successMessage = '';
    this.showModal = true;
  }

  openEditModal(ticket: Ticket): void {
    this.ticketForm = { ...ticket };
    this.isEditing = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.ticketForm = this.emptyTicket();
  }

  saveTicket(): void {

    this.errorMessage = '';
    this.successMessage = '';

    if (
      !this.ticketForm.title.trim() ||
      !this.ticketForm.description.trim() ||
      !this.ticketForm.reportedBy.trim()
    ) {
      this.errorMessage = 'Please complete all required fields.';
      return;
    }

    if (this.isEditing && this.ticketForm.id) {

      this.ticketService.updateTicket(
        this.ticketForm.id,
        this.ticketForm
      ).subscribe({
        next: () => {
          this.successMessage = 'Ticket updated successfully.';
          this.refreshDashboard();
          this.closeModal();
        },
        error: () => {
          this.errorMessage = 'Unable to update ticket.';
        }
      });

    } else {

      this.ticketService.createTicket(
        this.ticketForm
      ).subscribe({
        next: () => {
          this.successMessage = 'Ticket created successfully.';
          this.refreshDashboard();
          this.closeModal();
        },
        error: () => {
          this.errorMessage = 'Unable to create ticket.';
        }
      });

    }
  }

  deleteTicket(ticket: Ticket): void {

    if (!ticket.id) return;

    const confirmed = confirm(
      `Are you sure you want to delete ticket #${ticket.id}?`
    );

    if (!confirmed) return;

    this.errorMessage = '';
    this.successMessage = '';

    this.ticketService.deleteTicket(ticket.id).subscribe({
      next: () => {
        this.successMessage = 'Ticket deleted successfully.';
        this.refreshDashboard();
      },
      error: () => {
        this.errorMessage = 'Unable to delete ticket.';
      }
    });
  }

  refreshDashboard(): void {
    this.loadTickets();
    this.loadStats();
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.statusFilter = 'All';
    this.priorityFilter = 'All';
  }

  getBadgeClass(value: string): string {
    return value.toLowerCase().replace(/\s+/g, '-');
  }

  showOverview(): void {
    this.clearFilters();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  showAllTickets(): void {
    this.clearFilters();
    document.getElementById('tickets-panel')?.scrollIntoView({
      behavior: 'smooth'
    });
  }

  technicians = [
    'Kabelo Dlamini',
    'Aisha Patel',
    'Daniel Botha',
    'Lerato Maseko',
    'Michael Jacobs'
  ];
}

