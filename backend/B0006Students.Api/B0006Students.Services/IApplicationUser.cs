using B0006Students.ViewModels;
using B0006Students.ViewModels.Param;
using B0006Students.ViewModels.Results;
using System;
using System.Collections.Generic;
using System.Text;

namespace B0006Students.Services
{
    public interface IApplicationUser
    {
        public RApplicationUserList GetAll();
        public Task<ResultVm> Add(ApplicationUserVm model);
        public ResultVm Update(ApplicationUserVm model);
        public Task<RAuth> Authenticate(PAuthenticate model);
    }
}
