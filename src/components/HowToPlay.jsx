import React from "react";

const HowToPlay = ({ onBack, onStartGame }) => {
  return (
    <div className="how-to-play-page">
      <div className="how-to-play-content">
        <h1 className="how-to-play-title">How to Play Sudoku</h1>
        
        <div className="rules-section">
          <h2>Objective</h2>
          <p>
            Fill the 9×9 grid with digits so that each column, each row, and each of the nine 3×3 subgrids 
            (also called "boxes" or "regions") contains all of the digits from 1 to 9.
          </p>
        </div>

        <div className="rules-section">
          <h2>Rules</h2>
          <ul className="rules-list">
            <li>
              <strong>Row Rule:</strong> Each row must contain the numbers 1-9 exactly once, with no repeats.
            </li>
            <li>
              <strong>Column Rule:</strong> Each column must contain the numbers 1-9 exactly once, with no repeats.
            </li>
            <li>
              <strong>Box Rule:</strong> Each 3×3 box must contain the numbers 1-9 exactly once, with no repeats.
            </li>
            <li>
              <strong>Pre-filled Numbers:</strong> Some numbers are already filled in (shown in bold). 
              These cannot be changed and are part of the puzzle.
            </li>
            <li>
              <strong>Your Input:</strong> Click on an empty cell and type a number from 1-9 to fill it in.
            </li>
          </ul>
        </div>

        <div className="rules-section">
          <h2>Tips</h2>
          <ul className="rules-list">
            <li>Look for cells that have only one possible number based on the existing numbers.</li>
            <li>Use the highlighting feature - when you select a cell, related cells (same row, column, or box) are highlighted.</li>
            <li>Start by filling in the numbers that are most obvious, then work your way through the puzzle.</li>
            <li>Use the "Check" button to verify your solution when you think you're done.</li>
          </ul>
        </div>

        <div className="how-to-play-buttons">
          <button className="btn-secondary" onClick={onBack}>
            Back
          </button>
          <button className="btn-primary" onClick={onStartGame}>
            Start Playing
          </button>
        </div>
      </div>
    </div>
  );
};

export default HowToPlay;

