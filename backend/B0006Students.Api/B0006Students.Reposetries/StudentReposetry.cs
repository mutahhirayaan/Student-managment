using Azure;
using B0006Students.Models;
using B0006Students.Services;
using B0006Students.ViewModels;
using B0006Students.ViewModels.Results;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Runtime.ConstrainedExecution;
using System.Text;
using X.PagedList.Extensions;

namespace B0006Students.Reposetries
{
    public class StudentReposetry : IStudent
    {
        private readonly ApplicationDbContext context;
        public StudentReposetry(ApplicationDbContext _context)
        {
            context = _context;
        }
        public async Task<RStudent> GetStudent(int Id)
        {
            RStudent studentR = new RStudent();
            try
            {
                var student = await context.Students.FirstOrDefaultAsync(e => e.Id == Id);
                if (student != null)
                {
                    StudentVm studentvm = new StudentVm
                    {
                        Id = student.Id,
                        Name = student.Name,
                        Address = student.Add,
                        DOB = student.DOB,
                        PhoneNo = student.Phone,
                    };
                    studentR.Data = studentvm;
                    studentR.Result = new ResultVm { Succedded = true, Message = "Found Successfully" };
                }
                else
                {
                    studentR.Result = new ResultVm { Succedded = false, Message = "Not Found" };
                }
            }
            catch (Exception ex)
            {
                studentR.Result = new ResultVm { Succedded = false, Message = ex.Message };
            }
            return studentR;
        }
        public RStudentList GetStudents(int PageNo, int PageSize)
        {
            RStudentList studentList = new RStudentList();
            try
            {
                var students = context.Students.ToPagedList(PageNo, PageSize);
                List<StudentVm> studentVm = new List<StudentVm>();
                foreach (var student in students)
                {
                    StudentVm vm = new StudentVm
                    {
                        Id = student.Id,
                        Name = student.Name,
                        Address = student.Add,
                        PhoneNo = student.Phone,
                        DOB = student.DOB,
                        
                    };
                    studentVm.Add(vm);
                }
                studentList.Data = studentVm;
                studentList.Result = new ResultVm { Succedded = true, Message = "Success" };
            }
            catch (Exception ex)
            {
                studentList.Result = new ResultVm { Succedded = false, Message = ex.Message };
            }
            return studentList;
        }
        public async Task<ResultVm> Add(StudentVm student)
        {
            try
            {
                Student dbStudent = new Student
                {
                    Name = student.Name,
                    Add = student.Address,
                    Phone = student.PhoneNo,
                    DOB = student.DOB,
                    
                };

                context.Students.Add(dbStudent);
                var res = await context.SaveChangesAsync();
                if (res > 0) return new ResultVm { Succedded = true, Message = "Saved Successfully" };
                else return new ResultVm { Succedded = false, Message = "Not Saved" };
            }
            catch (Exception ex)
            {
                return new ResultVm { Succedded = false, Message = ex.Message };
            }
        }
        public async Task<ResultVm> Update(StudentVm student)
        {
            try
            {
                Student dbStudent = new Student
                {
                    Id = student.Id,
                    Name = student.Name,
                    Add = student.Address,
                    Phone = student.PhoneNo,
                    DOB = student.DOB,
                    
                };
                var check = context.Students.Find(dbStudent.Id);
                if (check != null)
                {
                    check.Name = student.Name;
                    check.Add = student.Address;
                    check.Phone = student.PhoneNo;
                    check.DOB = student.DOB;
                    

                    context.Students.Update(check);
                    var res = await context.SaveChangesAsync();
                    if (res > 0) return new ResultVm { Succedded = true, Message = "Update Successfully" };
                    else return new ResultVm { Succedded = false, Message = "Not Update" };
                }
                else
                {
                    return new ResultVm { Succedded = false, Message = "not found" };
                }
            }
            catch (Exception ex)
            {
                return new ResultVm
                {
                    Succedded = false,
                    Message = ex.Message
                };
            }
        }
        public async Task<ResultVm> Delete(int Id)
        {
            try
            {
                var check = context.Students.Find(Id);
                if (check != null)
                {
                    context.Students.Remove(check);
                    var res = await context.SaveChangesAsync();
                    if (res > 0) return new ResultVm { Succedded = true, Message = "Delete Successfully" };
                    else return new ResultVm { Succedded = false, Message = "Delete Update" };
                }
                else
                {
                    return new ResultVm { Succedded = false, Message = "not found" };
                }
            }
            catch (Exception ex)
            {
                return new ResultVm
                {
                    Succedded = false,
                    Message = ex.Message
                };
            }
        }
     }
}