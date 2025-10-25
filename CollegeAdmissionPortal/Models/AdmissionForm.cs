using System;
using System.ComponentModel.DataAnnotations;

namespace CollegeAdmissionPortal.Models
{
    public class AdmissionForm
    {
        public int Id { get; set; }

        [Required]
        public string StudentId { get; set; } // Foreign key to ApplicationUser

        [Required]
        public string CourseApplied { get; set; }

        public DateTime ApplicationDate { get; set; } = DateTime.Now;

        public string Status { get; set; } = "Pending"; // Approved/Rejected
    }
}
