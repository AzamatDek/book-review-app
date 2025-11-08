export interface Book {
    id: number;
    title: string;
    author: string;
    image: string; // This will be a URL
    synopsis: string;
    genres: string[];
    tags: string[];
    review?: string; // The '?' makes this field optional
}