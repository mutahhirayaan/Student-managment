using B0006Students.Api.Configuration;
using B0006Students.Models;
using B0006Students.Reposetries;
using B0006Students.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi;
using Microsoft.OpenApi.Models;
using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.


builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi(e=>
{
    e.AddDocumentTransformer((doc, _, _) =>
    {
        doc.Components ??= new OpenApiComponents();
        doc.Components.SecuritySchemes.Add(JwtBearerDefaults.AuthenticationScheme, new OpenApiSecurityScheme
        {
            BearerFormat= JwtBearerDefaults.AuthenticationScheme,
            Scheme = JwtBearerDefaults.AuthenticationScheme,
            Type= SecuritySchemeType.Http
        });
        return Task.CompletedTask;
    });
});

IConfiguration configuration = builder.Configuration;
builder.Services.AddDbContextPool<ApplicationDbContext>(e =>
{
    e.UseMySql(configuration.GetConnectionString("LocalConnection"),
      ServerVersion.AutoDetect(configuration.GetConnectionString("LocalConnection")),
      e => e.MigrationsAssembly("B0006Students.Api"));
});
builder.Services.AddIdentity<ApplicationUser, IdentityRole>().
    AddEntityFrameworkStores<ApplicationDbContext>().
    AddDefaultTokenProviders();

builder.Services.AddScoped<IApplicationUser, ApplicationUserReposetry>();
builder.Services.AddScoped<IStudent , StudentReposetry>();
builder.Services.AddScoped<IBook, BookReposetry>();
builder.Services.AddScoped<IAllotment, AllotmentReposetry>();

JwtSettings.Configure(builder);
 
var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{   
}
app.UseCors(e=> e.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader());

app.MapOpenApi();

app.MapScalarApiReference("/", e =>
{
    e.Title = (" Batch 0006 App");
    e.Theme = ScalarTheme.BluePlanet;
    e.Authentication = new ScalarAuthenticationOptions { PreferredSecurityScheme = JwtBearerDefaults.AuthenticationScheme };
});

app.UseHttpsRedirection();

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

app.Run();
