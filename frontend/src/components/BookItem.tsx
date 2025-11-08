import React from 'react';
import './BookItem.css';

interface BookItemProps {
    title: string;
    author: string;
}

export const BookItem: React.FC<BookItemProps> = ({ title, author }) => {
    return (
        <div className="book-item">
            <h3>{title}</h3>
            <p>by {author}</p>
        </div>
    );
};

interface ReviewedBookItemProps {
    title: string;
    author: string;
    review?: string; // Make review optional
}

export const ReviewedBookItem: React.FC<ReviewedBookItemProps> = ({ title, author, review }) => {
    return (
        <div className="book-item">
            <h3>{title}</h3>
            <p>by {author}</p>
            {/* Only render the review if it exists */}
            {review && (
                <p style={{ fontStyle: 'normal', color: '#000', marginTop: '5px' }}>
                    <strong>Review:</strong> "{review}"
                </p>
            )}
        </div>
    );
};