using B0006Students.Models;
using B0006Students.Services;
using B0006Students.ViewModels;
using B0006Students.ViewModels.Results;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Text;
using X.PagedList.Extensions;

namespace B0006Students.Reposetries
{
    public class BookReposetry : IBook
    {
        private readonly ApplicationDbContext context;
        public BookReposetry(ApplicationDbContext _context)
        {
            context = _context;
        }
        public async Task<RBook> GetBook(int Id)
        {
            RBook bookR = new RBook();
            try
            {
                var book = await context.Books.FirstOrDefaultAsync(e => e.Id == Id);
                if(book != null)
                {
                    BookVm bookvm = new BookVm
                    {
                        Id = book.Id,
                        Name = book.Name,
                        Author = book.Author,
                        Publication = book.Publication,
                    };
                    bookR.Data = bookvm;
                    bookR.Result = new ResultVm { Succedded = true, Message = "Found Successfully" };
                }
                else
                {
                    bookR.Result = new ResultVm { Succedded = false, Message = "Not Found" };
                }
            }
            catch (Exception ex)
            {
                bookR.Result = new ResultVm { Succedded = false, Message = ex.Message };
            }
            return bookR;
        }
        public RBookList GetBooks(int PageNo, int PageSize)
        {
            RBookList bookList = new RBookList();
            try
            {
                var books = context.Books.ToPagedList(PageNo, PageSize);
                List<BookVm> bookVm = new List<BookVm>();
                foreach (var book in books)
                {
                    BookVm vm = new BookVm
                    {
                        Id = book.Id,
                        Name = book.Name,
                        Author = book.Author,
                        Publication = book.Publication,
                        
                    };
                    bookVm.Add(vm);
                }
                bookList.Data = bookVm;
                bookList.Result = new ResultVm { Succedded = true, Message = "Success" };
            }
            catch (Exception ex)
            {
                bookList.Result = new ResultVm { Succedded = false, Message = ex.Message };
            }
            return bookList;
        }
        public async Task<ResultVm> Add(BookVm book)
        {
            try
            {
                Book dbBook = new Book
                {
                    Name = book.Name,
                    Author = book.Author,
                    Publication = book.Publication,
                    
                };

                context.Books.Add(dbBook);
                var res = await context.SaveChangesAsync();
                if (res > 0) return new ResultVm { Succedded = true, Message = "Saved Successfully" };
                else return new ResultVm { Succedded = false, Message = "Not Saved" };
            }
            catch (Exception ex)
            {
                return new ResultVm { Succedded = false, Message = ex.Message };
            }
        }
        public async Task<ResultVm> Update(BookVm book)
        {
            try
            {
                Book dbBook = new Book
                {
                    Id = book.Id,
                    Name = book.Name,
                    Author = book.Author,
                    Publication = book.Publication,
                    
                };
                var check = context.Books.Find(dbBook.Id);
                if (check != null)
                {
                    check.Name = book.Name;
                    check.Author = book.Author;
                    check.Publication = book.Publication;
                    

                    context.Books.Update(check);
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
                var check = context.Books.Find(Id);
                if (check != null)
                {
                    context.Books.Remove(check);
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
