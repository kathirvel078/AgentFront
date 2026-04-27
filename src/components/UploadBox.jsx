import React, { useRef, useState } from "react";
import API from "../services/api";

const UploadBox = ({ refreshBooks }) => {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fileInputRef = useRef(null);

  const validatePDF = (selectedFile) => {
    if (!selectedFile) {
      return "Please select a PDF file.";
    }

    const isPDFType =
      selectedFile.type === "application/pdf";

    const isPDFExtension =
      selectedFile.name.toLowerCase().endsWith(".pdf");

    if (!isPDFType && !isPDFExtension) {
      return "Only PDF files are allowed.";
    }

    return "";
  };

  const handleUpload = async () => {
    setError("");
    setSuccess("");

    const validationError = validatePDF(file);

    if (validationError) {
      setError(validationError);
      return;
    }

    const formData = new FormData();
    formData.append("book", file);
    formData.append("title", title);

    try {
      setLoading(true);

      const response = await API.post(
        "/upload/pdf",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      console.log("Upload Success:", response.data);

      setSuccess("PDF uploaded successfully.");

      if (refreshBooks) {
        refreshBooks();
      }

      setFile(null);
      setTitle("");

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

    } catch (error) {
      console.error(error);

      setError(
        error.response?.data?.message ||
        "Upload failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-5 bg-[#1E293B] border border-gray-700 rounded-2xl shadow-sm">

      <h3 className="text-sm font-semibold mb-4">
        Upload Technical Book
      </h3>

      {/* Title */}
      <input
        type="text"
        placeholder="Book title (optional)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full mb-3 px-3 py-2 rounded-lg bg-black border border-gray-700 text-sm"
      />

      {/* File */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf"
        onChange={(e) => setFile(e.target.files[0])}
        className="text-sm text-gray-300 mb-3"
      />

      {file && (
        <p className="text-xs text-gray-400 mb-3 truncate">
          Selected: {file.name}
        </p>
      )}

      {error && (
        <p className="text-sm text-red-400 mb-2">
          {error}
        </p>
      )}

      {success && (
        <p className="text-sm text-green-400 mb-2">
          {success}
        </p>
      )}

      <button
        onClick={handleUpload}
        disabled={loading}
        className={`w-full px-4 py-2 rounded-xl font-medium transition
          ${
            loading
              ? "bg-gray-600 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-700"
          }`}
      >
        {loading ? "Uploading..." : "Upload PDF"}
      </button>
    </div>
  );
};

export default UploadBox;