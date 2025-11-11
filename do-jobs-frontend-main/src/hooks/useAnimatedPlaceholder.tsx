import { useState, useEffect } from "react";

interface UseAnimatedPlaceholderOptions {
  texts: string[];
  interval?: number;
  typingSpeed?: number;
  enableTyping?: boolean;
}

export const useAnimatedPlaceholder = ({
  texts,
  interval = 3000,
  typingSpeed = 50,
  enableTyping = true
}: UseAnimatedPlaceholderOptions) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!enableTyping) {
      const timer = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % texts.length);
      }, interval);
      return () => clearInterval(timer);
    }

    const currentText = texts[currentIndex];
    
    if (!isDeleting && displayText === currentText) {
      const timer = setTimeout(() => setIsDeleting(true), interval);
      return () => clearTimeout(timer);
    }

    if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setCurrentIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    const timer = setTimeout(() => {
      if (isDeleting) {
        setDisplayText(currentText.substring(0, displayText.length - 1));
      } else {
        setDisplayText(currentText.substring(0, displayText.length + 1));
      }
    }, isDeleting ? typingSpeed / 2 : typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentIndex, texts, interval, typingSpeed, enableTyping]);

  return enableTyping ? displayText : texts[currentIndex];
};
