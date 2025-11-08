// frontend/src/App.tsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import HomePage from './pages/HomePage';
import BookDetailsPage from './pages/BookDetailsPage';

// Notice this is typed as a React Functional Component
const App: React.FC = () => {
    return (
        // BrowserRouter handles the URL
        <BrowserRouter>
            <div className="App">
                {/* Routes looks at the current URL */}
                <Routes>
                    {/* If URL is "/", show HomePage */}
                    <Route path="/" element={<HomePage />} />

                    {/* If URL is "/book/1" or "/book/2", show BookDetailsPage */}
                    <Route path="/book/:id" element={<BookDetailsPage />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;