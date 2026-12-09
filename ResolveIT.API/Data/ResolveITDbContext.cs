using Microsoft.EntityFrameworkCore;
using ResolveIT.API.Models;

namespace ResolveIT.API.Data
{
    public class ResolveITDbContext : DbContext
    {
        public ResolveITDbContext(
            DbContextOptions<ResolveITDbContext> options)
            : base(options)
        {
        }

        public DbSet<Ticket> Tickets { get; set; }
    }
}