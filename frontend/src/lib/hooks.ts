import { useState, useEffect } from "react";
import { apiClient, Book, Quote } from "./api";

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setIsLoading(true);
        const data = await apiClient.getBooks();
        setBooks(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch books");
      } finally {
        setIsLoading(false);
      }
    };

    fetchBooks();
  }, []);

  const addBook = async (title: string, author: string, cover: string) => {
    try {
      const newBook = await apiClient.createBook(title, author, cover);
      setBooks((prev) => [newBook, ...prev]);
      return newBook;
    } catch (err) {
      throw err;
    }
  };

  return { books, isLoading, error, addBook };
}

export function useQuotes() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchQuotes = async () => {
      try {
        setIsLoading(true);
        const data = await apiClient.getQuotes();
        setQuotes(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch quotes");
      } finally {
        setIsLoading(false);
      }
    };

    fetchQuotes();
  }, []);

  const addQuote = async (text: string, bookId: number) => {
    try {
      const newQuote = await apiClient.createQuote(text, bookId);
      setQuotes((prev) => [newQuote, ...prev]);
      return newQuote;
    } catch (err) {
      throw err;
    }
  };

  return { quotes, isLoading, error, addQuote };
}
