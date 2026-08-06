using Microsoft.AspNetCore.Authorization;

namespace B0006Students.Api.Configuration
{
    public class CRole
    {
        public const string Administrator = "Administrator";
        public const string Student = "Student";
    }
    public class AuthorizeRoleAttribute : AuthorizeAttribute
    {
        public AuthorizeRoleAttribute(params string[] roles) : base()
        {
            Roles = string.Join(",", roles);
        }
    }
}
