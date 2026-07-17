import { useState } from "react";
import "./App.css";
import EmotionSelector from "./components/EmotionSelector";
import SongRecommendation from "./components/SongRecommendation";

function App() {
  const [emotion, setEmotion] = useState("");

  return (
    <main>
      <h1>Tu Refugio </h1>

      <p>
        Un lugar para que veas que lo que sientes sí importa.
      </p>

      <EmotionSelector onSelect={setEmotion} />

      <SongRecommendation emotion={emotion} />
    </main>
  );
}

export default App;