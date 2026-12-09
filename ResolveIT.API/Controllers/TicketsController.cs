using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ResolveIT.API.Data;
using ResolveIT.API.Models;

namespace ResolveIT.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TicketsController : ControllerBase
    {
        private readonly ResolveITDbContext _context;

        public TicketsController(ResolveITDbContext context)
        {
            _context = context;
        }

        // GET: api/tickets
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Ticket>>> GetTickets()
        {
            return await _context.Tickets
                .OrderByDescending(t => t.CreatedAt)
                .ToListAsync();
        }

        // GET: api/tickets/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Ticket>> GetTicket(int id)
        {
            var ticket = await _context.Tickets.FindAsync(id);

            if (ticket == null)
                return NotFound();

            return ticket;
        }

        // POST: api/tickets
        [HttpPost]
        public async Task<ActionResult<Ticket>> CreateTicket(Ticket ticket)
        {
            if (!IsValidPriority(ticket.Priority))
                return BadRequest("Invalid ticket priority.");

            ticket.Id = 0;
            ticket.Status = "Open";
            ticket.CreatedAt = DateTime.UtcNow;
            ticket.UpdatedAt = null;
            ticket.ResolvedAt = null;

            _context.Tickets.Add(ticket);
            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetTicket),
                new { id = ticket.Id },
                ticket);
        }

        // PUT: api/tickets/5
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateTicket(int id, Ticket updatedTicket)
        {
            var ticket = await _context.Tickets.FindAsync(id);

            if (ticket == null)
                return NotFound();

            if (!IsValidPriority(updatedTicket.Priority))
                return BadRequest("Invalid ticket priority.");

            if (!IsValidStatus(updatedTicket.Status))
                return BadRequest("Invalid ticket status.");

            ticket.Title = updatedTicket.Title;
            ticket.Description = updatedTicket.Description;
            ticket.Category = updatedTicket.Category;
            ticket.Priority = updatedTicket.Priority;
            ticket.Status = updatedTicket.Status;
            ticket.ReportedBy = updatedTicket.ReportedBy;
            ticket.AssignedTo = updatedTicket.AssignedTo;
            ticket.UpdatedAt = DateTime.UtcNow;

            if (ticket.Status == "Resolved" || ticket.Status == "Closed")
            {
                ticket.ResolvedAt ??= DateTime.UtcNow;
            }
            else
            {
                ticket.ResolvedAt = null;
            }

            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/tickets/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTicket(int id)
        {
            var ticket = await _context.Tickets.FindAsync(id);

            if (ticket == null)
                return NotFound();

            _context.Tickets.Remove(ticket);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // GET: api/tickets/stats
        [HttpGet("stats")]
        public async Task<IActionResult> GetStatistics()
        {
            var tickets = await _context.Tickets.ToListAsync();

            return Ok(new
            {
                total = tickets.Count,
                open = tickets.Count(t => t.Status == "Open"),
                inProgress = tickets.Count(t => t.Status == "In Progress"),
                resolved = tickets.Count(t => t.Status == "Resolved"),
                closed = tickets.Count(t => t.Status == "Closed"),
                critical = tickets.Count(t => t.Priority == "Critical")
            });
        }

        private static bool IsValidPriority(string priority)
        {
            return new[] { "Low", "Medium", "High", "Critical" }
                .Contains(priority);
        }

        private static bool IsValidStatus(string status)
        {
            return new[] { "Open", "In Progress", "Resolved", "Closed" }
                .Contains(status);
        }
    }
}