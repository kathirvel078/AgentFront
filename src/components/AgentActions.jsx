import React from "react";

const actions = [
  {
    label: "📘 Summarize Document",
    prompt: "Summarize the important concepts from this book clearly."
  },
  {
    label: "🧠 Generate Quiz",
    prompt: "Generate professional MCQ quiz questions from this book."
  },
  {
    label: "⚖️ Compare Topics",
    prompt: "Compare the important technical concepts from this book in a structured way."
  }
];

const AgentActions = ({
  onActionSelect,
  selectedBook,
  loading
}) => {
  return (
    <div className="mb-5">

      <p className="text-sm text-gray-400 mb-3">
        Quick AI Actions for:
        <span className="ml-2 text-white font-medium">
          {selectedBook?.title || "No Book Selected"}
        </span>
      </p>

      <div className="flex flex-wrap gap-3">
        {actions.map((action, index) => (
          <button
            key={index}
            onClick={() => onActionSelect(action.prompt)}
            disabled={loading || !selectedBook}
            className={`px-4 py-2 rounded-xl border text-sm transition
              ${
                loading || !selectedBook
                  ? "bg-gray-700 border-gray-600 cursor-not-allowed text-gray-400"
                  : "bg-[#111827] border-gray-700 hover:bg-gray-800 text-white"
              }`}
          >
            {action.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AgentActions;