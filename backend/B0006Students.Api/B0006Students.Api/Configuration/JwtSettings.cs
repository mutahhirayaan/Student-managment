using B0006Students.ViewModels;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;

namespace B0006Students.Api.Configuration
{
    public class JwtSettings
    {
        public static void Configure(WebApplicationBuilder builder)
        {
            IConfiguration configuration = builder.Configuration;
            var jwtSettings = configuration.GetSection("jwt");
            builder.Services.Configure<JwtSettingsVm>(jwtSettings);

            var jwt = jwtSettings.Get<JwtSettingsVm>();
            var key = Encoding.ASCII.GetBytes(jwt.Key);

            builder.Services.AddAuthentication(e =>
            {
                e.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
            }).AddJwtBearer(e =>
            {
                e.RequireHttpsMetadata = true;
                e.SaveToken=true;
                e.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidIssuer = jwt.Issuer,
                    ValidAudience = jwt.Audience,
                    ValidateLifetime = true,
                    ClockSkew = TimeSpan.Zero,
                    IssuerSigningKey = new SymmetricSecurityKey(key)
                };
            });
        }
    }
}
