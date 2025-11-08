import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBookById } from '../data/mockData';
import './BookDetailsPage.css';

// Define the shape of the URL parameters
type BookDetailsParams = {
    id: string;
};

const BookDetailsPage: React.FC = () => {
    // Get the 'id' from the URL and tell TS it's a string
    const { id } = useParams<BookDetailsParams>();
    const book = getBookById(id);

    if (!book) {
        return (
            <div>
                <h2>Book not found!</h2>
                <Link to="/">Go back home</Link>
            </div>
        );
    }

    // After the 'if' block, TS knows 'book' is a full Book object
    return (
        <div className="details-page">
            <Link to="/" className="back-link">&larr; Back to all books</Link>
            <div className="book-details-container">
                <div className="book-image">
                    <img src="https://via.placeholder.com/300x450.png?text=Book+Cover" alt={book.title} />
                </div>
                <div className="book-info">
                    <h1>{book.title}</h1>
                    <h2>by {book.author}</h2>
                    <h3>Synopsis</h3>
                    <p>{book.synopsis}</p>
                </div>
            </div>
            <div className="book-meta">
                <div className="meta-section">
                    <h3>Genres</h3>
                    <div className="tags-container">
                        {book.genres.map(genre => (
                            <span key={genre} className="tag">{genre}</span>
                        ))}
                    </div>
                </div>
                <div className="meta-section">
                    <h3>Tags</h3>
                    <div className="tags-container">
                        {book.tags.map(tag => (
                            <span key={tag} className="tag">{tag}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default BookDetailsPage;