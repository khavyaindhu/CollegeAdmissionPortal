using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using CollegeAdmissionPortal.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using CollegeAdmissionPortal.Data;


namespace CollegeAdmissionPortal.Controllers
{

    [Authorize(Roles = "Student")]
    public class StudentController : Controller
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly ApplicationDbContext _context;
        public StudentController(UserManager<ApplicationUser> userManager, ApplicationDbContext context)
        {
            _userManager = userManager;
            _context = context;
        }

        public IActionResult Dashboard()
        {
            return View();
        }

        [HttpGet]
        public IActionResult Apply()
        {
            // Optional: Populate dropdown with available courses
            return View();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Apply(AdmissionForm model)
        {
            model.StudentId = _userManager.GetUserId(User);
            model.ApplicationDate = DateTime.Now;
            model.Status = "Pending";

            _context.AdmissionForms.Add(model);
            await _context.SaveChangesAsync();

            return RedirectToAction("Apply");
        }
   

        [HttpGet]
        public async Task<IActionResult> Payment()
        {
            var userId = _userManager.GetUserId(User);
            var application = await _context.AdmissionForms
                .OrderByDescending(a => a.ApplicationDate)
                .FirstOrDefaultAsync(a => a.StudentId == userId);

            if (application == null)
            {
                ViewBag.Message = "No application found.";
                return View();
            }

            var course = await _context.Courses.FirstOrDefaultAsync(c => c.CourseName == application.CourseApplied);
            ViewBag.Amount = course?.Fee;
            ViewBag.CourseName = course?.CourseName;

            return View();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> PaymentConfirmed(decimal amount)
        {
            var userId = _userManager.GetUserId(User);

            var payment = new FeeTransaction
            {
                StudentId = userId,
                PaymentDate = DateTime.Now,
                Amount = amount,  
                Status = "Paid"  
            };

            _context.FeeTransactions.Add(payment);
            await _context.SaveChangesAsync();

            return RedirectToAction("Dashboard");
        }



        public async Task<IActionResult> Transactions()
        {
            var userId = _userManager.GetUserId(User);
            var transactions = await _context.FeeTransactions
                                             .Where(t => t.StudentId == userId)
                                             .ToListAsync();
            return View(transactions);
        }

        public async Task<IActionResult> Applications()
        {
            var userId = _userManager.GetUserId(User);

            var user = await _context.Users.FirstOrDefaultAsync(u => u.Id == userId);
            var application = await _context.AdmissionForms.FirstOrDefaultAsync(a => a.StudentId == userId);
            var payment = await _context.FeeTransactions.FirstOrDefaultAsync(p => p.StudentId == userId);

            var viewModel = new StudentApplicationViewModel
            {
                FullName = user?.FullName,
                Email = user?.Email,
                PhoneNumber = user?.PhoneNumber,
                CourseApplied = application?.CourseApplied,
                ApplicationDate = application?.ApplicationDate,
                ApplicationStatus = application?.Status,
                PaymentDone = payment != null,
                PaymentAmount = payment?.Amount,
                PaymentDate = payment?.PaymentDate
            };

            return View(viewModel);  // This expects a View named "Applications.cshtml"
        }

    }
}
