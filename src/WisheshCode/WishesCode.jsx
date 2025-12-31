import { useState } from "react";
import confetti from "canvas-confetti";

function WishForm({ setMessage }) {
  const [yourName, setYourName] = useState("");
  const [friendName, setFriendName] = useState("");
  const [relation, setRelation] = useState("Friend");
  const [lang, setLang] = useState("en");
  const [anime, setAnime] = useState(false);
  const [customText, setCustomText] = useState(""); // New state

  const messages = {
    Friend: {
      en: `Happy New Year 2026 🎉
Dear {friend},
Wishing you success & happiness.
– {you}`,
      hi: `नया साल 2026 मुबारक हो 🎉
प्रिय {friend},
आपको सफलता और खुशियाँ मिलें।
– {you}`,
      te: `నూతన సంవత్సర శుభాకాంక్షలు 2026 🎉
ప్రియమైన {friend},
విజయాలు మీవైపు రావాలని కోరుకుంటున్నాను.
– {you}`,
    },
    Love: {
      en: `Happy New Year 2026 ❤️
My love {friend},
Forever grateful for you.
– {you}`,
    },
    Brother: {
      en: `Happy New Year 2026 💙
Dear Brother {friend},
Stay strong and successful.
– {you}`,
    },
  };

  const generateWish = () => {
    const template = messages[relation]?.[lang] || messages.Friend.en;

    // Append user custom text if any
    const finalMessage = template
      .replace("{friend}", friendName || "Friend")
      .replace("{you}", yourName || "Your Friend")
      + (customText ? `\n\n💌 ${customText}` : ""); // Add custom text

    setMessage(finalMessage);

    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
    });
  };

  return (
    <div className={`form-card ${anime ? "anime" : ""}`}>
      <h2 className="title">
        New Year <span className="year">2026</span>
      </h2>
      <p className="subtitle">Create & share beautiful wishes 🎆</p>

      <input
        className="input"
        placeholder="Your Name"
        onChange={(e) => setYourName(e.target.value)}
      />

      <input
        className="input"
        placeholder="Friend Name"
        onChange={(e) => setFriendName(e.target.value)}
      />

      <textarea
        className="input"
        placeholder="Add your personal message here..."
        value={customText}
        onChange={(e) => setCustomText(e.target.value)}
      />

      <div className="relationships">
        {["Friend", "Love", "Brother"].map((r) => (
          <button
            key={r}
            className={`relation-btn ${relation === r ? "active" : ""}`}
            onClick={() => setRelation(r)}
          >
            {r}
          </button>
        ))}
      </div>

      <select
        className="language-select"
        onChange={(e) => setLang(e.target.value)}
      >
        <option value="en">English</option>
        <option value="hi">Hindi</option>
        <option value="te">Telugu</option>
      </select>

      <button className="btn-primary" onClick={generateWish}>
        Generate Wish 🎉
      </button>

      <button
        className="btn-primary anime-btn"
        onClick={() => setAnime(!anime)}
      >
        Anime Mode ✨
      </button>
    </div>
  );
}

export default WishForm;
