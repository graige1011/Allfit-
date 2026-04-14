using AllFit.api.Models;
using Microsoft.EntityFrameworkCore;

namespace AllFit.api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<TrialRequest> TrialRequests { get; set; }
        public DbSet<User> Users { get; set; }
    }
}