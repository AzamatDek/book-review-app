import React from 'react';
import './App.css';

// --- Your Static Data ---
// (Later, this will come from your Spring Boot backend!)

const addedBooks = [
  { id: 1, title: 'To Kill a Mockingbird', author: 'Harper Lee' },
  { id: 2, title: '1984', author: 'George Orwell' },
  { id: 3, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
];

const reviewedBooks = [
  { id: 4, title: 'Moby Dick', author: 'Herman Melville', review: 'A whale of a tale!' },
  { id: 5, title: 'Pride and Prejudice', author: 'Jane Austen', review: 'A classic romance.' },
];

// --- Your Components ---

function BookItem({ title, author }) {
  return (
      <div className="book-item">
        <h3>{title}</h3>
        <p>by {author}</p>
      </div>
  );
}

function ReviewedBookItem({ title, author, review }) {
  return (
      <div className="book-item">
        <h3>{title}</h3>
        <p>by {author}</p>
        <p style={{ fontStyle: 'normal', color: '#000', marginTop: '5px' }}>
          <strong>Review:</strong> "{review}"
        </p>
      </div>
  );
}

function App() {
  return (
      <div className="App">
        <header className="main-header">
          <h1>My Book Review Website</h1>
        </header>

        <div className="container">
          {/* Added Books Column */}
          <div className="column">
            <h2>Recently Added Books</h2>
            {addedBooks.map(book => (
                <BookItem
                    key={book.id}
                    title={book.title}
                    author={book.author}
                />
            ))}
          </div>

          {/* Reviewed Books Column */}
          <div className="column">
            <h2>Recently Reviewed Books</h2>
            {reviewedBooks.map(book => (
                <ReviewedBookItem
                    key={book.id}
                    title={book.title}
                    author={book.author}
                    review={book.review}
                />
            ))}
          </div>
        </div>
      </div>
  );
}

export default App;