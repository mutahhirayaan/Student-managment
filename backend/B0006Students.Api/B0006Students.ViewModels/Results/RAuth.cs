using B0006Students.Enums;
using System;
using System.Collections.Generic;
using System.Text;

namespace B0006Students.ViewModels.Results
{
    public class RAuth
    {
        public ResultVm Result { get; set; }
        public string Id { get; set; }
        public string UserName { get; set; }
        public string Token { get; set; }
        public ERole Role { get; set; } 
    }
}
