namespace CollegeAdmissionPortal.Models
{
    public class PendingApplicationViewModel
    {
        public int ApplicationId { get; set; }
        public string FullName { get; set; }
        public string CourseApplied { get; set; }
        public DateTime ApplicationDate { get; set; }
        public string Status { get; set; }
    }
}
