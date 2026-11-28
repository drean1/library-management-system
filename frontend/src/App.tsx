import { useEffect, useState } from "react";
import "./App.css";

type Book = {
  id: number;
  title: string;
  author: string;
  category: string;
  stock: number;
};

const initialBooks: Book[] = [
  {
    id: 1,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Programming",
    stock: 5,
  },
  {
    id: 2,
    title: "The Pragmatic Programmer",
    author: "David Thomas",
    category: "Programming",
    stock: 3,
  },
  {
    id: 3,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Development",
    stock: 8,
  },
  {
    id: 4,
    title: "Design Patterns",
    author: "Gang of Four",
    category: "Software Engineering",
    stock: 2,
  },
];

function App() {
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [stock, setStock] = useState(0);

  useEffect(() => {
    async function fetchBooks() {
      try {
        const response = await fetch("http://localhost:5159/api/book");

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data: Book[] = await response.json();
        setBooks(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Gagal mengambil data buku.",
        );
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, []);

  if (loading) {
    return <p>Loading books...</p>;
  }

  if (error) {
    return <p>Gagal memuat buku: {error}</p>;
  }

  const filteredBooks = books.filter((book) =>
    `${book.title} ${book.author} ${book.category}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const totalStock = books.reduce((total, book) => total + book.stock, 0);

  async function addBook() {
    try {
      const response = await fetch("http://localhost:5159/api/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          author,
          category,
          stock,
        }),
      });

      if (!response.ok) {
        throw new Error("Gagal menambahkan buku.");
      }

      const newBook: Book = await response.json();

      setBooks((current) => [...current, newBook]);

      // Kosongkan form setelah berhasil
      setTitle("");
      setAuthor("");
      setCategory("");
      setStock(0);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Terjadi Kesalahan.");
    }
  }

  async function deleteBook(id: number) {
    try {
      const response = await fetch(`http://localhost:5159/api/book/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Gagal menghapus buku. ");
      }

      setBooks((current) => current.filter((book) => book.id !== id));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Terjadi kesalahan.");
    }
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span>▦</span> Libra<span className="brand-light">ry</span>
        </div>
        <p className="menu-label">MENU</p>
        <div className="nav-item active">▦ &nbsp; Dashboard</div>
        <div className="nav-item">▤ &nbsp; Books</div>
        <div className="nav-item">♙ &nbsp; Members</div>
        <div className="nav-item">⇄ &nbsp; Borrowing</div>
        <div className="sidebar-bottom">
          Library Management
          <br />
          <small>Personal project · v1.0</small>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h1>Dashboard</h1>
          </div>
          <div className="profile">
            <div className="avatar">A</div>
            <span>Admin</span>
          </div>
        </header>

        <section className="welcome">
          <div>
            <p className="welcome-label">LIBRARY MANAGEMENT SYSTEM</p>
            <h2>Manage your library smarter.</h2>
            <p>Track your books and keep your collection organized.</p>
          </div>
          <div className="welcome-icon">▤</div>
        </section>

        <section className="stats">
          <article className="stat-card">
            <div className="stat-icon teal">▤</div>
            <p>Total Titles</p>
            <h2>{books.length}</h2>
            <small>Different book titles</small>
          </article>
          <article className="stat-card">
            <div className="stat-icon purple">▥</div>
            <p>Total Stock</p>
            <h2>{totalStock}</h2>
            <small>Books available in collection</small>
          </article>
          <article className="stat-card">
            <div className="stat-icon orange">⇄</div>
            <p>Categories</p>
            <h2>{new Set(books.map((book) => book.category)).size}</h2>
            <small>Book categories</small>
          </article>
        </section>

        <section className="add-book-form">
          <h2>Tambah Buku</h2>

          <input
            type="text"
            placeholder="Judul Buku"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="text"
            placeholder="Nama penulis"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />

          <input
            type="text"
            placeholder="Kategori"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <input
            type="number"
            placeholder="Stok"
            min="0"
            value={stock}
            onChange={(e) => setStock(Number(e.target.value))}
          />

          <button onClick={addBook}>Tambah Buku</button>
        </section>

        {/* DAFTAR BUKU */}
        <section className="book-section"></section>

        <section className="book-section">
          <div className="section-heading">
            <div>
              <h2>Book Collection</h2>
              <p>Manage and search your library inventory.</p>
            </div>
            <span className="book-count">{filteredBooks.length} books</span>
          </div>

          <div className="search-box">
            <span>⌕</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by title, author, or category..."
            />
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>BOOK TITLE</th>
                  <th>CATEGORY</th>
                  <th>STOCK</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {filteredBooks.map((book) => (
                  <tr key={book.id}>
                    <td>
                      <strong>{book.title}</strong>
                      <small className="author">{book.author}</small>
                    </td>
                    <td>
                      <span className="category">{book.category}</span>
                    </td>
                    <td>{book.stock}</td>
                    <td>
                      <span
                        className={`status ${book.stock > 0 ? "available" : "out"}`}
                      >
                        {book.stock > 0 ? "Available" : "Out of stock"}
                      </span>
                    </td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => deleteBook(book.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredBooks.length === 0 && (
                  <tr>
                    <td colSpan={5} className="empty">
                      No books found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
        <footer>
          Library Management · Built with React, TypeScript &amp; CSS
        </footer>
      </main>
    </div>
  );
}

export default App;
