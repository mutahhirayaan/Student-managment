using B0006Students.Enums;
using System;
using System.Collections.Generic;
using System.Text;

namespace B0006Students.Models
{
    public class Book
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Author { get; set; }
        public string? Publication { get; set; }
    }
}
