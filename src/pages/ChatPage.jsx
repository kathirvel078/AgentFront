import React, { useState } from "react";
import UploadBox from "../components/UploadBox";
import ChatWindow from "../components/ChatWindow";
import SourcePanel from "../components/SourcePanel";

const ChatPage = ({ selectedBook }) => {
  const [sources, setSources] = useState([]);

  if (!selectedBook) {
    return (
      <div className="flex items-center justify-center h-full text-white">
        Please upload and select a book first.
      </div>
    );
  }

  return (
    <div className="flex h-full bg-black text-white">

      {/* LEFT PANEL */}
      <div className="hidden lg:block w-72 border-r border-gray-800 p-4">
        <UploadBox />
      </div>

      {/* CENTER CHAT */}
      <div className="flex-1 flex flex-col max-w-4xl mx-auto p-6">

        {/* Current Book Info */}
        <div className="mb-4 border-b border-gray-800 pb-4">
          <p className="text-sm text-gray-400">
            Currently chatting with:
          </p>
          <h2 className="text-xl font-semibold">
            {selectedBook.title}
          </h2>
        </div>

        {/* Chat Window */}
        <ChatWindow
          selectedBook={selectedBook}
          setSources={setSources}
        />
      </div>

      {/* RIGHT PANEL */}
      <div className="hidden xl:block w-80 border-l border-gray-800 p-4">
        <SourcePanel sources={sources} />
      </div>

    </div>
  );
};

export default ChatPage;