using CollegeAdmissionPortal.Data;
using CollegeAdmissionPortal.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.UI;
using Microsoft.Extensions.DependencyInjection;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllersWithViews();

builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));


builder.Services.AddIdentity<ApplicationUser, IdentityRole>()
    .AddEntityFrameworkStores<ApplicationDbContext>()
    .AddDefaultTokenProviders();

builder.Services.AddSession();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();
app.UseSession();
app.UseAuthorization();

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

await SeedRoles(app);
await SeedCourses(app);
await SeedAdmin(app);
app.Run();
static async Task SeedRoles(IApplicationBuilder app)
{
    using var scope = app.ApplicationServices.CreateScope();
    var roleManager = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole>>();

    string[] roles = { "Admin", "Student" };

    foreach (var role in roles)
    {
        if (!await roleManager.RoleExistsAsync(role))
        {
            await roleManager.CreateAsync(new IdentityRole(role));
        }
    }
}
static async Task SeedCourses(IApplicationBuilder app)
{
    using var scope = app.ApplicationServices.CreateScope();
    var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();

    if (!context.Courses.Any())
    {
        var courses = new List<Course>
        {
            new Course { CourseName = "B.A. English Literature", Fee = 25000 },
            new Course { CourseName = "B.A. History", Fee = 24000 },
            new Course { CourseName = "B.A. Economics", Fee = 26000 },
            new Course { CourseName = "B.Sc. Computer Science", Fee = 45000 },
            new Course { CourseName = "B.Sc. Mathematics", Fee = 40000 },
            new Course { CourseName = "B.Sc. Physics", Fee = 42000 },
            new Course { CourseName = "B.Sc. Chemistry", Fee = 43000 },
            new Course { CourseName = "B.Com. General", Fee = 38000 },
            new Course { CourseName = "B.Com. Corporate Secretaryship", Fee = 39000 },
            new Course { CourseName = "B.C.A. (Computer Applications)", Fee = 48000 },
            new Course { CourseName = "B.Sc. Biotechnology", Fee = 50000 },
            new Course { CourseName = "B.Sc. Psychology", Fee = 47000 }
        };

        context.Courses.AddRange(courses);
        await context.SaveChangesAsync();
    }
}

static async Task SeedAdmin(IApplicationBuilder app)
{
    using var scope = app.ApplicationServices.CreateScope();
    var userManager = scope.ServiceProvider.GetRequiredService<UserManager<ApplicationUser>>();
    var roleManager = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole>>();

    // Define the admin credentials
    string adminEmail = "admin@college.com";
    string adminPassword = "Admin@123";

    var adminUser = await userManager.FindByEmailAsync(adminEmail);

    if (adminUser == null)
    {
        adminUser = new ApplicationUser
        {
            UserName = adminEmail,
            Email = adminEmail,
            EmailConfirmed = true,
            FullName = "Admin User",
            Role = "Admin"
        };

        var result = await userManager.CreateAsync(adminUser, adminPassword);

        if (result.Succeeded)
        {
            await userManager.AddToRoleAsync(adminUser, "Admin");
        }
        else
        {
            foreach (var error in result.Errors)
            {
                Console.WriteLine(error.Description);
            }
        }
    }
}

