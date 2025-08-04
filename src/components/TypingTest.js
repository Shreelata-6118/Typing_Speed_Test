import React, { useEffect, useState, useRef } from 'react';
import '../styles/TypingTest.css';

const wordsList = [
  'apple', 'banana', 'keyboard', 'elephant', 'javascript',
  'react', 'mountain', 'river', 'ocean', 'sunshine',
  'developer', 'mouse', 'screen', 'laptop', 'window'
];

const TypingTest = () => {
  const [words, setWords] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [input, setInput] = useState('');
  const [timeLeft, setTimeLeft] = useState(60);
  const [started, setStarted] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [incorrect, setIncorrect] = useState(0);

  const inputRef = useRef();

  useEffect(() => {
    // Shuffle and pick 50 random words
    const shuffled = [...wordsList].sort(() => 0.5 - Math.random());
    setWords(shuffled.slice(0, 50));
  }, []);

  useEffect(() => {
    let timer;
    if (started && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [started, timeLeft]);

  const handleChange = (e) => {
    setInput(e.target.value);
  };

useEffect(() => {
  if (started && inputRef.current) {
    inputRef.current.focus();
  }
}, [started]);


  const handleKeyDown = (e) => {
    if (e.key === ' ' && input.trim() !== '') {
      const isCorrect = input.trim() === words[currentIndex];
      if (isCorrect) setCorrect(c => c + 1);
      else setIncorrect(i => i + 1);

      setInput('');
      setCurrentIndex(i => i + 1);
    }
  };

  const startTest = () => {
  setStarted(true);
  setTimeLeft(60);
  setCurrentIndex(0);
  setCorrect(0);
  setIncorrect(0);
  setInput('');
  
};


  return (
    <div className="typing-container">
      <h2>Typing Speed Test</h2>
      {!started && (
        <button onClick={startTest} className="start-btn">Start Test</button>
      )}
      {started && (
        <>
          <div className="timer">Time Left: {timeLeft}s</div>
          <div className="word-box">
            {words.map((word, index) => (
              <span key={index} className={index === currentIndex ? 'highlight' : ''}>
                {word}
              </span>
            ))}
          </div>
          <input
            ref={inputRef}
            value={input}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            disabled={timeLeft === 0}
            className="input-box"
            placeholder="Type the word here..."
          />
        </>
      )}
      {timeLeft === 0 && (
        <div className="result">
          <h3>Time's Up!</h3>
          <p>Correct: {correct}</p>
          <p>Incorrect: {incorrect}</p>
          <p>Accuracy: {Math.round((correct / (correct + incorrect || 1)) * 100)}%</p>
          <p>WPM: {correct}</p>
          <button onClick={startTest}>Restart</button>
        </div>
      )}
    </div>
  );
};

export default TypingTest;
