import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../api";

export default function Home() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/books`)
      .then(res => res.json())
      .then(data => setBooks(data));
  }, []);

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {books.map(book => (
        <div key={book.id} className="bg-gray-800 text-white p-4 rounded-xl shadow-md hover:shadow-lg transition">
          {book.image_url && (
            <img src={book.image_url} alt={book.title} className="h-48 w-full object-cover rounded-md" />
          )}
          <h2 className="text-xl font-bold mt-2">{book.title}</h2>
          <p className="text-sm text-gray-400">by {book.author}</p>
          <Link to={`/${book.id}`} className="mt-3 inline-block bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-400">
            Ver detalle
          </Link>
        </div>
      ))}
    </div>
  );
}
