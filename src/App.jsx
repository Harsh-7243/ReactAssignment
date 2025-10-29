import { useState } from "react";
import "./App.css";

function App() {
  const [spell, setSpell] = useState(null);
  const [allSpells, setAllSpells] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showBurst, setShowBurst] = useState(false);

  const fetchSpell = async () => {
    try {
      setLoading(true);
      setShowBurst(false);

      if (allSpells.length === 0) {
        const res = await fetch(
          "https://api.allorigins.win/raw?url=https://potterapi-fedeperin.vercel.app/en/spells"
        );
        const data = await res.json();
        setAllSpells(data);

        const random = data[Math.floor(Math.random() * data.length)];
        setSpell(random);
      } else {
        const random = allSpells[Math.floor(Math.random() * allSpells.length)];
        setSpell(random);
      }

      // trigger sparkle burst
      setTimeout(() => setShowBurst(true), 300);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching spells:", err);
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="magic-bg"></div>

      <h1 className="title">⚡ Harry Potter Spell Generator</h1>

      <button className="btn" onClick={fetchSpell} disabled={loading}>
        {loading ? "✨ Summoning..." : spell ? "🔮 Reveal Another Spell" : "🪄 Cast a Spell"}
      </button>

      {spell && !loading && (
        <div className={`spell-card ${showBurst ? "burst" : ""}`}>
          <h2>{spell.spell}</h2>
          <p>{spell.use}</p>

          {/* Spark burst dots */}
          <div className="spark-burst">
            {[...Array(12)].map((_, i) => (
              <span key={i} className="burst-dot"></span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
