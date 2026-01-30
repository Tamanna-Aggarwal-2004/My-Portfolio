import { useEffect, useState } from "react";

const TypewriterText = ({
  text,
  speed = 10,
  delay = 0,
  showCursor = true,
}) => {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;

    const start = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayed((prev) => prev + text.charAt(i));
        i++;

        if (i >= text.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);
    }, delay);

    return () => clearTimeout(start);
  }, [text, speed, delay]);

  return (
    <p>
      {displayed}
      {showCursor && !done && <span className="cursor">|</span>}
    </p>
  );
};

export default TypewriterText;
