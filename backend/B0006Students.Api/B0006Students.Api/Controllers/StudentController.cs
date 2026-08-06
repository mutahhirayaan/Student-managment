using B0006Students.Api.Configuration;
using B0006Students.Services;
using B0006Students.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace B0006Students.Api.Controllers
{
    [Route("api/[controller]/[action]")]
    [ApiController]
    public class StudentController : ControllerBase
    {
        private readonly IStudent repo;
        public StudentController(IStudent _repo)
        {
            repo = _repo;
        }

        [HttpGet]
        [Authorize]
        public async Task<IActionResult> GetStudent(int Id)
        {
            return Ok(await repo.GetStudent(Id));
        }
        [HttpGet]
        [Authorize]
        public IActionResult GetStudents(int PageNo, int PageSize)
        {
            return Ok(repo.GetStudents(PageNo, PageSize));
        }
        [HttpPost]
        [AuthorizeRole(CRole.Administrator)]
        public async Task<IActionResult> Add(StudentVm student)
        {
            return Ok(await repo.Add(student));
        }
        [HttpPost]
        [AuthorizeRole(CRole.Administrator)]
        public async Task<IActionResult> Update(StudentVm student)
        {
            return Ok(await repo.Update(student));
        }
        [HttpDelete]
        [AuthorizeRole(CRole.Administrator)]
        public async Task<IActionResult> Delete(int Id)
        {
            return Ok(await repo.Delete(Id));
        }

    }
}
