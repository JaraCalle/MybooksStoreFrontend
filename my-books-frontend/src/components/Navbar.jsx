import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white p-4 shadow-lg flex justify-between">
      <h1 className="text-2xl font-bold text-purple-400">📚 MyBooks</h1>
      <div className="flex gap-4">
        <Link to="/" className="hover:text-purple-300">Home</Link>
        <Link to="/about" className="hover:text-purple-300">About</Link>
      </div>
    </nav>
  );
}
