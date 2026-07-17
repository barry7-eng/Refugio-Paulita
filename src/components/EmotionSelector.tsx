interface Props {
  onSelect: (emotion: string) => void;
}

function EmotionSelector({ onSelect }: Props) {
  const emotions = [
    "😊 Feliz",
    "😔 Triste",
    "😴 Cansada",
    "😰 Ansiosa",
    "🥰 Enamorada",
    "🌧️ Día difícil"
  ];

  return (
    <div>
      <h2>¿Cómo te sientes hoy? ❤️</h2>

      <div>
        {emotions.map((item) => (
          <button
            key={item}
            onClick={() => onSelect(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

export default EmotionSelector;