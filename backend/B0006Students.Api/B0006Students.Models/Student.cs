using B0006Students.Enums;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text;

namespace B0006Students.Models
{
    public class Student
    {
        public int Id { get; set; }
        [Column(TypeName = "VARCHAR(30)")]
        public string Name { get; set; }
        public string? Add { get; set; }
        [Column(TypeName = "VARCHAR(10)")]
        public string Phone { get; set; }
        public DateTime DOB { get; set; }

    }
}
