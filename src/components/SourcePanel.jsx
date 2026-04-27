import React from "react";

const SourcePanel = ({ sources = [] }) => {
  return (
    <div className="h-full overflow-y-auto text-white">

      {/* Header */}
      <div className="mb-5">
        <h3 className="text-lg font-semibold">
          📄 Retrieved Sources
        </h3>

        <p className="text-xs text-gray-400 mt-1">
          These chunks were used to generate the AI response
        </p>
      </div>

      {/* Empty State */}
      {sources.length === 0 ? (
        <div className="text-sm text-gray-500 border border-dashed border-gray-700 rounded-xl p-4 text-center">
          Ask a question to view retrieved book sources.
        </div>
      ) : (
        <div className="space-y-4">
          {sources.map((source, index) => (
            <div
              key={source.chunkNumber || index}
              className="p-4 rounded-2xl bg-[#1E293B] border border-gray-700 hover:border-gray-600 transition"
            >
              {/* Chunk Header */}
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-gray-400">
                  Chunk {source.chunkNumber}
                </p>

                <span className="text-xs text-indigo-400">
                  Top Match #{index + 1}
                </span>
              </div>

              {/* Content Preview */}
              <p className="text-sm text-gray-200 leading-relaxed line-clamp-6">
                {source.content}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SourcePanel;