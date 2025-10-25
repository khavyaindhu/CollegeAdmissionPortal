using Microsoft.AspNetCore.Identity;

namespace CollegeAdmissionPortal.Models
{
    public class ApplicationUser : IdentityUser
    {
        public string FullName { get; set; }
        public string Role { get; set; } // "Admin" or "Student"
    }
}
