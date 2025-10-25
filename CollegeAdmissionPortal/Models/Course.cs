using System.ComponentModel.DataAnnotations;

namespace CollegeAdmissionPortal.Models
{
    public class Course
    {
        public int Id { get; set; }

        [Required]
        public string CourseName { get; set; }

        [Required]
        public decimal Fee { get; set; }
    }
}
