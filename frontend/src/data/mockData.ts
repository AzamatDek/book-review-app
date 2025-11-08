// frontend/src/data/mockData.ts
import { Book } from '../types/Book';

export const addedBooks: Book[] = [ // Note the: Book[]
    { id: 1, title: 'To Kill a Mockingbird', author: 'Harper Lee', image: 'https://shorturl.at/image.jpg', synopsis: 'A classic novel of Southern gothic...', genres: ['Classic', 'Fiction'], tags: ['Justice', 'Coming-of-Age'] },
    { id: 2, title: '1984', author: 'George Orwell', image: 'https://shorturl.at/image.jpg', synopsis: 'A dystopian novel...', genres: ['Dystopian', 'Sci-Fi'], tags: ['Totalitarianism', 'Politics'] },
    { id: 3, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', image: 'https://shorturl.at/image.jpg', synopsis: 'A story of the roaring twenties...', genres: ['Fiction', 'Classic'], tags: ['Wealth', 'American Dream'] },
];

export const reviewedBooks: Book[] = [ // Note the: Book[]
    { id: 4, title: 'Moby Dick', author: 'Herman Melville', review: 'A whale of a tale!', image: 'https://shorturl.at/image.jpg', synopsis: 'The obsessed Captain Ahab...', genres: ['Adventure', 'Classic'], tags: ['Whaling', 'Obsession'] },
    { id: 5, title: 'Pride and Prejudice', author: 'Jane Austen', review: 'A classic romance.', image: 'https://shorturl.at/image.jpg', synopsis: 'The story of Elizabeth Bennet...', genres: ['Romance', 'Classic'], tags: ['Society', 'Marriage'] },
];

const allBooks: Book[] = [...addedBooks, ...reviewedBooks];

// Type the function's input and output
export const getBookById = (id: string | undefined): Book | undefined => {
    if (!id) {
        return undefined;
    }
    const numericId = parseInt(id); // Convert string from URL to number
    return allBooks.find(book => book.id === numericId);
};