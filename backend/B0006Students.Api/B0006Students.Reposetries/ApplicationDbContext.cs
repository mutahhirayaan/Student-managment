using B0006Students.Enums;
using B0006Students.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Runtime.ConstrainedExecution;
using System.Text;

namespace B0006Students.Reposetries
{
    public class ApplicationDbContext : IdentityDbContext
    {
        public ApplicationDbContext(DbContextOptions options) : base(options)
        {
        }
        public DbSet<ApplicationUser> ApplicationUsers { get; set; }
        public DbSet<Student> Students { get; set; }
        public DbSet<Book> Books { get; set; }
        public DbSet<Allotment> Allotments { get; set; }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            var password = new PasswordHasher<ApplicationUser>();
            builder.Entity<ApplicationUser>().HasData(new ApplicationUser
            {
                Id= "Admin",
                UserName ="Admin",
                NormalizedUserName = "Admin",
                Email="mutahhirayaan@gmail.com",
                PhoneNumber="6307602049",
                Address="Mau",
                FullName="Ayaan",
               PasswordHash= password.HashPassword(null, "Admin@2020"),
               Role = ERole.Administrator
            });
            builder.Entity<Student>().HasIndex(e => e.Phone).IsUnique(true);
        }
    }
}