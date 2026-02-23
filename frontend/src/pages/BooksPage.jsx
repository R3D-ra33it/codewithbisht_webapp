import React, { useEffect, useState } from "react";
import apiClient from "../apiClient";

const BooksPage = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    apiClient
      .get("books/items/")
      .then((res) => setBooks(res.data.results ?? res.data))
      .catch(() => setBooks([]));
  }, []);

  return (
    <section className="container-page">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">
          Books
        </h2>
        <p className="text-sm text-slate-400">
          Structured books with chapters and lessons. Great for deep dives.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {books.map((book) => (
          <div
            key={book.id}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 flex flex-col gap-2"
          >
            <h3 className="text-sm font-semibold text-white">{book.title}</h3>
            <p className="text-xs text-slate-500">{book.subtitle}</p>
            {book.is_paid ? (
              <p className="text-xs text-indigo-300 font-semibold">
                Paid · ₹{book.price}
              </p>
            ) : (
              <p className="text-xs text-emerald-300 font-semibold">Free</p>
            )}
          </div>
        ))}
        {books.length === 0 && (
          <p className="text-sm text-slate-500">
            No books yet. Create a book from the admin.
          </p>
        )}
      </div>
    </section>
  );
};

export default BooksPage;

