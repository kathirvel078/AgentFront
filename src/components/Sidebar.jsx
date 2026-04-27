import React from "react";

const Sidebar = ({
  books = [],
  selectedBook,
  setSelectedBook
}) => {
  return (
    <div className="h-screen bg-black text-white border-r border-gray-800 p-5">

      <h2 className="text-xl font-semibold mb-5">
        📚 Your Books
      </h2>

      <div className="space-y-3">

        {books.length === 0 ? (
          <div className="text-sm text-gray-500 border border-dashed border-gray-700 rounded-xl p-4">
            No books uploaded yet.
          </div>
        ) : (
          books.map((book) => {
            const isActive =
              selectedBook?._id === book._id;

            return (
              <div
                key={book._id}
                onClick={() => setSelectedBook(book)}
                className={`p-4 rounded-2xl cursor-pointer border transition
                  ${
                    isActive
                      ? "bg-indigo-600 border-indigo-500"
                      : "bg-[#1E293B] border-gray-700 hover:bg-gray-800"
                  }`}
              >
                <h3 className="font-medium text-sm">
                  {book.title}
                </h3>

                <p className="text-xs text-gray-300 mt-1">
                  {book.totalPages || 0} pages
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  Status: {book.processingStatus || "ready"}
                </p>
              </div>
            );
          })
        )}

      </div>
    </div>
  );
};

export default Sidebar;