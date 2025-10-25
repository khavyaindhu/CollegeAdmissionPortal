using CollegeAdmissionPortal.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace CollegeAdmissionPortal.Data
{
    public class ApplicationDbContext : IdentityDbContext<ApplicationUser>
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<AdmissionForm> AdmissionForms { get; set; }
        public DbSet<FeeTransaction> FeeTransactions { get; set; }
        public DbSet<Course> Courses { get; set; }
    }
}
