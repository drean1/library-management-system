
using System.Linq;
using backend.Models;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BookController : ControllerBase
{
    private static readonly List<Book> Books = new()
    {
        new Book
        {
            Id = 1,
            Title = "Clean Code",
            Author = "Robert C. Martin",
            Category = "Programming",
            Stock = 5
        },
        new Book
        {
            Id = 2,
            Title = "Atomic Habits",
            Author = "James Clear",
            Category = "Self Development",
            Stock = 8
        }
    };

    // GET: api/book
    [HttpGet]
    public ActionResult<List<Book>> GetBooks()
    {
        return Ok(Books);
    }

    // POST: api/book
    [HttpPost]
    public ActionResult<Book> AddBook(Book book)
    {
        book.Id = Books.Count == 0
            ? 1
            : Books.Max(b => b.Id) + 1;

        Books.Add(book);

        return Ok(book);
    }

    // DELETE: api/book/1
    [HttpDelete("{id}")]
    public IActionResult DeleteBook(int id)
    {
        var book = Books.FirstOrDefault(b => b.Id == id);

        if (book == null)
        {
            return NotFound();
        }

        Books.Remove(book);

        return NoContent();
    }
}
