import React, { useState, useEffect } from "react";

const TextChange = () => {
  const texts = [
    "Hi, I'm Sneha Shrestha",
    "Welcome to my Portfolio",
    "Learning new technologies every day",
  ];

  const [currentText, setCurrentText] = useState("");
  const [charIndex, setCharIndex] = useState(0);
  const [isForward, setIsForward] = useState(true);
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentText(texts[textIndex].substring(0, charIndex));

      if (isForward) {
        setCharIndex((prev) => prev + 1);
      } else {
        setCharIndex((prev) => prev - 1);
      }

      if (charIndex > texts[textIndex].length) {
        setIsForward(false);
      }
      if (charIndex === 0 && !isForward) {
        setIsForward(true);
        setTextIndex((prev) => (prev + 1) % texts.length);
      }
    }, 100);

    return () => clearInterval(intervalId);
  }, [charIndex, isForward, textIndex, texts]);

  return <div className="transition ease duration-300">{currentText}</div>;
};

export default TextChange;
