const emojiMap = {
  love: "❤️",
  happy: "😊",
  sad: "😢",
  food: "🍕",
  cat: "🐱",
  dog: "🐶",
  fire: "🔥",
  cool: "😎",
  hello: "👋",
  sleep: "😴",
  party: "🎉",
  money: "💰",
  sun: "☀️",
  rain: "🌧️",
  star: "⭐",
  heart: "💖",
  music: "🎵"
};

function translateToEmoji() {
  const input = document.getElementById("textInput").value;
  const words = input.split(" ");
  const translated = words.map(word => {
    const clean = word.toLowerCase().replace(/[^\w]/g, "");
    return emojiMap[clean] ? emojiMap[clean] : word;
  });
  document.getElementById("emojiOutput").textContent = translated.join(" ");
}