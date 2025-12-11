import { useEffect, useState } from "react";
import "./App.css";
import { arabicWords } from "./arabic_words";

const WORD_LENGTH = 5;
function App() {
  const [solution, setSolution] = useState("");
  const [guesses, setGuesses] = useState(Array(WORD_LENGTH).fill(null));
  const [currentGuess, setCurrentGuess] = useState("");
  const [isGameOver, setIsGameOver] = useState(false);

  useEffect(() => {
    const handleType = (event) => {
      if (isGameOver) return;
      if (event.key === "Backspace") setCurrentGuess(currentGuess.slice(0, -1));
      if (event.key == "Enter") {
        if (currentGuess < WORD_LENGTH) return;

        let newGuesses = [...guesses];
        newGuesses[guesses.findIndex((v) => v == null)] = currentGuess;
        setGuesses(newGuesses);
        setCurrentGuess("");
        if (currentGuess === solution) {
          setIsGameOver(true);
        }
      }
      if (!event.key.match(/^[\u0621-\u064A]+$/)) return;
      if (currentGuess.length >= WORD_LENGTH) return;
      setCurrentGuess((oldGuess) => oldGuess + event.key);
    };
    window.addEventListener("keydown", handleType);
    return () => window.removeEventListener("keydown", handleType);
  }, [currentGuess, guesses, isGameOver, solution]);

  useEffect(() => {
    const fetchWord = () => {
      const randomWord =
        arabicWords[Math.floor(Math.random() * arabicWords.length)];
      setSolution(randomWord);
    };
    fetchWord();
  }, []);

  return (
    <div className="page">
      <div className="board">
        {solution}
        {guesses.map((guess, index) => {
          const isCurrentGuess = guesses.findIndex((v) => v == null) == index;
          return (
            <Tile
              key={index}
              guess={isCurrentGuess ? currentGuess : guess ?? ""}
              isFinal={!isCurrentGuess && guess != null}
              solution={solution}
            />
          );
        })}
      </div>
    </div>
  );
}

const Tile = ({ guess, isFinal, solution }) => {
  let tiles = [];
  for (let i = 0; i < WORD_LENGTH; i++) {
    let className = "box";
    const char = guess[i];
    if (isFinal) {
      if (char === solution[i]) {
        className += " correct";
      } else if (solution.includes(char)) {
        className += " close";
      } else {
        className += " incorrect";
      }
    }

    tiles.push(
      <div key={i} className={className}>
        {char}
      </div>
    );
  }
  return <div className="tile">{tiles}</div>;
};
export default App;
