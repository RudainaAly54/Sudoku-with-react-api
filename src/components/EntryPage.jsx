import React from "react";

const EntryPage = ({ onStartGame, onHowToPlay }) => {
  return (
    <div className="entry-page">
      <div className="entry-content">
        <h1 className="entry-title">Sudoku</h1>
        <p className="entry-tagline">
          Challenge your mind with the classic number puzzle game
        </p>
        <div className="entry-buttons">
          <button className="btn-primary" onClick={onStartGame}>
            Start to Play
          </button>
          <button className="btn-secondary" onClick={onHowToPlay}>
            How to Play
          </button>
        </div>
      </div>
    </div>
  );
};

export default EntryPage;

