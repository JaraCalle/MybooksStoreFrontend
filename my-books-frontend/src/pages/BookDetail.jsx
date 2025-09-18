import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { API_URL } from "../api";

export default function BookDetail() {
  const { book_id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/books/${book_id}`)
      .then(res => res.json())
      .then(data => setBook(data));
  }, [book_id]);

  if (!book) return <p className="text-center text-gray-400 mt-10">Cargando...</p>;

  return (
    <div className="max-w-2xl mx-auto p-6 bg-gray-900 text-white rounded-lg shadow-lg">
      {book.image_url && <img src={book.image_url} alt={book.title} className="w-full h-64 object-cover rounded-md" />}
      <h1 className="text-3xl font-bold mt-4">{book.title}</h1>
      <p className="text-lg text-gray-400">Autor: {book.author}</p>
      <p className="mt-4">{book.description}</p>
      <Link to="/" className="inline-block mt-6 bg-purple-500 px-4 py-2 rounded-lg hover:bg-purple-400">⬅ Volver</Link>
    </div>
  );
}
