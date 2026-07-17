import { songs } from "../data/songs";

interface Props {
  emotion: string;
}

function SongRecommendation({ emotion }: Props) {
  if (!emotion) return null;

  const recommendation = songs.find(
    (item) => item.emotion === emotion
  );
console.log(emotion);
console.log(recommendation);
  if (!recommendation) {
    return null;    
  }

  const randomSong =
    recommendation.songs[
      Math.floor(Math.random() * recommendation.songs.length)
    ];

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>💌 Para ti gordita</h2>

      <p>{recommendation.message}</p>

      <h3>{randomSong.song}</h3>

      <p>{randomSong.artist}</p>

      <a
        href={randomSong.spotify}
        target="_blank"
        rel="noopener noreferrer"
      >
        🎧 Escuchar en Spotify
      </a>
    </div>
  );
}

export default SongRecommendation;
