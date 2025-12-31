import { useState } from "react";
import WishForm from "./WisheshCode/WishesCode"; // Relative path from src
import "./Colors/Wish.css"; 

function App() {
  const [message, setMessage] = useState("");

  return (
    <div className="app-container">
      <WishForm setMessage={setMessage} />

      <div className="preview-card">
        <div className="preview-2026">2026</div>

        <h3>Preview</h3>

        <div className="preview-box">
          {message || "Your New Year wish will appear here 🎉"}
        </div>

        {message && (
          <a
            className="btn-whatsapp"
            href={`https://wa.me/?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noreferrer"
          >
            Share on WhatsApp
          </a>
        )}
      </div>
    </div>
  );
}

export default App;
