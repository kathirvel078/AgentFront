import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import ChatPage from "./ChatPage";
import API from "../services/api";

const Dashboard = () => {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);

  const fetchBooks = async () => {
    try {
      const response = await API.get("/books");

      setBooks(response.data.books || []);

      if (response.data.books.length > 0) {
        setSelectedBook(response.data.books[0]);
      }
    } catch (error) {
      console.error("Failed to fetch books:", error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div className="flex h-screen bg-black text-white">

      {/* Sidebar */}
      <div className="w-80">
        <Sidebar
          books={books}
          selectedBook={selectedBook}
          setSelectedBook={setSelectedBook}
        />
      </div>

      {/* Chat Area */}
      <div className="flex-1">
        <ChatPage
          selectedBook={selectedBook}
          refreshBooks={fetchBooks}
        />
      </div>

    </div>
  );
};

export default Dashboard;