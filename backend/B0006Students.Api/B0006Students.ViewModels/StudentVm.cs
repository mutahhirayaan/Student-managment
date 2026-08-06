using B0006Students.Enums;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text;

namespace B0006Students.ViewModels
{
    public class StudentVm
    {
        public int Id { get; set; }
        [StringLength(30, MinimumLength =3)]
        public string Name { get; set; }
        public string? Address { get; set; }
        [StringLength(10, MinimumLength = 10)]
        public string PhoneNo { get; set; }
        public DateTime DOB { get; set; }
    }
}
