using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using CollegeAdmissionPortal.Data;
using CollegeAdmissionPortal.Models;

namespace CollegeAdmissionPortal.Controllers
{
    [Authorize(Roles = "Admin")]
    public class AdminController : Controller
    {
        private readonly ApplicationDbContext _context;

        public AdminController(ApplicationDbContext context)
        {
            _context = context;
        }

        public IActionResult Dashboard()
        {
            return View();
        }

        // Display Pending Applications
        public async Task<IActionResult> ManageStudents()
        {
            var pendingApplications = await (from form in _context.AdmissionForms
                                             join user in _context.Users
                                             on form.StudentId equals user.Id
                                             where form.Status == "Pending"
                                             select new PendingApplicationViewModel
                                             {
                                                 ApplicationId = form.Id,
                                                 FullName = user.FullName,
                                                 CourseApplied = form.CourseApplied,
                                                 ApplicationDate = form.ApplicationDate,
                                                 Status = form.Status
                                             }).ToListAsync();

            return View(pendingApplications);
        }

        // Accept application
        [HttpPost]
        public async Task<IActionResult> Accept(int id)
        {
            var application = await _context.AdmissionForms.FindAsync(id);
            if (application != null && application.Status == "Pending") // Extra safety
            {
                application.Status = "Accepted";
                await _context.SaveChangesAsync();
            }
            TempData["SuccessMessage"] = "Application accepted successfully!";

            return RedirectToAction(nameof(ManageStudents)); // After accepting, reload Pending list
        }

        // Reject application
        [HttpPost]
        public async Task<IActionResult> Reject(int id)
        {
            var application = await _context.AdmissionForms.FindAsync(id);
            if (application != null && application.Status == "Pending") // Extra safety
            {
                application.Status = "Rejected";
                await _context.SaveChangesAsync();
            }
            TempData["SuccessMessage"] = "Application Rejected!";
            return RedirectToAction(nameof(ManageStudents)); // After rejecting, reload Pending list
        }


        // Display Accepted Applications
        public async Task<IActionResult> AcceptedApplications()
        {
            var acceptedApplications = await (from form in _context.AdmissionForms
                                              join user in _context.Users
                                              on form.StudentId equals user.Id
                                              where form.Status == "Accepted"
                                              select new PendingApplicationViewModel
                                              {
                                                  ApplicationId = form.Id,
                                                  FullName = user.FullName,
                                                  CourseApplied = form.CourseApplied,
                                                  ApplicationDate = form.ApplicationDate,
                                                  Status = form.Status
                                              }).ToListAsync();

            return PartialView("_ApplicationsTablePartial", acceptedApplications);
        }

        // Display Rejected Applications
        public async Task<IActionResult> RejectedApplications()
        {
            var rejectedApplications = await (from form in _context.AdmissionForms
                                              join user in _context.Users
                                              on form.StudentId equals user.Id
                                              where form.Status == "Rejected"
                                              select new PendingApplicationViewModel
                                              {
                                                  ApplicationId = form.Id,
                                                  FullName = user.FullName,
                                                  CourseApplied = form.CourseApplied,
                                                  ApplicationDate = form.ApplicationDate,
                                                  Status = form.Status
                                              }).ToListAsync();

            return PartialView("_ApplicationsTablePartial", rejectedApplications);
        }

        // Display Course List
        public async Task<IActionResult> ManageCourses()
        {
            var courses = await _context.Courses
                                        .Select(c => new Course
                                        {
                                            Id = c.Id,
                                            CourseName = c.CourseName,
                                            Fee = c.Fee
                                        })
                                        .ToListAsync();

            return View(courses);
        }


    }
}
