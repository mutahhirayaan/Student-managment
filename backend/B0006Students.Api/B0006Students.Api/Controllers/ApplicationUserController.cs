using B0006Students.Api.Configuration;
using B0006Students.Services;
using B0006Students.ViewModels;
using B0006Students.ViewModels.Param;
using B0006Students.ViewModels.Results;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace B0006Students.Api.Controllers
{
    [Route("api/[controller]/[action]")]
    [ApiController]
    public class ApplicationUserController : ControllerBase
    {
        private readonly IApplicationUser repo;
        public ApplicationUserController(IApplicationUser _repo) 
        {
            repo = _repo;
        }

        [HttpGet]
        [Authorize]
        public IActionResult GetAll()
        {
            var res = repo.GetAll();
            return Ok(res);
        }
        [HttpPost]
        [AuthorizeRole(CRole.Administrator)]
        public async Task<IActionResult> Add(ApplicationUserVm model)
        {
            var res =await repo.Add(model);
            return Ok(res);
        }
        [HttpPost]
        [AuthorizeRole(CRole.Administrator)]
        public IActionResult Update(ApplicationUserVm model)
        {
            var res = repo.Update(model);
            return Ok(res);
        }
        [HttpPost]
        [AllowAnonymous]
        public async Task<IActionResult> Authenticate(PAuthenticate model)
        {
            var res= await repo.Authenticate(model);
            return Ok(res);
        }
    }
}
