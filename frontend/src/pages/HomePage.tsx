import React from 'react';
import { Link } from 'react-router-dom';
import { addedBooks, reviewedBooks } from '../data/mockData';
import { BookItem, ReviewedBookItem } from '../components/BookItem';
import './HomePage.css';

const HomePage: React.FC = () => { // Note the: React.FC
    return (
        <div className="home-page">
            <header className="main-header">
                <h1>My Book Review Website</h1>
            </header>

            <div className="container">
                {/* Added Books Column */}
                <div className="column">
                    <h2>Recently Added Books</h2>
                    {addedBooks.map(book => (
                        <Link to={`/book/${book.id}`} key={book.id}>
                            <BookItem
                                title={book.title}
                                author={book.author}
                            />
                        </Link>
                    ))}
                </div>

                {/* Reviewed Books Column */}
                <div className="column">
                    <h2>Recently Reviewed Books</h2>
                    {reviewedBooks.map(book => (
                        <Link to={`/book/${book.id}`} key={book.id}>
                            <ReviewedBookItem
                                title={book.title}
                                author={book.author}
                                review={book.review}
                            />
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default HomePage;