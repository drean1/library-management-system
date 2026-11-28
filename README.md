# Library Management System

A fullstack Library Management System built with **ASP.NET Core Web API** and **React TypeScript**. This project is developed as a personal learning project to explore fullstack web development, REST API integration, and frontend-backend communication.

## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- CSS

### Backend

- C#
- ASP.NET Core Web API
- REST API

## Features

- **Dashboard** – Displays library statistics, including total titles, total stock, and categories.
- **View Books** – Retrieves and displays the book collection from the backend API.
- **Add Books** – Adds new books through the REST API.
- **Delete Books** – Removes books from the collection.
- **Search Books** – Searches books by title, author, or category.

## Project Structure

```text
library-management-system/
├── backend/
│   └── ...
├── frontend/
│   ├── src/
│   ├── public/
│   └── ...
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have installed:

- [.NET SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/drean1/library-management-system.git
cd library-management-system
```

### 2. Run the Backend

Open a terminal:

```bash
cd backend
dotnet restore
dotnet run
```

The backend API runs at:

```text
http://localhost:5159
```

### 3. Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend in your browser:

```text
http://localhost:5173
```

## API Endpoints

Base URL: `http://localhost:5159/api/book`

| Method | Endpoint         | Description         |
| ------ | ---------------- | ------------------- |
| GET    | `/api/book`      | Retrieve all books  |
| POST   | `/api/book`      | Add a new book      |
| DELETE | `/api/book/{id}` | Delete a book by ID |

### Example Request Body

```json
{
  "title": "The Clean Coder",
  "author": "Robert C. Martin",
  "category": "Programming",
  "stock": 4
}
```

## Current Development Status

This project is actively being developed. The current implementation uses an in-memory collection for storing book data.

Planned improvements:

- Update book information (PUT).
- Database integration.
- Book management improvements.
- Member management.
- Borrowing and returning books.

## Author

**Andrean**

- GitHub: [@drean1](https://github.com/drean1)

---

_Built as a personal project to learn and practice fullstack web development._
