using B0006Students.Api.Configuration;
using B0006Students.Services;
using B0006Students.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;

namespace B0006Students.Api.Controllers
{
    [Route("api/[controller]/[action]")]
    [ApiController]
    public class AllotmentController : ControllerBase
    {
        private readonly IAllotment repo;
        public AllotmentController(IAllotment _repo)
        {
            repo = _repo;
        }
        [HttpGet]
        [Authorize]
        public async Task<IActionResult> GetAllotment(int Id)
        {
            return Ok(await repo.GetAllotment(Id));
        }
        [HttpGet]
        [Authorize]
        public IActionResult GetAllotments(int PageNo, int PageSize)
        {
            return Ok(repo.GetAllotments(PageNo, PageSize));
        }
        [HttpPost]
        [AuthorizeRole(CRole.Administrator)]
        public async Task<IActionResult> Add(AllotmentVm allotment)
        {
            return Ok(await repo.Add(allotment));
        }
        [HttpPost]
        [AuthorizeRole(CRole.Administrator)]
        public async Task<IActionResult> Update(AllotmentVm allotment)
        {
            return Ok(await repo.Update(allotment));
        }
        [HttpDelete]
        [AuthorizeRole(CRole.Administrator)]
        public async Task<IActionResult> Delete(int Id)
        {
            return Ok(await repo.Delete(Id));
        }
    }
}
