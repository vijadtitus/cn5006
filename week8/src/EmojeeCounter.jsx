import { useState, useEffect } from "react";
import Love from "./Love.svg";
import Sad from "./Sad.svg";
import Like from "./Like.svg";

// Task 2: the pic prop chooses the image, and each counter keeps its own count
function EmojiCounter({ pic: selectedEmoji }) {
  const [image, setImage] = useState(Love);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const emojiImages = { Love, Like, Sad };
    setImage(emojiImages[selectedEmoji] || Love);
  }, [selectedEmoji]);

  const handleClick = () => {
    setCount((prevCount) => prevCount + 1);
  };

  return (
    <p>
      {selectedEmoji}{" "}
      <button type="button" onClick={handleClick}>
        {count} <img src={image} alt={selectedEmoji} />
      </button>
    </p>
  );
}

export default EmojiCounter;
