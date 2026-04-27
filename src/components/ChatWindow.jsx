import React, { useEffect, useRef, useState } from "react";
import API from "../services/api";
import MessageBubble from "./MessageBubble";

const ChatWindow = ({ selectedBook, setSources }) => {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const bottomRef = useRef(null);

  const sendQuestion = async () => {
    setError("");

    if (!selectedBook?._id) {
      setError("Please select a book first.");
      return;
    }

    if (!question.trim()) return;

    const userMessage = {
      role: "user",
      text: question
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const response = await API.post("/agent/run", {
        bookId: selectedBook._id,
        query: question
      });

      const aiMessage = {
        role: "assistant",
        text: response.data.answer
      };

      setMessages((prev) => [...prev, aiMessage]);

      setSources(response.data.sources || []);
      setQuestion("");
    } catch (error) {
      console.error(error);

      setError(
        error.response?.data?.message ||
        "Failed to get AI response."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, loading]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      sendQuestion();
    }
  };

  return (
    <div className="flex flex-col h-full">

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">

        {messages.length === 0 && !loading && (
          <div className="flex items-center justify-center h-full text-gray-500">
            Ask something about your technical book
          </div>
        )}

        {messages.map((msg, index) => (
          <MessageBubble
            key={index}
            role={msg.role}
            text={msg.text}
          />
        ))}

        {loading && (
          <div className="text-sm text-gray-400">
            AI is thinking...
          </div>
        )}

        {error && (
          <div className="text-sm text-red-400">
            {error}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <div className="mt-4 flex items-center gap-2 bg-[#1E293B] border border-gray-700 rounded-2xl px-4 py-3">

        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`Ask from "${selectedBook?.title}"`}
          className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none text-sm"
        />

        <button
          onClick={sendQuestion}
          disabled={loading}
          className={`px-5 py-2 rounded-xl text-white transition
            ${
              loading
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
        >
          {loading ? "Thinking..." : "Send"}
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;