using B0006Students.Enums;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text;

namespace B0006Students.ViewModels
{
    public class AllotmentVm
    {
        public int Id { get; set; }
        public int StudentId { get; set; }
        public StudentVm? Student { get; set; }
        public int BookId { get; set; }
        public BookVm? Book { get; set; }
        public DateTime OnDate { get; set; }
        public string? Note { get; set; }
    }
}
