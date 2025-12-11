"use client";
import { useState } from "react";

const CopyToClipboard = () => {
  const [copy, setCopy] = useState("Copy");

  // Function to handle the copy action
  const copyToClipboard = () => {
    setCopy("Copied!");
    setTimeout(() => setCopy("Copy"), 2000); // Reset button text after 2 seconds
    const cloneCommand =
      "https://github.com/Imjoma/next16-from-scratch-boilerplate";
    navigator.clipboard
      .writeText(cloneCommand)
      .then(() => {
        alert("Copied to clipboard!");
      })
      .catch((err) => {
        console.error("Could not copy text: ", err);
      });
  };

  return (
    <div className="copy-box">
      <code className="copy-code">
        https://github.com/Imjoma/next16-from-scratch-boilerplate
      </code>
      <button onClick={copyToClipboard} className="btn-primary">
        {copy}
      </button>
    </div>
  );
};

export default CopyToClipboard;
