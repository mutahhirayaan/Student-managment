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
    public class BookController : ControllerBase
    {
        private readonly IBook repo;
        public BookController(IBook _repo)
        {
            repo = _repo;
        }

        [HttpGet]
        [Authorize]
        public async Task<IActionResult> GetBook(int Id)
        {
            return Ok(await repo.GetBook(Id));
        }
        [HttpGet]
        [Authorize]
        public IActionResult GetBooks(int PageNo , int PageSize)
        {
            return Ok(repo.GetBooks(PageNo, PageSize));
        }
        [HttpPost]
        [AuthorizeRole(CRole.Administrator)]
        public async Task<IActionResult> Add(BookVm book)
        {
            return Ok(await repo.Add(book));
        }
        [HttpPost]
        [AuthorizeRole(CRole.Administrator)]
        public async Task<IActionResult> Update(BookVm book)
        {
            return Ok(await repo.Update(book));
        }
        [HttpDelete]
        [AuthorizeRole(CRole.Administrator)]
        public async Task<IActionResult> Delete(int Id)
        {
            return Ok(await repo.Delete(Id));
        }

    }
}
