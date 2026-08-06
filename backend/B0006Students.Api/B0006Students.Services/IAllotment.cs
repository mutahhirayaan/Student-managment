using B0006Students.Models;
using B0006Students.ViewModels;
using B0006Students.ViewModels.Results;
using System;
using System.Collections.Generic;
using System.Text;

namespace B0006Students.Services
{
    public interface IAllotment
    {
        public Task<RAllotment> GetAllotment(int Id);
        public RAllotmentList GetAllotments(int PageNo, int PageSize);
        public Task<ResultVm> Add(AllotmentVm allotment);
        public Task<ResultVm> Update(AllotmentVm allotment);
        public Task<ResultVm> Delete(int Id);
    }
}