import "./App.css";
import BookCard from "./BookCard";

function App() {
  const books = [
    {
      id: 1,
      title: "Atomic Habits",
      author: "James Clear",
      genre: "Self-Help",
      year: 2018,
      description:
        "A powerful book that explains how small habits shape your identity and transform your life."
    },
    {
      id: 2,
      title: "The Alchemist",
      author: "Paulo Coelho",
      genre: "Fiction",
      year: 1988,
      description:
        "An inspiring tale about following your dreams and trusting the journey the universe creates for you."
    },
    {
      id: 3,
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      genre: "Finance",
      year: 1997,
      description:
        "This book changed my mindset about money, assets, education, and financial independence."
    },
    {
      id: 4,
      title: "Ikigai",
      author: "Héctor García",
      genre: "Self-Help",
      year: 2016,
      description:
        "A beautiful guide explaining the Japanese secret to a long, happy, and meaningful life."
    },
    {
      id: 5,
      title: "Sapiens",
      author: "Yuval Noah Harari",
      genre: "History",
      year: 2011,
      description:
        "A deep look at how humans evolved, shaped societies, and transformed the world over thousands of years."
    }
  ];

  const totalBooks = books.length;
  const mostCommonGenre = "Self-Help"; // You can manually select

  return (
    <div className="app">
      {/* Header */}
      <header>
        <h1>My Book Collection</h1>
        <p>Books That Changed My Perspective</p>
      </header>

      {/* Books List */}
      <section>
        <h2>Book List</h2>

        {books.map((book) => (
          <BookCard
            key={book.id}
            title={book.title}
            author={book.author}
            genre={book.genre}
            year={book.year}
            description={book.description}
          />
        ))}
      </section>

      {/* Summary */}
      <section className="summary">
        <h3>Books Summary</h3>
        <p><strong>Total Books:</strong> {totalBooks}</p>
        <p><strong>Most Common Genre:</strong> {mostCommonGenre}</p>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2025 Sayyad ishad</p>
        <p>Email: Sayyad@example.com</p>
      </footer>
    </div>
  );
}

export default App;
