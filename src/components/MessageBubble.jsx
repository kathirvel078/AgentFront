import React from "react";
import ReactMarkdown from "react-markdown";

const MessageBubble = ({ role, text }) => {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>

      <div className="max-w-3xl">

        {/* Label */}
        <p className="text-xs text-gray-400 mb-1 px-1">
          {isUser ? "You" : "BookMind AI"} 
          {/* for book */}
        </p>

        {/* Bubble */}
        <div
          className={`px-5 py-4 rounded-2xl break-words overflow-hidden ${
            isUser
              ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white"
              : "bg-[#1E293B] border border-gray-700 text-white"
          }`}
        >
          {isUser ? (
            <p className="text-sm leading-relaxed">
              {text}
            </p>
          ) : (
            <div className="prose prose-invert max-w-none text-sm leading-relaxed">
              <ReactMarkdown>
                {text}
              </ReactMarkdown>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default MessageBubble;