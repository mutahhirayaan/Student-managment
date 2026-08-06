using B0006Students.Models;
using B0006Students.ViewModels;
using B0006Students.ViewModels.Results;
using System;
using System.Collections.Generic;
using System.Runtime.ConstrainedExecution;
using System.Text;

namespace B0006Students.Services
{
    public interface IStudent
    {
        public Task<RStudent> GetStudent(int Id);
        public RStudentList GetStudents(int PageNo, int PageSize);
        public Task<ResultVm> Add(StudentVm student);
        public Task<ResultVm> Update(StudentVm student);
        public Task<ResultVm> Delete(int Id);
    }
}