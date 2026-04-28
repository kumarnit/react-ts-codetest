import { useState } from 'react';
import type { Cards } from '../types';
import { createInitialCards } from '../utils';
import './MemoryGame.css';
import { Card } from './Card';

export const MemoryGame = () => {
  const [cards, setCards] = useState<Cards>(createInitialCards());
  const [isGameOver, setIsGameOver] = useState(false);

  const handleCardClick = (id: number) => {
    // TODO: Implement the game logic here
    // Requirements:
    // 1. Handle flipping cards (max 2 at a time)
    // 2. Check for matches and flip non-matches back after a delay
    // 3. Display game over state when all cards matched
    const alreadyFlipped: Cards = cards.filter(card => card.isFlipped === true && card.isMatched === false);
    let updatedArray: Cards = [...cards];
    const shouldFlipSecond: boolean = alreadyFlipped.length === 1;
    const shouldFlip: boolean = alreadyFlipped.length === 0;

    if(shouldFlipSecond){
      const firstFlippedIndex: number = cards.findIndex(card => card.id === alreadyFlipped[0].id);
      const secondFlippedIndex: number = cards.findIndex(card => card.id === id);
      if(secondFlippedIndex !== -1 && cards[firstFlippedIndex].emoji === cards[secondFlippedIndex].emoji) {
        
        updatedArray[firstFlippedIndex].isMatched = true;
        updatedArray[secondFlippedIndex].isMatched = true;
        updatedArray[secondFlippedIndex].isFlipped = true;
        if(updatedArray.every(card => card.isMatched === true))
          setIsGameOver(true);
        
      } else if(shouldFlipSecond){
         updatedArray[secondFlippedIndex].isFlipped = true;
         setTimeout(() => {
             const updatedArrayNotMatched: Cards = [...updatedArray]
             updatedArrayNotMatched[firstFlippedIndex].isFlipped = false;
             updatedArrayNotMatched[secondFlippedIndex].isFlipped = false;
             setCards(updatedArrayNotMatched);
         }, 1000)

      }
    } else if(shouldFlip){
      updatedArray = cards.map(card => card.id === id ? {...card, isFlipped: true} : card);
    }

    setCards(updatedArray);

  };

  const resetGame = () => {
    setCards(createInitialCards());
    setIsGameOver(false);
  };

  return (
    <div className="memory-game">
      <div className="game-header">
        <div className="game-stats">
          <button className="button" type="button" onClick={resetGame}>
            Reset Game
          </button>
        </div>
      </div>
      <div className="game-grid-container">
        <div className="game-grid">
          {cards.map((card) => (
            <Card key={card.id} card={card} onClick={handleCardClick} />
          ))}
        </div>
      </div>
      {isGameOver && (
        <div className="game-over">
          <h2>Congratulations! 🎉</h2>
          <p>You won the game!</p>
          <button
            className="button button--success"
            type="button"
            onClick={resetGame}
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
};
