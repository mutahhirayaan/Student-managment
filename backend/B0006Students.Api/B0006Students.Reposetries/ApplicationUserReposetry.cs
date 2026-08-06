using B0006Students.Models;
using B0006Students.Services;
using B0006Students.ViewModels;
using B0006Students.ViewModels.Param;
using B0006Students.ViewModels.Results;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using System;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using System.Threading.Tasks;

namespace B0006Students.Reposetries
{
    public class ApplicationUserReposetry : IApplicationUser
    {
        private readonly ApplicationDbContext context;
        private readonly UserManager<ApplicationUser> userManager;
        private readonly JwtSettingsVm jwtSettings;

        public ApplicationUserReposetry(ApplicationDbContext _context,
            UserManager<ApplicationUser> _userManager,
            IOptions<JwtSettingsVm>jwtoptions)
        {
            context = _context;
            userManager = _userManager;
            jwtSettings = jwtoptions.Value;
        }
        public async Task<ResultVm> Add(ApplicationUserVm model)
        { 
            ResultVm result = new ResultVm();
            try
            {
                ApplicationUser user = new ApplicationUser
                {
                    UserName = model.UserName,
                    Email = model.Email,
                    PhoneNumber = model.PhoneNumber,
                    Address = model.Address,
                    FullName = model.FullName,
                    Role = model.Role,
                };
                var res = await userManager.CreateAsync(user, "Abcd@1234");
                if (res.Succeeded)
                {
                    result.Succedded = true;
                    result.Message = "Added Successfully";
                }
                else
                {
                    result.Succedded = false;
                    result.Message = "Failed";
                }
            }
            catch (Exception ex)
            {
                result.Succedded = false;
                result.Message = ex.Message;
            }
            return result;
        }

        public async Task<RAuth> Authenticate(PAuthenticate model)
        {
            RAuth result = new RAuth();
            try
            {
                var user = await userManager.FindByNameAsync(model.UserName);
                if (user == null)
                {
                    result.Result = new ResultVm { Succedded = false, Message = "User Not Found" };
                    return result;
                }
                var check = await userManager.CheckPasswordAsync(user, model.Password);
                if (!check)
                {
                    result.Result = new ResultVm { Succedded = false, Message = "Invalid Password" };
                    return result;
                }
                var key = Encoding.ASCII.GetBytes(jwtSettings.Key);
                var tokenhandler = new JwtSecurityTokenHandler();
                var tokenDescritor = new SecurityTokenDescriptor
                {
                    Issuer = jwtSettings.Issuer,
                    Audience = jwtSettings.Audience,
                    Expires = DateTime.Now.AddMinutes(jwtSettings.ExpiryInMinutes),
                    SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256),
                    Subject = new ClaimsIdentity(new Claim[]
                    {
                        new Claim (JwtRegisteredClaimNames.Sub, jwtSettings.Subject),
                        new Claim (JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString()),
                        new Claim(JwtRegisteredClaimNames.Iat, DateTime.Now.ToString()),
                        new Claim ("Id", user.Id),
                        new Claim ("UserName", user.UserName),
                        new Claim ( ClaimTypes.Role, user.Role.ToString())
                    })
                };
                var newtoken = tokenhandler.CreateToken(tokenDescritor);
                var token = tokenhandler.WriteToken(newtoken);

                result.Id = user.Id;
                result.UserName = user.UserName;
                result.Token = token;
                result.Role = user.Role;
                result.Result = new ResultVm { Succedded = true, Message= "Success"};
            }
            catch (Exception ex)
            {
                result.Result = new ResultVm { Succedded = false, Message =ex.Message };
            }
            return result;
        }

        public RApplicationUserList GetAll()
        {
            RApplicationUserList userList = new RApplicationUserList();
            try
            {
                var users = context.ApplicationUsers.ToList();
                List<ApplicationUserVm> applicationUserVm = new List<ApplicationUserVm>();
                foreach (var user in users)
                {
                    ApplicationUserVm vm = new ApplicationUserVm();
                    {
                        vm.Id = user.Id;
                        vm.UserName = user.UserName;
                        vm.PhoneNumber = user.PhoneNumber;
                        vm.Email = user.Email;
                        vm.FullName = user.FullName;
                        vm.Address = user.Address;
                    };
                    applicationUserVm.Add(vm);
                }
                userList.Data = applicationUserVm;
                userList.Result = new ResultVm { Succedded = true, Message = "Success" };
            }
            catch (Exception ex)
            {
                userList.Result = new ResultVm { Succedded = false, Message = ex.Message };
            }
            return userList;
        }
        public ResultVm Update(ApplicationUserVm model)
        {
            ResultVm result = new ResultVm();
            try
            {
                ApplicationUser user = new ApplicationUser
                {
                    Id = model.Id,
                    UserName = model.UserName,
                    Email = model.Email,
                    PhoneNumber = model.PhoneNumber,
                    Address = model.Address,
                    FullName = model.FullName,
                };
                context.ApplicationUsers.Update(user);
                var res = context.SaveChanges();
                if(res >0)
                {
                    result.Succedded = true;
                    result.Message = "Added Successfully";
                }
                else
                {
                    result.Succedded = false;
                    result.Message = "Failed";
                }
            }
            catch (Exception ex)
            {
                result.Succedded = false;
                result.Message = ex.Message;
            }
            return result;
        }
    }
}
