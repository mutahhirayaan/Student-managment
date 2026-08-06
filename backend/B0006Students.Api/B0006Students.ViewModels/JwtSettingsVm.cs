using System;
using System.Collections.Generic;
using System.Text;

namespace B0006Students.ViewModels
{
    public class JwtSettingsVm
    {
        public string Key { get; set; }
        public string Audience { get; set; }
        public string Issuer { get; set; }
        public string Subject { get; set; }
        public int ExpiryInMinutes { get; set; }
    }
}
