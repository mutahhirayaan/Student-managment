using B0006Students.Models;
using B0006Students.Services;
using B0006Students.ViewModels;
using B0006Students.ViewModels.Results;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Text;
using System.Threading.Tasks;
using X.PagedList.Extensions;

namespace B0006Students.Reposetries
{
    public class AllotmentReposetry : IAllotment
    {
        private readonly ApplicationDbContext context;
        public AllotmentReposetry(ApplicationDbContext _context)
        {
            context = _context;
        }
        public async Task<RAllotment> GetAllotment(int Id)
        {
            RAllotment allotmentR = new RAllotment();
            try
            {
                var allotment = await context.Allotments.Include(e => e.Student).Include(e => e.Book)
                    .FirstOrDefaultAsync(e => e.Id == Id);
                if (allotment != null)
                {
                    AllotmentVm allotmentvm = new AllotmentVm
                    {
                        Id = allotment.Id,
                        Student = new StudentVm
                        {
                            Id = allotment.Student.Id,
                            Name = allotment.Student.Name,
                            Address = allotment.Student.Add,
                            DOB = allotment.Student.DOB,
                            PhoneNo = allotment.Student.Phone
                        },
                        StudentId = allotment.StudentId,
                        Book = new BookVm
                        {
                            Id = allotment.Book.Id,
                            Name = allotment.Book.Name,
                            Author = allotment.Book.Author,
                            Publication = allotment.Book.Publication,
                        },
                        BookId = allotment.BookId,
                        OnDate = allotment.OnDate,
                        Note = allotment.Note,
                    };
                    allotmentR.Data = allotmentvm;
                    allotmentR.Result = new ResultVm { Succedded = true, Message = "Found Successfully" };
                }
                else
                {
                    allotmentR.Result = new ResultVm { Succedded = false, Message = "Not Found" };
                }
            }
            catch (Exception ex)
            {
                allotmentR.Result = new ResultVm { Succedded = false, Message = ex.Message };
            }
            return allotmentR;
        }
        public RAllotmentList GetAllotments(int PageNo, int PageSize)
        {
            var allotment = context.Allotments.Include(e => e.Student).Include(e => e.Book)
                .ToPagedList(PageNo, PageSize);
            RAllotmentList allotmentlist = new RAllotmentList();
            try
            {
                List<AllotmentVm> lst = new List<AllotmentVm>();
                foreach (var allotmens in allotment)
                {
                    AllotmentVm vm = new AllotmentVm
                    {
                        Id = allotmens.Id,
                        Student = new StudentVm
                        {
                            Id = allotmens.Student.Id,
                            Name = allotmens.Student.Name,
                            Address = allotmens.Student.Add,
                            DOB = allotmens.Student.DOB,
                            PhoneNo = allotmens.Student.Phone
                        },
                        StudentId = allotmens.StudentId,
                        Book = new BookVm
                        {
                            Id = allotmens.Book.Id,
                            Name = allotmens.Book.Name,
                            Author = allotmens.Book.Author,
                            Publication = allotmens.Book.Publication,
                        },
                        BookId = allotmens.BookId,
                        OnDate = allotmens.OnDate,
                        Note = allotmens.Note,
                    };
                    lst.Add(vm);
                }
                allotmentlist.Data = lst;
                allotmentlist.Result = new ResultVm { Succedded = true, Message = "Successfully" };
            }
            catch (Exception ex)
            {
                allotmentlist.Result = new ResultVm { Succedded = false, Message = ex.Message };
            }
            return allotmentlist;
        } 
        public async Task<ResultVm> Add(AllotmentVm allotment)
        {
            try
            {
                Allotment dballotment = new Allotment
                {

                    StudentId = allotment.StudentId,
                    BookId = allotment.BookId,
                    OnDate = allotment.OnDate,
                    Note = allotment.Note,
                };
                context.Allotments.Add(dballotment);
                var res = await context.SaveChangesAsync();
                if (res > 0) return new ResultVm { Succedded = true, Message = "Saved Successfully" };
                else return new ResultVm { Succedded = false, Message = "Not Saved" };
            }
            catch (Exception ex)
            {
                return new ResultVm { Succedded = false, Message = ex.Message };
            }
        }
        public async Task<ResultVm> Update(AllotmentVm allotment)
        {
            try
            {
                Allotment dballotment = new Allotment
                {
                    Id = allotment.Id,
                    StudentId = allotment.StudentId,
                    BookId = allotment.BookId,
                    OnDate = allotment.OnDate,
                    Note = allotment.Note,
                };
                var check = context.Allotments.Find(dballotment.Id);
                if (check != null)
                {
                    check.StudentId = allotment.StudentId;
                    check.BookId = allotment.BookId;
                    check.OnDate = allotment.OnDate;
                    check.Note = allotment.Note;

                    context.Allotments.Update(check);
                    var res = await context.SaveChangesAsync();
                    if (res > 0) return new ResultVm { Succedded = true, Message = "Saved" };
                    else return new ResultVm { Succedded = false, Message = "Not Saved" };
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
                var check = context.Allotments.Find(Id);
                if (check != null)
                {
                    context.Allotments.Remove(check);
                    var res = await context.SaveChangesAsync();
                    if (res > 0) return new ResultVm { Succedded = true, Message = "Deleted" };
                    else return new ResultVm { Succedded = false, Message = "Not Delete" };
                }
                else
                {
                    return new ResultVm { Succedded = false, Message = "not found" };
                }
            }
            catch (Exception ex)
            {
                return new ResultVm { Succedded = false, Message = ex.Message };
            }
        }
    }
}
