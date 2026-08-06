using B0006Students.Models;
using B0006Students.ViewModels;
using B0006Students.ViewModels.Results;
using System;
using System.Collections.Generic;
using System.Text;

namespace B0006Students.Services
{
    public interface IBook
    {
        public Task<RBook> GetBook(int Id);
        public RBookList GetBooks(int PageNo , int PageSize );
        public Task<ResultVm> Add(BookVm book);
        public Task<ResultVm> Update(BookVm book);
        public Task<ResultVm> Delete(int Id);
    }
}
