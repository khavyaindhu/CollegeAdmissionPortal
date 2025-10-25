namespace CollegeAdmissionPortal.Models
{
    public class StudentApplicationViewModel
    {
        public string FullName { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }

        public string CourseApplied { get; set; }
        public DateTime? ApplicationDate { get; set; }
        public string ApplicationStatus { get; set; }

        public bool PaymentDone { get; set; }
        public decimal? PaymentAmount { get; set; }
        public DateTime? PaymentDate { get; set; }
    }
}
