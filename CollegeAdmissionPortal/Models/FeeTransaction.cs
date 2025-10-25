using System;
using System.ComponentModel.DataAnnotations;
namespace CollegeAdmissionPortal.Models
{
    public class FeeTransaction
    {
        public int Id { get; set; }

        [Required]
        public string StudentId { get; set; } // Foreign key to ApplicationUser

        [Required]
        public decimal Amount { get; set; }

        public DateTime PaymentDate { get; set; } = DateTime.Now;

        public string Status { get; set; } = "Paid"; // Paid/Pending
    }
}
